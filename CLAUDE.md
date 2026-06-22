# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

A Next.js (App Router) + TypeScript + Tailwind demo built as a founding-engineer screening assignment for ChadWallet: a fomo.family-style Solana social-trading landing page plus a bonus trading terminal. It is a deployable MVP, not a static mock.

**Core design principle — safe by default:** the app runs fully with deterministic demo data when no API keys are present, and transparently switches to live data when env vars are configured. The order ticket never builds a transaction or requests a wallet signature; it only computes preview estimates. Preserve this behavior when making changes.

## Commands

```bash
npm run dev        # local dev server at http://localhost:3000
npm run build      # production build
npm run start      # serve the production build
npm run lint       # eslint (eslint-config-next, flat config)
npm run typecheck  # tsc --noEmit
npm run format     # prettier --write .
```

Requires Node >= 22. There is no test suite or test runner configured.

## Architecture

### Data boundary (the key pattern)
All external data access flows through Next.js route handlers under `src/app/api/**` — the browser never calls Birdeye/Alchemy/Supabase directly, so secrets stay server-side. Each route follows the same shape:

1. Attempt the live call (via `birdeyeFetch` or a raw `fetch`).
2. On any error or missing key, fall back to demo data and respond with `{ mode: 'demo', ... }`; live responses use `{ mode: 'live', data }` (or `'rpc'`/`'alchemy'` for Solana status).

Routes: `/api/tokens/trending`, `/api/tokens/[address]/overview`, `/api/tokens/[address]/price-history`, `/api/tokens/[address]/trades`, `/api/solana/status`, `/api/waitlist`. They set `export const dynamic = 'force-dynamic'`.

### `src/lib/birdeye.ts` — adapter layer
This is where live-vs-demo translation lives. `birdeyeFetch` throws if `BIRDEYE_API_KEY` is unset; the `normalize*` functions defensively map Birdeye's loosely-typed payloads onto the `Token`/`PricePoint`/`LiveTrade` types, filling any missing field from the matching demo token. `fallbackJson` wraps demo responses. When adding a real data source, add it here and in a route handler — keep raw clients out of components.

### `src/lib/env.ts` — single env access point
`publicEnv` (NEXT_PUBLIC_* / browser-safe), `serverEnv` (secrets + RPC URL with Alchemy→generic→mainnet-beta fallback), and `isPrivyConfigured`. Read env through this module rather than `process.env` directly.

### Auth (Privy) — conditional provider
`src/components/providers/app-providers.tsx` wraps children in `PrivyProvider` **only when `NEXT_PUBLIC_PRIVY_APP_ID` is set**; otherwise it renders children unwrapped so demo previews never break. Login methods: google, apple, email; Solana embedded wallets auto-create for users without wallets. Any code touching Privy hooks must tolerate the provider being absent.

### Frontend structure
- `src/app/page.tsx` — landing page, composed of sections in `src/components/landing/*`.
- `src/app/trade/page.tsx` → `src/components/trading/trading-terminal.tsx` — the terminal. Selected token is driven by the URL query `?token=<mint-address>`; `TradingTerminal` reads it via `useSearchParams` and navigates with `router.push`. Layout is a 3-column grid: `TokenList` | `TokenDetails` | (`OrderTicket` + `UserPosition`).
- Components fetch their own data client-side from the API routes and degrade to `demoTokens` on failure.
- `src/lib/mock-data.ts` is the source of truth for demo tokens and the generators (`generatePriceHistory`, `generateLiveTrades`, `getTokenByAddress`) used by both the demo path and as normalization fallbacks.
- Shared types live in `src/types/token.ts`. Chain is `'solana'` only.

### Supabase (optional persistence)
`src/lib/supabase.ts` returns `null` from `getSupabaseAdmin()` when not configured; `/api/waitlist` then responds in demo mode instead of erroring. Schema lives in `supabase/migrations/001_initial.sql` (table `waitlist_events`).

## Conventions
- Import alias `@/*` → `./src/*`.
- TypeScript strict mode is on; charts use `lightweight-charts`, icons use `lucide-react`.
- Brand colors and animations are defined in `tailwind.config.ts` under the `chad` color namespace; the primary accent is `chad-green` `#00e676` (the real ChadWallet emerald). Use these tokens rather than ad-hoc hex values.
- Official brand assets live in `public/`: `chadwallet-mark.png` (logo — white "chad" head on black), `screens/*.png` (App Store creatives, 1242×2688, used in the hero phone preview), `flow/*.png` (16:9 feature banners, used in `app-showcase.tsx`), and `chadwallet.mp4` (product video). The originals are unpacked under `brand-assets/`. The old `chadwallet-icon.svg`/`chadwallet-logo.svg` placeholders are unused.
- `next.config.ts` marks the `@solana/kit` / `@solana-program/*` packages as commonjs externals — leave that webpack config in place.

## Environment variables
Copy `.env.example` to `.env.local`. All are optional; absent keys → demo mode.
- `NEXT_PUBLIC_PRIVY_APP_ID`, `NEXT_PUBLIC_PRIVY_CLIENT_ID` — auth.
- `BIRDEYE_API_KEY`, `BIRDEYE_CHAIN` (default `solana`) — token data.
- `ALCHEMY_SOLANA_RPC_URL` or `SOLANA_RPC_URL` — chain status.
- `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` — waitlist persistence.
- `NEXT_PUBLIC_APP_URL` — used for metadata base.

## Deployment
Targets Vercel (primary) and Cloudflare Pages. Build command `npm run build` for both; Cloudflare specifics in `cloudflare/README.md`, Vercel config in `vercel.json`.
