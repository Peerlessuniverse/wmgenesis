import express from 'express';
import Database from 'better-sqlite3';
import dotenv from 'dotenv';
import path from 'path';
import crypto from 'node:crypto';
import { BOOK_PRICE_IDR, AFFILIATE_COMMISSION_IDR, MAYAR_PAYMENT_LINK } from './pricing';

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

  CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    order_id TEXT UNIQUE NOT NULL,
    customer_name TEXT NOT NULL,
    phone TEXT NOT NULL,
    address TEXT NOT NULL,
    quantity INTEGER DEFAULT 1,
    total_amount INTEGER NOT NULL,
    payment_status TEXT DEFAULT 'PAID',
    transfer_proof TEXT,
    queue_number INTEGER NOT NULL,
    batch_number INTEGER NOT NULL,
    slot_number INTEGER NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS site_stats (
    key TEXT PRIMARY KEY,
    value INTEGER DEFAULT 0
  );
`);

// Ensure default download counter starts at 18
const existingStat = db.prepare("SELECT value FROM site_stats WHERE key = 'download_clicks'").get() as any;
if (!existingStat) {
  db.prepare("INSERT INTO site_stats (key, value) VALUES ('download_clicks', 18)").run();
}

// --- ADMIN AUTH MIDDLEWARE (Authorization: Bearer <ADMIN_TOKEN>) ---
function adminTokenMatches(req: express.Request): boolean | 'unconfigured' {
  const expected = process.env.ADMIN_TOKEN;
  if (!expected) return 'unconfigured';
  const header = req.get('authorization') || '';
  const m = /^Bearer\s+(.+)$/i.exec(header);
  if (!m) return false;
  const a = crypto.createHash('sha256').update(m[1]).digest();
  const b = crypto.createHash('sha256').update(expected).digest();
  return crypto.timingSafeEqual(a, b);
}

function requireAdmin(req: express.Request, res: express.Response, next: express.NextFunction) {
  const ok = adminTokenMatches(req);
  if (ok === 'unconfigured') {
    console.error('[Admin Auth] ADMIN_TOKEN belum diset di env');
    return res.status(503).json({ success: false, message: 'Admin belum dikonfigurasi di server' });
  }
  if (!ok) {
    return res.status(401).json({ success: false, message: 'Unauthorized' });
  }
  next();
}

// --- MAYAR WEBHOOK (pembayaran masuk) ---
// Daftarkan di Mayar: https://<domain>/api/webhook/mayar?secret=<MAYAR_WEBHOOK_SECRET>
function validMayarSecret(provided: unknown): boolean {
  const expected = process.env.MAYAR_WEBHOOK_SECRET;
  if (!expected || typeof provided !== 'string') return false;
  const a = Buffer.from(provided);
  const b = Buffer.from(expected);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

app.post('/api/webhook/mayar', express.json(), (req, res) => {
  // Fail closed: tanpa MAYAR_WEBHOOK_SECRET yang cocok, webhook ditolak.
  if (!validMayarSecret(req.query.secret ?? req.get('x-webhook-secret'))) {
    console.warn('[Mayar Webhook] Secret tidak valid / belum diset');
    return res.status(401).json({ success: false, message: 'Unauthorized' });
  }

  const { event, data } = req.body || {};
  console.log('[Mayar Webhook Received]:', event || 'Unknown Event');

  // Mayar mengirim "payment.received"; "payment.success" dipertahankan untuk kompatibilitas lama.
  if (event !== 'payment.received' && event !== 'payment.success') {
    return res.json({ received: true });
  }

  try {
    // Order ID kita dicari di beberapa field yang mungkin dibawa payload Mayar.
    const orderId =
      data?.extraData?.orderId || data?.metadata?.orderId || data?.orderId || data?.id || data?.transactionId;
    const sale = orderId
      ? (db.prepare('SELECT * FROM sales_history WHERE order_id = ?').get(orderId) as any)
      : undefined;

    if (sale && sale.status === 'pending') {
      db.prepare('UPDATE sales_history SET status = ? WHERE id = ?').run('Selesai', sale.id);
      if (sale.affiliate_id) {
        db.prepare('UPDATE affiliates SET balance = balance + ? WHERE affiliate_id = ?')
          .run(sale.commission, sale.affiliate_id);
        console.log(`[Mayar Webhook] Komisi Rp ${sale.commission} dikreditkan ke affiliate ${sale.affiliate_id}`);
      }
    } else {
      console.log(`[Mayar Webhook] Pembayaran ${orderId || '(tanpa id)'} tidak cocok dengan penjualan pending (tanpa afiliasi).`);
    }
    return res.json({ success: true });
  } catch (error: any) {
    console.error('[Mayar Webhook Error]:', error.message);
    return res.status(500).json({ success: false, message: error.message });
  }
});

app.use(express.json({ limit: '10mb' }));
// Jangan pernah menyajikan file sensitif (env, database, source, dependensi) dari root proyek.
app.use((req, res, next) => {
  let p = req.path;
  try { p = decodeURIComponent(p); } catch { return res.status(400).end(); }
  if (/(^|\/)\.|\.(db|ts|env|sqlite|log)$|^\/(node_modules|testsprite_tests|\.git)|^\/(package(-lock)?\.json|tsconfig\.json|metadata\.json)$/i.test(p)) {
    return res.status(404).end();
  }
  next();
});
app.use(express.static(process.cwd(), { dotfiles: 'deny' }));

// --- DOWNLOAD STATS ROUTES ---
app.get('/api/stats/downloads', (req, res) => {
  try {
    const row = db.prepare("SELECT value FROM site_stats WHERE key = 'download_clicks'").get() as { value: number } | undefined;
    const count = row ? row.value : 18;
    return res.json({ success: true, count: Math.max(count, 18) });
  } catch (error: any) {
    return res.status(500).json({ success: false, count: 18, error: error.message });
  }
});

app.post('/api/stats/downloads/click', (req, res) => {
  try {
    db.prepare(`
      INSERT INTO site_stats (key, value) VALUES ('download_clicks', 19)
      ON CONFLICT(key) DO UPDATE SET value = value + 1
    `).run();
    const row = db.prepare("SELECT value FROM site_stats WHERE key = 'download_clicks'").get() as { value: number };
    return res.json({ success: true, count: row.value });
  } catch (error: any) {
    return res.status(500).json({ success: false, error: error.message });
  }
});

// --- AFFILIATE ROUTES ---

// Register/Login Affiliate
app.post('/api/affiliate/register', (req, res) => {
  const { name, email, payout_method } = req.body;
  
  try {
    const shortId = Math.random().toString(36).substring(2, 7).toUpperCase();
    const affiliateId = `WMG-${shortId}`;

    const stmt = db.prepare('INSERT OR IGNORE INTO affiliates (name, email, affiliate_id, payout_method) VALUES (?, ?, ?, ?)');
    stmt.run(name, email, affiliateId, payout_method);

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

// --- MAYAR CHECKOUT ROUTE ---
// Mengarahkan pembeli ke payment link produk Mayar yang sudah ada (tidak membuat produk/link baru).
// Harga yang ditagih = harga produk di Mayar (lihat catatan di pricing.ts).
app.post('/api/payment/create', (req, res) => {
  const { affiliateId } = req.body || {};

  try {
    const orderId = 'MYR-' + Math.random().toString(36).substring(2, 9).toUpperCase();
    if (affiliateId) {
      db.prepare('INSERT INTO sales_history (order_id, affiliate_id, amount, commission, status) VALUES (?, ?, ?, ?, ?)')
        .run(orderId, affiliateId, BOOK_PRICE_IDR, AFFILIATE_COMMISSION_IDR, 'pending');
    }

    const url = new URL(MAYAR_PAYMENT_LINK);
    if (affiliateId) url.searchParams.set('ref', String(affiliateId));
    url.searchParams.set('orderId', orderId);

    return res.json({ success: true, url: url.toString(), orderId, provider: 'Mayar' });
  } catch (error: any) {
    console.error('Server Checkout Error:', error.message);
    res.status(500).json({ success: false, message: 'Gagal membuat link pembayaran Mayar' });
  }
});

// --- ADMIN AUTHENTICATION ROUTE ---
app.post('/api/admin/login', (req, res) => {
  const { password } = req.body || {};
  const adminSecret = process.env.ADMIN_PASSWORD;
  const adminToken = process.env.ADMIN_TOKEN;

  // Fail closed: tanpa ADMIN_PASSWORD & ADMIN_TOKEN di env, login admin dinonaktifkan.
  if (!adminSecret || !adminToken) {
    console.error('[Admin Auth] ADMIN_PASSWORD / ADMIN_TOKEN belum diset di env');
    return res.status(503).json({ success: false, message: 'Admin belum dikonfigurasi di server' });
  }

  const given = Buffer.from(String(password ?? ''));
  const expected = Buffer.from(adminSecret);
  if (given.length === expected.length && crypto.timingSafeEqual(given, expected)) {
    console.log('[Admin Auth] Login successful!');
    return res.json({
      success: true,
      token: adminToken,
      message: 'Akses Admin Berhasil Diberikan'
    });
  }

  console.warn('[Admin Auth] Invalid password attempt');
  return res.status(401).json({
    success: false,
    message: 'Password Admin Salah!'
  });
});

// --- PHYSICAL BOOK ORDERS & BATCH MANAGEMENT ROUTES ---

// Reset API Disabled for Security / Continuous Batch Tracking
app.post('/api/orders/reset', requireAdmin, (req, res) => {
  return res.status(403).json({
    success: false,
    message: 'Fungsi Reset Batch telah dinonaktifkan demi keamanan data antrean produksi.'
  });
});

// Create New Physical Book Order (Default: PENDING for Admin Verification)
app.post('/api/orders', (req, res) => {
  const { customerName, phone, address, quantity = 1, transferProof = '', autoConfirm = false, orderId: inputOrderId } = req.body;
  if (!customerName || !phone || !address) {
    return res.status(400).json({ success: false, message: 'Mohon lengkapi Nama, HP, dan Alamat' });
  }

  try {
    const qty = Math.max(1, parseInt(quantity) || 1);
    const pricePerBook = BOOK_PRICE_IDR;
    const totalAmount = qty * pricePerBook;

    const shortId = Math.floor(1000 + Math.random() * 9000);
    const orderId = inputOrderId || `WMG-ORD-${shortId}`;

    // Check if orderId already exists
    const existing = db.prepare('SELECT * FROM orders WHERE order_id = ?').get(orderId) as any;
    if (existing) {
      if (transferProof) {
        db.prepare('UPDATE orders SET transfer_proof = ? WHERE order_id = ?').run(transferProof, orderId);
      }
      const updated = db.prepare('SELECT * FROM orders WHERE order_id = ?').get(orderId);
      return res.json({ success: true, order: updated });
    }

    let paymentStatus = 'PENDING';
    let queueNumber = 0;
    let batchNumber = 0;
    let slotNumber = 0;

    // autoConfirm (langsung PAID) hanya boleh dari admin yang terautentikasi.
    if (autoConfirm && adminTokenMatches(req) === true) {
      paymentStatus = 'PAID';
      const sumRow = db.prepare("SELECT COALESCE(SUM(quantity), 0) as totalBooks FROM orders WHERE payment_status = 'PAID'").get() as any;
      const currentTotalBooks = sumRow ? sumRow.totalBooks : 0;
      queueNumber = currentTotalBooks + 1;
      batchNumber = Math.floor(currentTotalBooks / 20) + 1;
      slotNumber = (currentTotalBooks % 20) + 1;
    }

    db.prepare(`
      INSERT INTO orders (order_id, customer_name, phone, address, quantity, total_amount, payment_status, transfer_proof, queue_number, batch_number, slot_number)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(orderId, customerName, phone, address, qty, totalAmount, paymentStatus, transferProof, queueNumber, batchNumber, slotNumber);

    const createdOrder = db.prepare('SELECT * FROM orders WHERE order_id = ?').get(orderId);
    console.log(`[Orders API] Order ${orderId} created with status: ${paymentStatus}`);
    
    return res.json({
      success: true,
      order: createdOrder
    });
  } catch (err: any) {
    console.error('Create Order Error:', err.message);
    res.status(500).json({ success: false, message: err.message });
  }
});

// Admin Confirm Order & Allocate Batch (Cap at 5,000 books / 250 Batches)
app.post('/api/orders/confirm', requireAdmin, (req, res) => {
  const { orderId } = req.body;
  if (!orderId) {
    return res.status(400).json({ success: false, message: 'orderId parameter required' });
  }

  try {
    const existingOrder = db.prepare('SELECT * FROM orders WHERE order_id = ?').get(orderId) as any;
    if (!existingOrder) {
      return res.status(404).json({ success: false, message: 'Order tidak ditemukan' });
    }

    if (existingOrder.payment_status === 'PAID') {
      return res.json({ success: true, message: 'Order sudah dikonfirmasi sebelumnya', order: existingOrder });
    }

    // Calculate current total books ordered to assign queue, batch, slot
    const sumRow = db.prepare("SELECT COALESCE(SUM(quantity), 0) as totalBooks FROM orders WHERE payment_status = 'PAID'").get() as any;
    const currentTotalBooks = sumRow ? sumRow.totalBooks : 0;

    if (currentTotalBooks + existingOrder.quantity > 5000) {
      return res.status(400).json({
        success: false,
        message: `Kuota maksimal 5.000 buku fisik telah tercapai! (Posisi saat ini: ${currentTotalBooks}/5000)`
      });
    }

    const queueNumber = currentTotalBooks + 1;
    const batchNumber = Math.floor(currentTotalBooks / 20) + 1;
    const slotNumber = (currentTotalBooks % 20) + 1;

    db.prepare(`
      UPDATE orders 
      SET payment_status = 'PAID', queue_number = ?, batch_number = ?, slot_number = ?
      WHERE order_id = ?
    `).run(queueNumber, batchNumber, slotNumber, orderId);

    const confirmedOrder = db.prepare('SELECT * FROM orders WHERE order_id = ?').get(orderId);
    console.log(`[Orders API] Order ${orderId} CONFIRMED by Admin! Queue #${queueNumber}, Batch #${batchNumber}, Slot ${slotNumber}/20`);

    return res.json({
      success: true,
      message: 'Pembayaran terverifikasi! Nomor antrean & slot batch berhasil dialokasikan.',
      order: confirmedOrder
    });
  } catch (err: any) {
    console.error('Confirm Order Error:', err.message);
    res.status(500).json({ success: false, message: err.message });
  }
});

// Admin Reject Order
app.post('/api/orders/reject', requireAdmin, (req, res) => {
  const { orderId, reason = 'Bukti transfer tidak valid' } = req.body;
  if (!orderId) {
    return res.status(400).json({ success: false, message: 'orderId parameter required' });
  }

  try {
    db.prepare("UPDATE orders SET payment_status = 'REJECTED' WHERE order_id = ?").run(orderId);
    const rejectedOrder = db.prepare('SELECT * FROM orders WHERE order_id = ?').get(orderId);
    console.log(`[Orders API] Order ${orderId} REJECTED by Admin. Reason: ${reason}`);

    return res.json({
      success: true,
      message: 'Order ditolak',
      order: rejectedOrder
    });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Get List of Orders & Batch Summary with Detailed Metrics
app.get('/api/orders', requireAdmin, (req, res) => {
  try {
    const orders = db.prepare('SELECT * FROM orders ORDER BY id DESC').all();
    
    const sumRow = db.prepare("SELECT COALESCE(SUM(quantity), 0) as totalBooks FROM orders WHERE payment_status = 'PAID'").get() as any;
    const totalBooks = sumRow ? sumRow.totalBooks : 0;

    const countPaid = db.prepare("SELECT COUNT(*) as count FROM orders WHERE payment_status = 'PAID'").get() as any;
    const countPending = db.prepare("SELECT COUNT(*) as count FROM orders WHERE payment_status = 'PENDING'").get() as any;
    const countRejected = db.prepare("SELECT COUNT(*) as count FROM orders WHERE payment_status = 'REJECTED'").get() as any;
    
    const currentBatch = Math.floor(totalBooks / 20) + 1;
    const currentSlot = totalBooks % 20;
    const totalRevenue = totalBooks * BOOK_PRICE_IDR;

    res.json({
      success: true,
      totalOrders: orders.length,
      totalBooks,
      totalConfirmedOrders: countPaid ? countPaid.count : 0,
      totalPendingOrders: countPending ? countPending.count : 0,
      totalRejectedOrders: countRejected ? countRejected.count : 0,
      currentBatch,
      currentSlot,
      totalRevenue,
      targetGoal: 5000,
      targetBatches: 250,
      orders
    });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Search Single Order by Order ID or Phone
app.get('/api/orders/search', (req, res) => {
  const query = String(req.query.q || '').trim();
  try {
    if (!query) {
      return res.status(400).json({ success: false, message: 'Query parameter q required' });
    }
    const order = db.prepare('SELECT * FROM orders WHERE order_id = ? OR phone LIKE ? ORDER BY created_at DESC LIMIT 1')
      .get(query, `%${query}%`);

    if (!order) {
      return res.status(404).json({ success: false, message: 'Order tidak ditemukan' });
    }

    res.json({ success: true, order });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// --- SERVER START ---

app.listen(port, () => {
  console.log(`Server API Genesis (Mayar Enabled) berjalan di http://localhost:${port}`);
});

