import express from 'express';
import Database from 'better-sqlite3';
import axios from 'axios';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config();

const app = express();
const port = 3001;
const db = new Database('genesis.db');

// Initialize Database Tables
db.exec(`
  CREATE TABLE IF NOT EXISTS affiliates (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    affiliate_id TEXT UNIQUE NOT NULL,
    payout_method TEXT,
    balance INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS click_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    affiliate_id TEXT,
    ip_address TEXT,
    user_agent TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS sales_history (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    order_id TEXT UNIQUE,
    affiliate_id TEXT,
    amount INTEGER,
    commission INTEGER,
    status TEXT DEFAULT 'pending',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

app.use(express.json());

// --- AFFILIATE ROUTES ---

// Register/Login Affiliate (Simplified for demo: just creates if doesn't exist)
app.post('/api/affiliate/register', (req, res) => {
  const { name, email, payout_method } = req.body;
  
  try {
    // Generate a simple ID like WMG-HASH
    const shortId = Math.random().toString(36).substring(2, 7).toUpperCase();
    const affiliateId = `WMG-${shortId}`;

    const stmt = db.prepare('INSERT OR IGNORE INTO affiliates (name, email, affiliate_id, payout_method) VALUES (?, ?, ?, ?)');
    const info = stmt.run(name, email, affiliateId, payout_method);

    // If IGNORED, find the existing one
    const user = db.prepare('SELECT * FROM affiliates WHERE email = ?').get(email);
    res.json({ success: true, data: user });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Get Affiliate Stats
app.get('/api/affiliate/stats/:affiliateId', (req, res) => {
  const { affiliateId } = req.params;
  
  try {
    const affiliate = db.prepare('SELECT * FROM affiliates WHERE affiliate_id = ?').get(affiliateId);
    if (!affiliate) return res.status(404).json({ message: 'Affiliate not found' });

    const totalClicks = db.prepare('SELECT COUNT(*) as count FROM click_logs WHERE affiliate_id = ?').get(affiliateId) as any;
    const sales = db.prepare('SELECT * FROM sales_history WHERE affiliate_id = ? ORDER BY created_at DESC').all(affiliateId) as any[];
    
    const totalConversions = sales.length;
    const totalCommission = sales.reduce((sum, s) => sum + s.commission, 0);

    res.json({
      success: true,
      stats: {
        totalClicks: totalClicks.count,
        conversions: totalConversions,
        totalCommission: totalCommission,
        balance: affiliate.balance,
        recentSales: sales.slice(0, 5)
      }
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Track Affiliate Click
app.post('/api/affiliate/track-click', (req, res) => {
  const { affiliateId } = req.body;
  const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress;
  
  try {
    db.prepare('INSERT INTO click_logs (affiliate_id, ip_address, user_agent) VALUES (?, ?, ?)')
      .run(affiliateId, ip as string, req.headers['user-agent']);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ success: false });
  }
});

// --- PAYMENT ROUTES ---

app.post('/api/payment/create', async (req, res) => {
  const { affiliateId } = req.body;
  const MAYAR_API_KEY = process.env.MAYAR_API_KEY;

  try {
    // 1. Create product/payment in Mayar
    const response = await axios.post('https://api.mayar.id/v1/product', {
      name: 'Waste Management Genesis - Digital Edition',
      description: 'Ebook digital -Kembali ke Titik Nol- + Bonus Eksklusif',
      amount: 150000,
      type: 'digital',
      redirect_url: `${req.headers.origin}/watch?status=success`,
    }, {
      headers: {
        'Authorization': `Bearer ${MAYAR_API_KEY}`,
        'Content-Type': 'application/json'
      }
    });

    const paymentLink = response.data.data.link;
    const orderId = response.data.data.id;

    // 2. Log the transaction start
    if (affiliateId) {
      db.prepare('INSERT INTO sales_history (order_id, affiliate_id, amount, commission, status) VALUES (?, ?, ?, ?, ?)')
        .run(orderId, affiliateId, 150000, 67500, 'pending');
    }

    res.json({ success: true, url: paymentLink });
  } catch (error: any) {
    console.error('Mayar Error:', error.response?.data || error.message);
    res.status(500).json({ success: false, message: 'Gagal membuat link pembayaran' });
  }
});

// --- WEBHOOK HANDLER (MAYAR) ---

app.post('/api/webhook/mayar', (req, res) => {
  const { event, data } = req.body;
  const signature = req.headers['x-mayar-signature'];
  const secret = process.env.MAYAR_WEBHOOK_SECRET;

  // Basic security check (Ideal: verify HMAC-SHA256 signature)
  // For now, we proceed to handle the event logic
  
  if (event === 'payment.success') {
    const orderId = data.id;
    
    try {
      // 1. Find the pending sale
      const sale = db.prepare('SELECT * FROM sales_history WHERE order_id = ?').get(orderId) as any;
      
      if (sale && sale.status === 'pending') {
        // 2. Update sale status
        db.prepare('UPDATE sales_history SET status = ? WHERE id = ?').run('Selesai', sale.id);
        
        // 3. Increment affiliate balance
        if (sale.affiliate_id) {
          db.prepare('UPDATE affiliates SET balance = balance + ? WHERE affiliate_id = ?')
            .run(sale.commission, sale.affiliate_id);
          console.log(`[Webhook] Komisi Rp ${sale.commission} dikreditkan ke affiliate ${sale.affiliate_id}`);
        }
      }
      
      return res.json({ success: true });
    } catch (error: any) {
      console.error('[Webhook Error]:', error.message);
      return res.status(500).send('Internal Server Error');
    }
  }

  res.json({ received: true });
});

// --- SERVER START ---

app.listen(port, () => {
  console.log(`Server API Genesis berjalan di http://localhost:${port}`);
});
