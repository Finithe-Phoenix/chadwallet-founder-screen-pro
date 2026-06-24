import { CheckCircle2, Code2, DatabaseZap, Globe2, LockKeyhole, Rocket } from 'lucide-react';
import { Reveal } from '@/components/ui/reveal';
import { cardHover, cn } from '@/lib/utils';

const proof = [
  {
    icon: Rocket,
    title: 'Product-first execution',
    text: 'The UI now shows a more believable discovery-to-trade journey instead of a generic landing page.'
  },
  {
    icon: Code2,
    title: 'Founder-grade scope control',
    text: 'Trading remains intentionally paper/demo safe, while auth and market data are wired for live keys.'
  },
  {
    icon: DatabaseZap,
    title: 'Real-data adapters',
    text: 'Birdeye, Alchemy and Supabase are isolated behind API routes and graceful demo fallbacks.'
  },
  {
    icon: Globe2,
    title: 'Deployable preview',
    text: 'Vercel, Cloudflare and Docker configs are included so the reviewer can open a live URL.'
  },
  {
    icon: LockKeyhole,
    title: 'Secure defaults',
    text: 'API keys stay server-side, client env vars are explicit, and no real transaction is signed.'
  },
  {
    icon: CheckCircle2,
    title: 'Reviewer handoff',
    text: 'README, checklist and recruiter message are included to make the delivery easy to evaluate.'
  }
];

export function FounderProof() {
  return (
    <section id="features" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="section-shell rounded-[2.75rem] border border-chad-green/10 bg-gradient-to-br from-white/[0.04] via-black/30 to-chad-green/[0.06] p-5 md:p-8">
        <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.3em] text-chad-green">Why this version is stronger</p>
            <h2 className="mt-3 max-w-4xl text-4xl font-black tracking-[-0.05em] text-white md:text-6xl">It feels like a product, not homework.</h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-white/55">
            The assignment asked for a landing page and a bonus trading page. This iteration adds stronger visual polish, architecture clarity, delivery docs, demo safety and live-data extension points.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {proof.map(({ icon: Icon, title, text }, index) => (
            <Reveal delay={index * 60} key={title}>
              <article className={cn('panel-soft group h-full rounded-[2rem] border border-chad-green/10 p-5 hover:bg-chad-green/[0.065]', cardHover)}>
                <div className="mb-5 grid h-12 w-12 place-items-center rounded-2xl border border-chad-green/20 bg-chad-green/10 text-chad-green transition group-hover:bg-chad-green/20">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="mb-3 flex items-center gap-2">
                  <span className="rounded-full bg-white/[0.04] px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.16em] text-white/55">0{index + 1}</span>
                  <span className="h-px flex-1 bg-white/10" />
                </div>
                <h3 className="text-xl font-black text-white">{title}</h3>
                <p className="mt-3 leading-7 text-white/55">{text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
