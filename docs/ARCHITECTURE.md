# Architecture

## Frontend

- Next.js App Router
- Tailwind CSS
- Componentized landing sections
- Client-side trading terminal state
- Token selected through `?token=<mint-address>` route state

## Auth

`src/components/providers/app-providers.tsx` wraps the app in `PrivyProvider` only when `NEXT_PUBLIC_PRIVY_APP_ID` is present.

This avoids breaking local/demo previews while keeping the real integration path ready.

## Data boundaries

All external data calls go through Next.js API routes.

```text
/api/tokens/trending
/api/tokens/[address]/overview
/api/tokens/[address]/price-history
/api/tokens/[address]/trades
/api/solana/status
/api/waitlist
```

Benefits:

- API keys stay server-side.
- Rate limiting/caching can be added centrally.
- UI can keep working with fallback demo data.
- The reviewer can see exactly where Birdeye/Alchemy/Supabase are integrated.

## Trading safety

The order ticket does not call a swap API, does not create a transaction, and does not request a wallet signature. It only calculates a preview estimate.

This is intentional for a take-home project.

## Live data extension

To move from demo to real execution, add:

1. Wallet connection/session validation.
2. Token allowlist and risk rules.
3. Quote endpoint using the chosen Solana liquidity provider.
4. Transaction simulation.
5. User confirmation.
6. Transaction signing through Privy embedded wallets or connected wallet.
7. Post-trade position persistence.
