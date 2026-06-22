# Cloudflare deployment notes

The simplest path is Cloudflare Pages with the Next.js preset.

Recommended settings:

- Framework preset: Next.js
- Build command: `npm run build`
- Node version: `22`
- Environment variables: copy the same values from `.env.example`

For full Next.js App Router SSR on Cloudflare, use the current Cloudflare Next adapter that matches your account setup. The source code keeps server-only secrets inside route handlers, so Birdeye/Supabase keys should be configured as encrypted environment variables.
