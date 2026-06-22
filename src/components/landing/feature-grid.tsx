import { BellRing, CandlestickChart, KeyRound, Radar, ShieldCheck, UsersRound } from 'lucide-react';

const features = [
  {
    icon: UsersRound,
    title: 'Social trading graph',
    body: 'Follow top wallets, discover what smart traders are buying, and turn attention into execution.'
  },
  {
    icon: KeyRound,
    title: 'Privy onboarding',
    body: 'Google and Apple login path with Solana embedded wallets so non-crypto users can start fast.'
  },
  {
    icon: Radar,
    title: 'Rotating token radar',
    body: 'Top and bottom tickers expose momentum tokens and deep-link directly into the terminal.'
  },
  {
    icon: CandlestickChart,
    title: 'Trading terminal',
    body: 'Token list, chart, holders, live trades, order ticket, and user position in one focused layout.'
  },
  {
    icon: BellRing,
    title: 'Real-time feel',
    body: 'Live trade stream, wallet activity cards, and price movement feedback tuned for high-frequency UX.'
  },
  {
    icon: ShieldCheck,
    title: 'Safe MVP boundary',
    body: 'Paper-trade UI only by default; API routes are ready to swap in production execution later.'
  }
];

export function FeatureGrid() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8" id="features">
      <div className="mb-10 max-w-3xl">
        <p className="text-xs font-black uppercase tracking-[0.32em] text-chad-green">Minimum screen + bonus</p>
        <h2 className="mt-3 text-4xl font-black tracking-tight text-white sm:text-6xl">Everything the screen asked for, wired as a product.</h2>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => (
          <article className="glass group rounded-[2rem] p-6 transition hover:-translate-y-1 hover:border-chad-green/40" key={feature.title}>
            <div className="mb-6 inline-grid h-12 w-12 place-items-center rounded-2xl bg-chad-green text-black shadow-glow">
              <feature.icon className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-black text-white">{feature.title}</h3>
            <p className="mt-3 leading-7 text-white/55">{feature.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
