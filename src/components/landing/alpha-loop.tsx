import Link from 'next/link';
import { ArrowRight, Radar, ShieldAlert, TrendingUp, UsersRound } from 'lucide-react';
import { alphaEvents, productLoop } from '@/lib/mock-data';
import { cn } from '@/lib/utils';

const iconByType = {
  whale: UsersRound,
  social: Radar,
  listing: TrendingUp,
  risk: ShieldAlert,
  momentum: TrendingUp
};

export function AlphaLoop() {
  return (
    <section id="alpha-loop" className="mx-auto grid max-w-7xl gap-6 px-4 py-12 sm:px-6 lg:grid-cols-[0.92fr_1.08fr] lg:px-8">
      <div className="section-shell glass rounded-[2.5rem] p-6 md:p-8">
        <p className="text-xs font-black uppercase tracking-[0.3em] text-chad-green">Product loop</p>
        <h2 className="mt-3 text-4xl font-black tracking-[-0.05em] text-white md:text-5xl">From hype signal to trade preview in one smooth flow.</h2>
        <div className="mt-7 space-y-3">
          {productLoop.map((step, index) => (
            <div className="panel-soft flex gap-3 rounded-3xl border border-chad-green/10 p-4" key={step}>
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-chad-green font-black text-black shadow-glow">{index + 1}</span>
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.18em] text-white/50">Step 0{index + 1}</p>
                <p className="mt-1 leading-7 text-white/68">{step}</p>
              </div>
            </div>
          ))}
        </div>
        <Link className="mt-7 inline-flex items-center gap-2 rounded-full bg-chad-green px-5 py-3 font-black text-black shadow-glow transition hover:scale-[1.02]" href="/trade">
          Try the flow
          <ArrowRight className="h-5 w-5" />
        </Link>
      </div>

      <div className="section-shell rounded-[2.5rem] border border-chad-green/10 bg-gradient-to-br from-black/55 via-black/35 to-white/[0.03] p-4 shadow-card md:p-6">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.3em] text-chad-green">Live alpha feed</p>
            <h3 className="mt-2 text-2xl font-black text-white">Signals that make the page feel alive</h3>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full border border-chad-green/20 bg-chad-green/10 px-3 py-1 text-xs font-black uppercase tracking-[0.18em] text-chad-green">
            <span className="h-2 w-2 animate-pulseGlow rounded-full bg-chad-green" />
            demo
          </span>
        </div>
        <div aria-live="polite" className="space-y-3">
          {alphaEvents.map((event) => {
            const Icon = iconByType[event.type];
            return (
              <article className="panel-soft rounded-[1.6rem] p-4" key={event.id}>
                <div className="flex items-start gap-3">
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-chad-green/20 bg-chad-green/10 text-chad-green">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-black text-white">${event.token}</p>
                      <span
                        className={cn(
                          'rounded-full px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.18em]',
                          event.impact === 'bullish' && 'bg-chad-green/10 text-chad-green',
                          event.impact === 'neutral' && 'bg-white/10 text-white/60',
                          event.impact === 'caution' && 'bg-chad-gold/10 text-chad-gold'
                        )}
                      >
                        {event.impact}
                      </span>
                      <span className="ml-auto text-xs font-bold text-white/50">{event.timestamp}</span>
                    </div>
                    <h4 className="mt-2 font-black text-white">{event.title}</h4>
                    <p className="mt-1 text-sm leading-6 text-white/52">{event.description}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
