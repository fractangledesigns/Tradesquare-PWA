
import { serve } from 'https://deno.land/std@0.177.0/http/server.ts'
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const COMMISSION_RATE = 0.1; // 10% commission

console.log('calculateCommission function started');

serve(async (req) => {
  try {
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    );

    const { record: transaction } = await req.json();

    if (transaction.status === 'completed') {
      const commissionAmount = transaction.amount * COMMISSION_RATE;

      // Here you would typically update the transaction or a separate commissions table
      // For this example, we'll just log the calculation
      console.log(`Commission for transaction ${transaction.id} is ${commissionAmount}`);

      // Example of updating the transaction with commission info (optional)
      /*
      await supabase
        .from('transactions')
        .update({ commission: commissionAmount })
        .eq('id', transaction.id);
      */
    }

    return new Response(JSON.stringify({ success: true }), {
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Error calculating commission:', error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
});
