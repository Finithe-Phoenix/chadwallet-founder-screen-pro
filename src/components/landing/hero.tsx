import Link from 'next/link';
import { ArrowRight, BadgeCheck, BrainCircuit, Orbit, ShieldCheck, Sparkles, Zap } from 'lucide-react';
import { PhonePreview } from '@/components/landing/phone-preview';
import { StoreBadges } from '@/components/ui/store-badges';
import { productMetrics } from '@/lib/mock-data';

const heroSignals = [
  'Rotating token banners',
  'Google / Apple sign-in path',
  'Solana-first trading UX',
  'Real-data adapters with safe fallbacks'
];

export function Hero() {
  return (
    <section className="relative mx-auto grid max-w-7xl gap-12 px-4 py-14 sm:px-6 md:py-24 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:px-8">
      <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-chad-green/18 blur-[140px]" />
      <div className="pointer-events-none absolute right-0 top-1/3 -z-10 h-72 w-72 rounded-full bg-chad-mint/12 blur-[110px]" />

      <div>
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-chad-green/20 bg-chad-green/10 px-4 py-2 text-xs font-black uppercase tracking-[0.28em] text-chad-green shadow-[0_0_38px_rgba(0,230,118,0.14)]">
          <Sparkles className="h-4 w-4" />
          Founding Engineer take-home MVP
        </div>

        <div className="max-w-4xl" data-tour="hero">
          <p className="text-sm font-black uppercase tracking-[0.28em] text-white/38">Social trading • Solana • AI-native velocity</p>
          <h1 className="mt-4 font-display text-5xl font-black tracking-[-0.08em] text-white sm:text-7xl lg:text-[5.5rem] lg:leading-[0.96]">
            Build the <span className="gradient-text">hype-to-trade</span> loop founders actually want to ship.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/64 sm:text-xl">
            A ChadWallet-branded launch experience inspired by fomo-style discovery: rotating token banners, Apple/Google auth path, Solana-first tokens, and a bonus trading terminal with a more premium interface.
          </p>
        </div>

        <div className="mt-7 grid gap-3 sm:grid-cols-2">
          {heroSignals.map((signal) => (
            <div className="panel-soft rounded-2xl px-4 py-3 text-sm font-semibold text-white/72" key={signal}>
              <span className="mr-3 inline-flex h-6 w-6 items-center justify-center rounded-full bg-chad-green/14 text-chad-green">
                <BadgeCheck className="h-3.5 w-3.5" />
              </span>
              {signal}
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
          <Link
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-chad-green px-6 py-4 text-base font-black text-black shadow-glow transition hover:scale-[1.02]"
            href="/trade"
          >
            Open trading preview
            <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
          </Link>
          <Link
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-6 py-4 text-base font-black text-white/80 transition hover:border-chad-green/50 hover:text-chad-green"
            href="#alpha-loop"
          >
            See the alpha loop
          </Link>
        </div>

        <StoreBadges className="mt-7" />

        <div className="mt-8 grid max-w-3xl gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {productMetrics.map((metric) => (
            <div className="panel-soft rounded-[1.75rem] p-4" key={metric.label}>
              <p className="text-2xl font-black text-chad-green">{metric.value}</p>
              <p className="mt-1 text-xs font-bold uppercase tracking-[0.16em] text-white/45">{metric.label}</p>
              <p className="mt-2 text-xs leading-5 text-white/42">{metric.detail}</p>
            </div>
          ))}
        </div>

        <div className="mt-7 flex flex-wrap gap-3 text-xs font-bold uppercase tracking-[0.16em] text-white/45">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-2"><Orbit className="h-4 w-4 text-chad-green" /> Next.js + Tailwind</span>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-2"><BrainCircuit className="h-4 w-4 text-chad-green" /> AI-ready delivery</span>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-2"><ShieldCheck className="h-4 w-4 text-chad-green" /> Demo-safe trading</span>
        </div>
      </div>

      <div className="relative mx-auto w-full max-w-[560px]">
        <div className="absolute -left-8 top-10 h-40 w-40 rounded-full bg-chad-mint/20 blur-3xl" />
        <div className="absolute -right-5 bottom-8 h-48 w-48 rounded-full bg-chad-green/20 blur-3xl" />

        <PhonePreview />
        <div className="highlight-ring absolute -bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-chad-green/20 bg-black/80 px-4 py-2 text-xs font-black uppercase tracking-[0.2em] text-chad-green shadow-glow">
          <Zap className="h-4 w-4" />
          Live alpha feed
        </div>
      </div>
    </section>
  );
}
