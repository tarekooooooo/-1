# Reverse engineering notes — festive-solo-trade-flow.base44.app

Static analysis only (no login, no purchase). Fetched 2026-11-29.

## Target identity

- URL: `https://festive-solo-trade-flow.base44.app`
- Homepage: HTTP 200, 62,472 bytes,
  SHA-256 `63d5ea706a7ddd91eb8200bafb2e039e95cbf2474a0c2f5ed88af2b16233fe39`
- Title: `SOLO — كل ما تحتاجه من العالم الرقمي`
- Platform: Base44. App id `6afb65ed1a822ae52742a55e`,
  build hash `33b794dd9fa9135a77a618840e14e4abf1ff06a4`.
- Stack: React SPA (Vite build), `@base44/sdk`, Tailwind, fonts Tajawal
  + Sora, Lucide icons. 44 JS/CSS assets (916 KB) downloaded for the
  analysis; the main bundle is `assets/index-*.js` (322 KB).

## Routes observed

`/`, `/store`, `/products`, `/products/$slug`, `/cart`, `/orders`,
`/wallet`, `/community`, `/tournaments`, `/gift-cards`, `/profile`,
`/login`, `/admin`.

## Entities (Base44 backend)

`Product`, `Category`, `Currency`, `StoreSetting`, `Tournament`,
`User`. Examples seen in the client: `Product.list({sort:
"-created_date"})`, `Tournament.list({sort: "starts_at", limit: 20})`.

## Auth model

- Login through Base44 in a popup (`app.base44.com`).
- Token in `localStorage` under `base44_access_token`.
- Requests carry `Authorization: Bearer`, `Base44-App-Id`,
  `Base44-Service-Authorization`, `X-Base44-Anonymous-Id` and
  `X-Base44-Build` headers.
- Admin pages are role-gated; the client carries the server-side
  messages "Access not granted" and "Your account is not registered
  for this app".

## Payments and orders

- Payment configuration comes from the server
  (`/apps/{id}/payments/config`); the client mentions PayPal, Stripe
  and crypto. Cart, order creation, tracking and delivery are
  implemented against the backend; no payment credentials live in the
  client.

## Money

- Currencies: USD, SAR, AED, EGP, LYD, with server-side exchange
  rates. No STORIX/TP currency exists in this app.

## Security findings

- No hardcoded secrets: zero matches for `sk-`, `pk_`, API keys or
  JWTs across all bundles.
- No malicious behaviour in the visible client code: all network
  traffic goes to Base44 and Google Fonts.
- Media is served from the public bucket `media.base44.com`; a
  WhatsApp contact link (`wa.me`) is embedded.

## What was NOT copied

The downloaded bundles (Base44 SDK, React, Lucide and the generated
app code) were used for reading only. This repository contains a
fresh implementation written from the findings above.
