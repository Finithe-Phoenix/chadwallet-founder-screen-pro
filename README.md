# ChadWallet Founding Engineer Screen

A production-style Next.js demo for the ChadWallet founding engineer assignment:

- fomo-style landing page using the ChadWallet brand direction.
- Apple/Google sign-in path through Privy, with Solana embedded wallet configuration.
- Solana-focused token discovery and trading terminal.
- Rotating token banners at the top and bottom; clicking any token opens the trading page.
- Bonus trading UI: trending tokens, token details, TradingView Lightweight Charts, holders, live trades, buy/sell ticket, and user position.
- Birdeye, Alchemy/Solana RPC, Supabase, Vercel, and Cloudflare-ready structure.

> The app is safe by default: without API keys it runs fully with demo data and no real trades are executed.

## Quick start

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

## Environment setup

### Privy

Set:

```bash
NEXT_PUBLIC_PRIVY_APP_ID=your_privy_app_id
NEXT_PUBLIC_PRIVY_CLIENT_ID=your_privy_client_id_optional
```

In the Privy dashboard enable:

- Google login.
- Apple login.
- Solana embedded wallets.

When the Privy env value is empty, the app shows a polished demo login state so the reviewer can still navigate the entire product.

### Birdeye

Set:

```bash
BIRDEYE_API_KEY=your_key
BIRDEYE_CHAIN=solana
```

The app proxies Birdeye calls through Next.js route handlers so the key is never exposed to the browser. If Birdeye is not configured or returns an error, the terminal falls back to deterministic demo data.

### Alchemy / Solana RPC

Set one of:

```bash
ALCHEMY_SOLANA_RPC_URL=https://solana-mainnet.g.alchemy.com/v2/<key>
SOLANA_RPC_URL=https://api.mainnet-beta.solana.com
```

`/api/solana/status` reads the latest slot and reports latency.

### Supabase

Run the migration in `supabase/migrations/001_initial.sql`, then set:

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
```

The landing page waitlist endpoint persists records only when Supabase is configured.

## Deploy to Vercel

```bash
vercel
vercel env add NEXT_PUBLIC_PRIVY_APP_ID
vercel env add BIRDEYE_API_KEY
vercel env add ALCHEMY_SOLANA_RPC_URL
vercel --prod
```

## Deploy to Cloudflare Pages

Use the same build command and output directory:

```bash
npm run build
```

Cloudflare Pages configuration is documented in `cloudflare/README.md`.

## Project structure

```text
src/app                 Next.js App Router pages and route handlers
src/components          Landing, auth, trading, and UI components
src/lib                 API clients, demo data, Supabase client, utilities
src/types               Shared TypeScript types
supabase/migrations     Optional persistence schema
public                  Inline brand/demo assets
```

## Notes for the reviewer

This is intentionally implemented as a polished, deployable MVP rather than a static mock. The real-data adapters are isolated in `src/lib/birdeye.ts` and `src/app/api/**`, making it easy to replace mocks with production endpoints and add order execution later.
