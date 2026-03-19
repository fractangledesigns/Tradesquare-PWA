
import { serve } from 'https://deno.land/std@0.177.0/http/server.ts'
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

console.log('syncWordPressData function started');

serve(async (_req) => {
  try {
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    );

    // 1. Fetch vendors from WordPress
    const wpVendorsRes = await fetch('https://tradesquare.biz/wp-json/dokan/v1/stores');
    const wpVendors = await wpVendorsRes.json();

    for (const v of wpVendors) {
      // 2. Upload banner and logo to Supabase Storage
      const bannerUrl = await uploadAsset(supabase, 'vendor-banners', v.banner);
      const logoUrl = await uploadAsset(supabase, 'vendor-logos', v.gravatar);

      // 3. Insert vendor into Supabase
      const { data: vendor, error } = await supabase.from('vendors').insert({
        store_name: v.store_name,
        slug: v.slug,
        banner_url: bannerUrl,
        logo_url: logoUrl,
        description: v.about
      }).select().single();

      if(error) {
        console.error('Error inserting vendor:', error);
        continue;
      }

      console.log(`Inserted vendor: ${vendor.store_name}`);

      // 4. Fetch products for each vendor
      const wpProductsRes = await fetch(`https://tradesquare.biz/wp-json/dokan/v1/stores/${v.id}/products`);
      const wpProducts = await wpProductsRes.json();

      for (const p of wpProducts) {
        // 5. Upload product images
        const imageUrls = await Promise.all(p.images.map(img => uploadAsset(supabase, 'product-images', img.src)));

        // 6. Insert product into Supabase
        await supabase.from('products').insert({
          vendor_id: vendor.id,
          name: p.name,
          slug: p.slug,
          price: p.price,
          stock: p.stock_quantity,
          description: p.description,
          image_urls: imageUrls,
          is_active: p.status === 'publish'
        });

        console.log(`Inserted product: ${p.name}`);
      }
    }

    return new Response(JSON.stringify({ success: true }), {
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Error syncing WordPress data:', error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
});

async function uploadAsset(supabase, bucket, url) {
  if (!url) return null;

  try {
    const response = await fetch(url);
    const blob = await response.blob();
    const fileName = url.substring(url.lastIndexOf('/') + 1);
    const { data, error } = await supabase.storage.from(bucket).upload(fileName, blob, { upsert: true });
    if (error) {
      console.error(`Error uploading ${fileName}:`, error);
      return null;
    }
    return supabase.storage.from(bucket).getPublicUrl(fileName).data.publicUrl;
  } catch (error) {
    console.error(`Failed to fetch or upload ${url}:`, error);
    return null;
  }
}
