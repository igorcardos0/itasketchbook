# Itá Sketchbook

**An online store and admin panel for a handmade sketchbook and watercolor notebook studio.**

Itá Sketchbook is a small brand from Salto, SP. This repository holds the store the studio runs: customers configure a notebook, pay with Pix and send the order to the studio on WhatsApp, and the studio edits prices and products in an admin panel.

## What it does

1. **Product page** (`/loja/[slug]`): the customer picks size, paper, cover and finish, and the price updates live.
2. **Cart and checkout:** customer data, pick-up in Salto or shipping. The cart lives in the browser.
3. **Order API** (`POST /api/pedido`): validates everything and **recalculates the price on the server** from the catalog, so the browser never sets the amount. It generates an order code (`ITA-XXXXXXX`) and the Pix "copy and paste" payload.
4. **Order page:** Pix QR code, copy-and-paste code and a button that opens WhatsApp with the order.
5. **Custom orders** (`/encomenda`): quote request sent pre-filled to WhatsApp.
6. **Studio admin** (`/admin`): sign in with email and password, edit prices inline, create and edit products (photo, description, option groups with price add-ons), publish or unpublish, delete.

**Security:** signed httpOnly session cookie (7 days), `/admin` blocked by the proxy and re-checked on every page and action, login attempt limit, server-side price calculation.

**Data:** locally in `loja/data/catalog.json` and `loja/public/uploads/` (git-ignored). On Vercel, where the disk is read-only, the catalog and photos live in Vercel Blob.

## Stack

Next.js 16 (App Router), React, TypeScript, Vercel Blob.

## Run it

```bash
cd loja
npm install
npm run dev -- -p 3001
```

Environment variables (see `loja/.env.example`): `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `ADMIN_SECRET`, `NEXT_PUBLIC_WHATSAPP`, `PIX_KEY`, `BLOB_READ_WRITE_TOKEN` (Vercel) and, optionally, `ORDERS_WEBHOOK_URL`.

## Not included yet

Credit-card payments (the integration point is `POST /api/pedido`), automatic Pix confirmation, shipping cost calculation, stock control and an orders panel (orders arrive by WhatsApp or webhook).

## Repository layout

```text
.
├── loja/      # the Next.js store and admin panel (see loja/README.md, in Portuguese)
└── assets/    # brand logo files and reference photos
```

## Author

Igor Cardoso, [github.com/igorcardos0](https://github.com/igorcardos0)
