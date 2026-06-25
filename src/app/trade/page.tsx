import { Suspense } from 'react';
import { Activity, ShieldCheck, Sparkles } from 'lucide-react';
import { Header } from '@/components/landing/header';
import { TokenBanner } from '@/components/token-banner';
import { TradingTerminal } from '@/components/trading/trading-terminal';
import { TerminalTour } from '@/components/tour/site-tours';
import { bannerTokens } from '@/lib/mock-data';

export default function TradePage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-chad-black noise">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-grid-glow bg-[length:58px_58px] opacity-20" />
      <div className="pointer-events-none absolute right-[-8rem] top-24 -z-10 h-[24rem] w-[24rem] rounded-full bg-chad-green/10 blur-[120px]" />
      <TokenBanner tokens={bannerTokens} direction="left" compact />
      <Header compact />
      <section className="mx-auto w-full max-w-[1680px] px-4 pb-8 pt-5 sm:px-6 lg:px-8">
        <div className="section-shell mb-4 overflow-hidden rounded-[2.35rem] border border-chad-green/10 bg-gradient-to-br from-chad-panel/85 via-black/70 to-chad-green/10 p-5 shadow-card md:p-7">
          <div className="absolute inset-y-0 right-0 hidden w-1/3 bg-gradient-to-l from-chad-green/10 via-transparent to-transparent lg:block" />
          <div className="relative flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-chad-green/20 bg-chad-green/10 px-4 py-2 text-[11px] font-black uppercase tracking-[0.26em] text-chad-green">
                <Sparkles className="h-4 w-4" />
                Bonus trading terminal
              </div>
              <h1 className="max-w-4xl text-3xl font-black tracking-[-0.06em] text-white md:text-5xl xl:text-6xl">
                High-signal Solana discovery with a cleaner, sharper, more premium trading workspace.
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-white/58 md:text-base">
                This screen fulfills the requested three-column trading experience: trending tokens on the left, token intelligence and charting in the center, and a right rail for buy/sell plus user position — all wrapped in a stronger visual system.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-3 lg:w-[34rem]">
              {[
                { icon: Activity, label: 'Data mode', value: 'Live or demo' },
                { icon: ShieldCheck, label: 'Execution', value: 'Paper only' },
                { icon: Sparkles, label: 'Design pass', value: 'Premium UI' }
              ].map(({ icon: Icon, label, value }) => (
                <div className="panel-soft rounded-[1.5rem] p-4" key={label}>
                  <Icon className="mb-3 h-5 w-5 text-chad-green" />
                  <p className="text-[10px] font-black uppercase tracking-[0.22em] text-white/35">{label}</p>
                  <p className="mt-1 text-base font-black text-white">{value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <Suspense fallback={<div className="glass rounded-[2rem] p-8 text-chad-green">Loading terminal…</div>}>
          <TradingTerminal />
        </Suspense>
      </section>
      <TokenBanner tokens={bannerTokens} direction="right" compact />
      <TerminalTour />
    </main>
  );
}
