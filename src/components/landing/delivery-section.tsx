import { Check, Cloud, Database, KeyRound, ServerCog, ShipWheel } from 'lucide-react';
import { cardHover, cn } from '@/lib/utils';

const stack = [
  { icon: KeyRound, label: 'Privy', detail: 'Google/Apple auth path and embedded Solana wallet configuration.' },
  { icon: Database, label: 'Birdeye', detail: 'Trending tokens, overview, trades and price history via server API routes.' },
  { icon: ServerCog, label: 'Alchemy RPC', detail: 'Solana status endpoint with latency and slot checks.' },
  { icon: Cloud, label: 'Vercel / Cloudflare', detail: 'Ready for fast live preview deployment.' },
  { icon: ShipWheel, label: 'Supabase optional', detail: 'Waitlist and event capture with graceful demo mode.' }
];

export function DeliverySection() {
  return (
    <section id="data-stack" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8 max-w-3xl">
        <p className="text-xs font-black uppercase tracking-[0.3em] text-chad-green">Engineering delivery</p>
        <h2 className="mt-3 text-4xl font-black tracking-[-0.05em] text-white md:text-6xl">Reviewers can understand the architecture at a glance.</h2>
        <p className="mt-4 leading-7 text-white/55">
          The package is structured so a startup founder can open the demo quickly, while an engineer can inspect the data boundaries, fallback behavior and deployment path.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
        {stack.map(({ icon: Icon, label, detail }) => (
          <article className={cn('panel-soft group rounded-[2rem] border border-chad-green/10 p-5', cardHover)} key={label}>
            <div className="grid h-11 w-11 place-items-center rounded-2xl bg-chad-green/10 text-chad-green transition group-hover:bg-chad-green/20">
              <Icon className="h-5 w-5" />
            </div>
            <h3 className="mt-4 text-xl font-black text-white">{label}</h3>
            <p className="mt-2 text-sm leading-6 text-white/52">{detail}</p>
          </article>
        ))}
      </div>
      <div className="mt-6 grid gap-4 rounded-[2rem] border border-chad-green/10 bg-chad-green/[0.055] p-5 md:grid-cols-3">
        {['No API key? Demo data keeps the preview alive.', 'API key configured? Server routes switch to live mode.', 'No real money movement. Trade ticket is intentionally paper-only.'].map((item) => (
          <p className="flex gap-3 text-sm font-bold leading-6 text-white/65" key={item}>
            <Check className="mt-0.5 h-5 w-5 shrink-0 text-chad-green" />
            {item}
          </p>
        ))}
      </div>
    </section>
  );
}
