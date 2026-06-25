'use client';

import { GuidedTour, type TourStep } from '@/components/tour/guided-tour';

const landingSteps: TourStep[] = [
  {
    selector: '[data-tour="hero"]',
    title: 'Welcome to ChadWallet',
    body: 'A fomo-style, hype-to-trade launch experience for Solana — real data and a real deploy, not a mockup. Take 30 seconds and I’ll show you around.'
  },
  {
    selector: '[data-tour="token-banner"]',
    title: 'Live trending tokens',
    body: 'These tickers stream live from Birdeye. Tap any one and it opens pre-loaded in the trading terminal.'
  },
  {
    selector: '#app',
    title: 'The real product',
    body: 'Actual iOS & Android screens and feature flows — discovery, one-tap buy/sell, portfolio and copy-trading.'
  },
  {
    selector: '#waitlist',
    title: 'Join the waitlist',
    body: 'Persisted to Supabase when configured (safe demo mode otherwise). Drop an email and watch the confetti. 🎉'
  },
  {
    selector: '[data-tour="__finish__"]',
    title: 'Now the fun part',
    body: 'The bonus trading terminal: live charts, instant search, a per-user watchlist and a safe paper-trade ticket. Let’s open it.',
    ctaHref: '/trade?tour=1',
    ctaLabel: 'Open the terminal'
  }
];

const terminalSteps: TourStep[] = [
  {
    selector: '[data-tour="market-status"]',
    title: 'Live chain status',
    body: 'Solana slot and RPC latency via Alchemy, with a clear “paper only” safety badge. Everything degrades to demo data without keys.'
  },
  {
    selector: '[data-tour="token-list"]',
    title: 'Live Solana markets',
    body: 'Trending tokens with price, volume, social mentions and a risk read — straight from Birdeye.'
  },
  {
    selector: '[data-tour="search"]',
    title: 'Find anything',
    body: 'Filter instantly by symbol, name or mint address.'
  },
  {
    selector: '[data-tour="watchlist"]',
    title: 'Your watchlist',
    body: 'Star any token to save it. Signed in, it persists to Supabase per user; logged out, it’s kept for the session.'
  },
  {
    selector: '[data-tour="chart"]',
    title: 'Real price action',
    body: 'Interactive price history rendered with TradingView Lightweight Charts.'
  },
  {
    selector: '[data-tour="order-ticket"]',
    title: 'Preview a trade',
    body: 'Size an order and preview the estimate. It’s intentionally paper-only — it never signs or submits a real transaction.'
  }
];

export function LandingTour() {
  return <GuidedTour autoStartFirstVisit label="Take the tour" steps={landingSteps} storageKey="chad-tour-landing" />;
}

export function TerminalTour() {
  return <GuidedTour autoStartParam="tour" label="Tour the terminal" steps={terminalSteps} storageKey="chad-tour-terminal" />;
}
