# Product Specification: Waste Management Genesis (WMG)

## 1. Project Overview
**Waste Management Genesis** is an educational and commercial platform focused on waste management solutions. The project aims to convert environmental awareness into action through premium content (Documentary & Ebook) while providing financial opportunities through a dedicated affiliate program.

## 2. Target Audience
*   **Eco-Conscious Individuals**: People interested in sustainable living.
*   **Households**: Residents looking for practical waste management tips (e.g., composting, waste sorting).
*   **Affiliates/Digital Marketers**: Individuals looking for high-commission green-niche products.

## 3. Core Features

### 3.1. Landing & Marketing
*   **Cinematic Landing Page**: High-conversion design with modern aesthetics (Glassmorphism, animations).
*   **Trailer Modal**: Instant access to a video teaser to build interest.
*   **Exit-Intent Popup**: Retargets leaving visitors with a specific value proposition ("Jangan Pergi Dulu").
*   **Cookie Consent Banner**: Ensures compliance and privacy notification.

### 3.2. Content Delivery (Watch View)
*   **Video Documentary Player**: Interactive player featuring the main content.
*   **Delayed Monetization**: Content is partially gated or features a "Buy Now" pitch for the full report/ebook.
*   **Success Confirmation**: Dynamic UI feedback after successful payment, granting immediate access.

### 3.3. Affiliate Partner System (WMG PARTNER)
*   **Real-time Tracking**: Captures `ref` parameters from URLs and persists visitor attribution for 30+ days (localStorage).
*   **Partner Dashboard**: Live statistics showing:
    *   Total Clicks (Real-time).
    *   Conversion Count.
    *   Earned Commission (IDR).
    *   Current Balance & Payout History.
*   **Automated Link Generator**: Generates unique tracking URLs for social media.

### 3.4. Secure Payment Integration
*   **Mayar Payment Network**: Fully integrated for IDR payments (Bank Transfer, E-Wallets).
*   **Server-Side Security**: Payment links are generated via the backend to protect API keys.
*   **Webhook Automation**: Automated sale confirmation and balance updates upon successful payment.

## 4. Technical Architecture

### 4.1. Tech Stack
*   **Frontend**: React.js, TypeScript, Vite, Tailwind CSS, Framer Motion (Animations), Lucide React (Icons).
*   **Backend**: Node.js, Express.js.
*   **Database**: SQLite (`better-sqlite3`) for lightweight, high-performance local storage.
*   **Deployment**: Support for Vercel (Frontend) and standard VPS (Server).

### 4.2. Database Schema
*   **Table `affiliates`**: Stores partner data, registration info, and balance.
*   **Table `click_logs`**: Tracks visitor activity and attribution.
*   **Table `sales_history`**: Records transactions, associated affiliate IDs, and commission status.

## 5. Monetization Model
*   **Product Price**: Rp 150.000,- (Genesis Report Ebook).
*   **Affiliate Commission**: 45% (Rp 67.500,-) per verified sale.

## 6. Current Roadmap (Status: Development)
*   [x] Initial Landing UI.
*   [x] Real Affiliate Tracking Backend.
*   [x] Secure Mayar Payment Integration.
*   [x] Automatic Commission Webhook.
*   [ ] Email Automation (Paska-Pembelian).
*   [ ] Member Area (Download Portal).

---
*Created on: 2026-04-04*
