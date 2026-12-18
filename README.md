# MK'S KITCHEN

Next.js 15 + React 19 food-ordering MVP for Vizianagaram, Andhra Pradesh.

## Features
- Responsive home page and menu catalogue
- Search and category filters
- Cart with browser local-storage persistence
- Quantity editing and checkout validation
- Delivery, pickup and visit selection
- WhatsApp order-message handoff
- Health endpoint: /api/health

## Local setup
Requires Node.js 20.9 or newer.

```bash
npm install
cp .env.example .env.local
```

Set NEXT_PUBLIC_WHATSAPP_NUMBER to your WhatsApp number with country code and digits only (example: 919876543210), then run:

```bash
npm run dev
```

Open http://localhost:3000

## Production build
```bash
npm run typecheck
npm run build
```

## Before launch
Review dish names and prices in src/lib/menu.ts. Confirm delivery coverage, delivery charge, opening hours, kitchen address, contact information and applicable FSSAI details.

This MVP sends an order request to WhatsApp. It does not collect online payments, verify UPI transactions, create server-side order records, integrate PhonePe, book Rapido delivery or provide an admin dashboard. The ₹30 delivery fee is only a placeholder. Never treat a payment screenshot as proof of payment. Add official merchant integrations and server-side verification before enabling online payments.
