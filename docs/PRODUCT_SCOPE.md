# Product scope mapping

## Requirement: fomo.family-like landing page

Delivered as a high-energy social trading landing page with:

- Hero section.
- Token tickers.
- App-store conversion flow.
- Alpha feed narrative.
- Product loop explanation.
- Founder-proof engineering section.

## Requirement: ChadWallet brand

Delivered with:

- ChadWallet logo placeholder.
- App Store and Google Play links.
- Green/black crypto visual system.
- Mobile wallet preview.

Replace placeholder SVGs in `public/` with the official Drive assets before final submission.

## Requirement: sign in with Apple/Google through Privy

Delivered through `PrivyProvider` and login button wiring. Works when `NEXT_PUBLIC_PRIVY_APP_ID` is configured.

## Requirement: supports Solana

Delivered through:

- Solana token data model.
- Solana mint addresses.
- Solana RPC status endpoint.
- SOL/SPL token-oriented UI.

## Requirement: rotating token banners

Delivered at top and bottom. Every token routes to `/trade?token=<address>`.

## Bonus: trading UI

Delivered with three panels:

- Left: trending tokens.
- Middle: token info, chart, holders, live trades.
- Right: buy/sell and user position.

## Tip: power the app with real data

Delivered with live-data adapters and demo fallback:

- Birdeye token/trade/price endpoints.
- Alchemy or Solana RPC status endpoint.
- Supabase optional waitlist persistence.
