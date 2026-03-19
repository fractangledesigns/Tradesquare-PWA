
import { serve } from 'https://deno.land/std@0.177.0/http/server.ts'
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

console.log('onNewOrder function started');

serve(async (req) => {
  try {
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    );

    const { record: newOrder } = await req.json();

    const { data: vendor, error: vendorError } = await supabase
      .from('vendors')
      .select('*, users(email)')
      .eq('id', newOrder.vendor_id)
      .single();

    if (vendorError) {
      throw vendorError;
    }

    // In a real application, you would use a service like Twilio or SendGrid to send an SMS/email.
    console.log(`Sending notification to ${vendor.users.email} for new order #${newOrder.id}`);

    return new Response(JSON.stringify({ success: true }), {
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Error processing new order:', error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
});
