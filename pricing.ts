import 'dotenv/config';
// Sumber tunggal harga & komisi (sisi server).
// Harga diputuskan pemilik: Rp66.900, harga lama Rp149.500 dan Rp129.000 dicoret (keputusan 2026-12-18).
//
// Produk Mayar "WASTE MANAGEMENT GENESIS-0" (id 94082561-6ff4-42ad-9fe8-3337ae551344) harus
// memakai harga yang sama; link pembayaran Mayar menagih harga produk di Mayar, bukan angka di file ini.
export const BOOK_PRICE_IDR = 66900;
export const STRUCK_PRICES_IDR = [149500, 129000]; // harga coret (hanya tampilan); Rp150.000 tidak dipakai lagi
export const AFFILIATE_COMMISSION_RATE = 0.45;
export const AFFILIATE_COMMISSION_IDR = Math.round(BOOK_PRICE_IDR * AFFILIATE_COMMISSION_RATE);

// Produk Mayar yang dipakai (sudah ada, tidak dibuat baru).
export const MAYAR_PRODUCT_ID = process.env.MAYAR_PRODUCT_ID || '94082561-6ff4-42ad-9fe8-3337ae551344';
export const MAYAR_PAYMENT_LINK =
  process.env.MAYAR_PAYMENT_LINK || 'https://sampahku.myr.id/pl/waste-management-genesis-80497';
