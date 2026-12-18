import axios from 'axios';

async function testBackend() {
  console.log('--- STARTING BACKEND VERIFICATION ---');
  
  try {
    // 1. Register Affiliate
    console.log('\n[1] Testing Affiliate Registration...');
    const regRes = await axios.post('http://localhost:3001/api/affiliate/register', {
      name: 'Tester Bot',
      email: 'bot@tester.com',
      payout_method: 'Manual'
    });
    const affiliateId = regRes.data.data.affiliate_id;
    console.log('✅ Registered! ID:', affiliateId);

    // 2. Track Click
    console.log('\n[2] Testing Click Tracking...');
    await axios.post('http://localhost:3001/api/affiliate/track-click', { affiliateId });
    console.log('✅ Click Logged!');

    // 3. Fetch Stats
    console.log('\n[3] Fetching Live Stats...');
    const statsRes = await axios.get(`http://localhost:3001/api/affiliate/stats/${affiliateId}`);
    console.log('✅ Stats Received:');
    console.log(JSON.stringify(statsRes.data.stats, null, 2));

    if (statsRes.data.stats.totalClicks > 0) {
      console.log('\nResult: BACKEND IS FULLY FUNCTIONAL! 🚀');
    } else {
      console.log('\nResult: Click was not reflected in stats.');
    }

  } catch (error) {
    console.error('\n❌ Backend Test Failed:', error.message);
    if (error.response) console.error('Response Data:', error.response.data);
  }
}

testBackend();
