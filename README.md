# SOLO Trade Flow — clean-room reconstruction

A from-scratch reimplementation of the storefront observed at
`https://festive-solo-trade-flow.base44.app`, built purely from a static
analysis of that public site (its HTML, its JavaScript bundles, its routes
and its data model). No code was copied from the site's bundles: the
downloaded bundles contain Base44's SDK and third-party libraries, which
are not republished here. Everything in `src/` was written fresh for this
repository.

## What it reproduces

- The storefront: home, store, product pages, cart, orders, wallet,
  community, tournaments, gift cards, profile, login and an admin
  dashboard — the same routes the original app exposes.
- The catalogue: game top-ups for PUBG Mobile, Free Fire, Valorant,
  Roblox, PlayStation and Steam, with prices in USD, SAR, AED, EGP and
  LYD and the exchange-rate model the original uses.
- The data model: entities named `Product`, `Category`, `Currency`,
  `StoreSetting`, `Tournament` and `User`, fetched through a small
  client in `src/lib/api.js` that mirrors the shape the original uses
  (list/get over named entities), with local seed data as a fallback
  when no backend is configured.

## What it does NOT reproduce

- The Base44 backend, its SDK, or its authentication. Login here is a
  local stub; in the original, login happens through Base44 and the
  access token lives in `localStorage` under `base44_access_token`.
- Real payments. Checkout here records an order locally; the original
  loads its payment configuration from the server (PayPal / Stripe /
  crypto) and completes payment there.
- The original's exact visual design — the layout and the Arabic copy
  follow what was observed, but the styling is a fresh Tailwind
  implementation.

## Run it

```bash
npm install
npm run dev      # local development server
npm run build    # production build into dist/
```

Set `VITE_API_URL` to point `src/lib/api.js` at a real backend that
serves the same entity endpoints; without it the app runs on the seed
data in `src/lib/seed.js`.

## How it was derived

See `docs/REVERSE_ENGINEERING.md` for the analysis: the target's
identity (Base44 app id, build hash), the routes, the entities, the
auth model and the security findings (no hardcoded secrets were found
in the original's client code).

## Licence

The code in this repository is original work, MIT licensed. Third-party
dependencies listed in `package.json` keep their own licences.
