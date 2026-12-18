import axios from 'axios';

async function testFullFlow() {
  console.log('=====================================================');
  console.log('🚀 TESTING END-TO-END AFFILIATE & PAYMENT FLOW');
  console.log('=====================================================\n');

  try {
    // 1. Register Affiliate
    console.log('[Step 1] Registering Affiliate "Budi Partner"...');
    const regRes = await axios.post('http://localhost:3001/api/affiliate/register', {
      name: 'Budi Partner',
      email: 'budi@partnerwmg.com',
      payout_method: 'Bank Transfer (BCA)'
    });
    const affId = regRes.data.data.affiliate_id;
    console.log(`✅ Registered! Affiliate ID: ${affId}\n`);

    // 2. Visitor clicks referral link
    console.log(`[Step 2] Visitor clicks link: http://localhost:3001/index.html?ref=${affId}...`);
    await axios.post('http://localhost:3001/api/affiliate/track-click', { affiliateId: affId });
    console.log('✅ Click logged in SQLite click_logs!\n');

    // 3. Visitor purchases Ebook
    console.log('[Step 3] Visitor initiates checkout via /api/payment/create...');
    const payRes = await axios.post('http://localhost:3001/api/payment/create', { affiliateId: affId });
    console.log('✅ Payment Link Generated Successfully:', payRes.data.url, '\n');

    // 3b. Simulate Mayar Webhook callback (payment.success)
    console.log('[Step 3b] Simulating Mayar Webhook payment.received event...');
    // Retrieve the pending order_id from database stats
    const initStatsRes = await axios.get(`http://localhost:3001/api/affiliate/stats/${affId}`);
    const latestOrder = initStatsRes.data.stats.recentSales[0];
    if (latestOrder && latestOrder.order_id) {
      await axios.post(`http://localhost:3001/api/webhook/mayar?secret=${process.env.MAYAR_WEBHOOK_SECRET || ''}`, {
        event: 'payment.received',
        data: { id: latestOrder.order_id }
      });
      console.log(`✅ Webhook processed for order_id: ${latestOrder.order_id}!\n`);
    }

    // 4. Verify live stats & commission balance
    console.log('[Step 4] Fetching real-time stats for partner...');
    const statsRes = await axios.get(`http://localhost:3001/api/affiliate/stats/${affId}`);
    const stats = statsRes.data.stats;
    console.log('✅ Live Stats Received:');
    console.log(JSON.stringify(stats, null, 2));

    if (stats.totalClicks >= 1 && stats.conversions >= 1 && stats.totalCommission >= 30105) {
      console.log('\n=====================================================');
      console.log('🎉 ALL TESTS PASSED PERFECTLY! SYSTEM IS 100% READY!');
      console.log('=====================================================');
    } else {
      console.error('❌ Verification failed: stats did not reflect expected values.');
    }

  } catch (error: any) {
    console.error('❌ Test failed with error:', error.message);
    if (error.response) console.error('Response data:', error.response.data);
  }
}

testFullFlow();
