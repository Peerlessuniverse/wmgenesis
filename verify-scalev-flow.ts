import axios from 'axios';
import crypto from 'node:crypto';
import dotenv from 'dotenv';

dotenv.config();

async function testScalevFlow() {
  console.log('=====================================================');
  console.log('🚀 TESTING SCALEV PAYMENT & WEBHOOK INTEGRATION');
  console.log('=====================================================\n');

  try {
    // 1. Register Affiliate
    console.log('[Step 1] Registering Affiliate "Scalev Partner"...');
    const regRes = await axios.post('http://localhost:3001/api/affiliate/register', {
      name: 'Scalev Partner',
      email: 'scalev@partner.com',
      payout_method: 'Bank Transfer (BCA)'
    });
    const affId = regRes.data.data.affiliate_id;
    console.log(`✅ Registered! Affiliate ID: ${affId}\n`);

    // 2. Track Click
    console.log('[Step 2] Tracking visitor click...');
    await axios.post('http://localhost:3001/api/affiliate/track-click', { affiliateId: affId });
    console.log('✅ Click logged!\n');

    // 3. Initiate Scalev Payment
    console.log('[Step 3] Initiating Scalev checkout via /api/payment/create...');
    const payRes = await axios.post('http://localhost:3001/api/payment/create', { affiliateId: affId });
    console.log('✅ Checkout Response:', payRes.data);
    console.log(`✅ Provider: ${payRes.data.provider || 'Scalev'}\n`);

    // 4. Test Scalev Webhook with HMAC-SHA256 Signature
    console.log('[Step 4] Simulating Scalev Webhook order.paid event with HMAC-SHA256 signature...');
    const secret = process.env.SCALEV_WEBHOOK_SIGNING_SECRET || 'scalev_secret_wmg_2026';
    const rawPayload = JSON.stringify({
      event: 'order.paid',
      data: {
        id: 'SCALEV-ORD-998877',
        amount: 150000,
        metadata: { affiliate_id: affId }
      }
    });

    const signature = crypto.createHmac('sha256', secret).update(rawPayload).digest('base64');

    const webhookRes = await axios.post('http://localhost:3001/api/webhook/scalev', rawPayload, {
      headers: {
        'Content-Type': 'application/json',
        'X-Scalev-Hmac-Sha256': signature
      }
    });
    console.log('✅ Scalev Webhook Response:', webhookRes.data, '\n');

    // 5. Verify Stats & Commission Balance
    console.log('[Step 5] Fetching live stats for partner...');
    const statsRes = await axios.get(`http://localhost:3001/api/affiliate/stats/${affId}`);
    const stats = statsRes.data.stats;
    console.log('✅ Live Partner Stats:');
    console.log(JSON.stringify(stats, null, 2));

    if (stats.totalClicks >= 1 && stats.conversions >= 1 && stats.totalCommission >= 67500) {
      console.log('\n=====================================================');
      console.log('🎉 SCALEV INTEGRATION TEST PASSED 100% PERFECTLY!');
      console.log('=====================================================');
    } else {
      console.error('❌ Verification failed: stats did not reflect expected values.');
    }

  } catch (error: any) {
    console.error('❌ Scalev Test failed with error:', error.message);
    if (error.response) console.error('Response data:', error.response.data);
  }
}

testScalevFlow();
