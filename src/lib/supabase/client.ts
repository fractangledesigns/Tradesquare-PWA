import { createBrowserClient } from '@supabase/ssr'

export function createClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  // Supabase client initialization will throw if the URL is invalid or empty.
  // We check if it's a valid string starting with http to avoid crashing the app.
  if (!url || !url.startsWith('http')) {
    console.warn("Supabase URL is missing or invalid. Please check your .env file.");
    return null;
  }

  return createBrowserClient(
    url,
    anonKey || ''
  )
}
