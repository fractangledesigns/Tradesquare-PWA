import 'dotenv/config';
import { createClient } from "@supabase/supabase-js";
import fetch from "node-fetch";
import path from "path";
import { Buffer } from "buffer";

// --- Supabase & WP Setup ---
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);
const WP_API = process.env.WP_API_BASE;
const DOKAN_API = `${WP_API}/dokan/v1`;
const WP_USERS_API = `${WP_API}/wp/v2`;

// --- WordPress API Credentials ---
const CONSUMER_KEY = process.env.CONSUMER_KEY;
const CONSUMER_SECRET = process.env.CONSUMER_SECRET;

// --- Validate Environment Variables ---
if (!process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY || !process.env.WP_API_BASE || !CONSUMER_KEY || !CONSUMER_SECRET) {
    console.error("❌ Missing required environment variables. Please check SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, WP_API_BASE, CONSUMER_KEY, and CONSUMER_SECRET.");
    process.exit(1);
}

const AUTH_HEADER = `Basic ${Buffer.from(`${CONSUMER_KEY}:${CONSUMER_SECRET}`).toString("base64")}`;

// --- Main Migration Runner ---
async function runAllMigrations() {
  console.log("🚀 Starting all WordPress → Supabase migrations...");

  const vendorData = await getDokanVendors();

  if (vendorData && vendorData.length > 0) {
    const userIdMap = await syncUsersForVendors(vendorData);
    if (userIdMap && userIdMap.size > 0) {
        await syncProducts(vendorData, userIdMap);
    }
  } else {
    console.log("No vendors found or failed to fetch vendors. Skipping user and product sync.");
  }

  console.log("🎉 All migrations complete!");
}

// --- 1. Get Dokan Vendors ---
async function getDokanVendors() {
  console.log("\n--- 🚀 Phase 1: Fetching Dokan Vendors ---");
  try {
    const response = await fetch(`${DOKAN_API}/stores`, { headers: { Authorization: AUTH_HEADER } });
    if (!response.ok) {
      const errorBody = await response.text();
      throw new Error(`API request failed with status ${response.status}: ${errorBody}`);
    }
    const vendors = await response.json();
    console.log(`  - ✅ Found ${vendors.length} vendors.`);
    return vendors;
  } catch (error) {
    console.error("❌ Failed to fetch Dokan vendors:", error.message);
    return null;
  }
}

// --- 2. User Migration (for Vendors) ---
async function syncUsersForVendors(vendors) {
    console.log("\n--- 🚀 Phase 2: Syncing Users for Vendors ---");
    const userIdMap = new Map(); // Maps WP ID -> Supabase UUID
    const vendorUserIds = vendors.map(v => v.id).join(',');

    if (!vendorUserIds) {
        console.log("No vendor IDs to process.");
        return userIdMap;
    }

    try {
        const response = await fetch(`${WP_USERS_API}/users?include=${vendorUserIds}`, { headers: { Authorization: AUTH_HEADER } });
        if (!response.ok) {
            const errorBody = await response.text();
            throw new Error(`API request failed with status ${response.status}: ${errorBody}`);
        }
        const wpUsers = await response.json();

        for (const u of wpUsers) {
            console.log(`Processing user: ${u.name} (WP ID: ${u.id})`);
             try {
                let { data: { user }, error: authError } = await supabase.auth.admin.createUser({ email: u.email, email_confirm: true, user_metadata: { full_name: u.name, wp_id: u.id } });
                if (authError && authError.message.includes("already registered")) {
                    console.log(`  - User ${u.email} already exists. Fetching...`);
                    ({ data: { user }, error: authError } = await supabase.auth.admin.getUserByEmail(u.email));
                }
                if (authError || !user) throw new Error(`Failed to create/get Auth user ${u.email}: ${authError?.message}`);
                userIdMap.set(u.id, user.id);

                const { error: profileError } = await supabase.from("users").upsert({ id: user.id, wp_id: u.id, name: u.name || u.slug, email: u.email, role: getRole(u.roles), registered_at: u.registered_date || new Date().toISOString() });
                if (profileError) console.error(`  - ⚠️  Failed to upsert profile for ${u.name}:`, profileError.message);
                else console.log(`  - ✅ Synced profile for ${u.name} (UUID: ${user.id})`);
            } catch (err) {
                console.error(`  - ❌ Error processing user ${u.name}:`, err.message);
            }
        }
    } catch (error) {
        console.error("❌ Failed to fetch or process WordPress users:", error.message);
    }
    
    console.log("--- ✅ User Sync Complete ---");
    return userIdMap;
}

// --- 3. Product Migration ---
async function syncProducts(vendors, userIdMap) {
  console.log("\n--- 🚀 Phase 3: Syncing Products ---");
  for (const v of vendors) {
    try {
      const supabaseUserId = userIdMap.get(v.id);
      if (!supabaseUserId) {
        console.warn(`  - ⚠️  Skipping products for '${v.store_name}' - user not mapped.`);
        continue;
      }
      console.log(`Syncing products for vendor: ${v.store_name} (WP ID: ${v.id})`);

      const products = await fetch(`${DOKAN_API}/stores/${v.id}/products`, { headers: { Authorization: AUTH_HEADER } }).then(r => r.json());
      for (const p of products) {
        const imageList = p.images?.map(img => img.src) || [];
        const newImages = await Promise.all(imageList.map(imgUrl => smartUpload(imgUrl, "product-images", `${supabaseUserId}/${p.id}`)));

        const { error: productError } = await supabase.from("products").upsert({ wp_id: p.id, vendor_id: supabaseUserId, name: p.name, slug: p.slug, price: parseFloat(p.price || 0), stock: parseInt(p.stock_quantity || 0), description: p.short_description || p.description, category: p.categories?.[0]?.name || "Uncategorized", image_urls: newImages.filter(Boolean), is_active: true }, { onConflict: "wp_id" });
        if (productError) console.warn(`  - ⚠️  Failed on product '${p.name}': ${productError.message}`);
      }
      console.log(`  - Synced ${products.length} products for ${v.store_name}`);

    } catch(err) {
      console.error(`  - ❌ Error processing products for vendor ${v.store_name}:`, err.message);
    }
  }
  console.log("--- ✅ Product Sync Complete ---");
}


// --- Utility Functions ---
async function smartUpload(url, bucket, keyPrefix) {
  try {
    if (!url) return null;
    const fileName = path.basename(new URL(url).pathname);
    const filePath = `${keyPrefix}/${fileName}`;
    
    const { data: { publicUrl } } = supabase.storage.from(bucket).getPublicUrl(filePath);
    const { data: existing, error: listError } = await supabase.storage.from(bucket).list(path.dirname(filePath), { search: fileName });
    if (existing && existing.length > 0) return publicUrl;

    const response = await fetch(url);
    if (!response.ok) throw new Error(`Failed to fetch ${url}`);
    const buffer = await response.arrayBuffer();

    const { error: uploadError } = await supabase.storage.from(bucket).upload(filePath, buffer, { upsert: true });
    if (uploadError) throw new Error(`Upload failed for '${filePath}': ${uploadError.message}`);
    return publicUrl;
  } catch (err) {
    console.error(`  - ❌ Upload utility failed for ${url}:`, err.message);
    return null;
  }
}

function getRole(roles = []) {
  if (roles.includes("administrator")) return "admin";
  if (roles.includes("seller") || roles.includes("dokan_vendor")) return "vendor";
  if (roles.includes("customer")) return "customer";
  return "user";
}

// --- Run Script ---
runAllMigrations();
