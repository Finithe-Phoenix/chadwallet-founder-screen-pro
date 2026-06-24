import Link from 'next/link';
import { Apple, Chrome, MousePointerClick, Smartphone, WalletCards } from 'lucide-react';
import { StoreBadges } from '@/components/ui/store-badges';
import { cardHover, cn } from '@/lib/utils';

const steps = [
  { icon: Chrome, title: 'Continue with Google', text: 'Privy path prepared for fast onboarding and embedded wallets.' },
  { icon: Apple, title: 'Continue with Apple', text: 'Mobile-friendly auth layout matching the app-store conversion flow.' },
  { icon: WalletCards, title: 'Solana wallet ready', text: 'The UI speaks SPL tokens, SOL balances and token addresses from the first screen.' },
  { icon: MousePointerClick, title: 'Tap token → trade', text: 'Every banner token routes into the terminal with the selected token loaded.' }
];

export function ConversionSection() {
  return (
    <section id="conversion" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="section-shell grid gap-6 rounded-[2.75rem] border border-chad-green/10 bg-gradient-to-br from-chad-panel/88 via-black/65 to-chad-green/10 p-5 shadow-card lg:grid-cols-[0.88fr_1.12fr] lg:p-8">
        <div className="relative overflow-hidden rounded-[2.25rem] border border-white/10 bg-black/45 p-6">
          <div className="absolute -right-14 -top-14 hidden h-44 w-44 rounded-full bg-chad-green/20 blur-3xl md:block" />
          <Smartphone className="h-10 w-10 text-chad-green" />
          <h2 className="mt-5 text-4xl font-black tracking-[-0.05em] text-white md:text-5xl">Built to convert app users and web traders.</h2>
          <p className="mt-4 leading-7 text-white/58">
            This landing page is not only visual; it creates a clear commercial story: install the app, sign in, scan moving tokens, open the terminal and preview a trade.
          </p>
          <StoreBadges className="mt-6" />
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <div className="panel-soft rounded-2xl p-4">
              <p className="text-[10px] font-black uppercase tracking-[0.18em] text-white/55">Primary CTA</p>
              <p className="mt-1 text-lg font-black text-white">Install or open app</p>
            </div>
            <div className="panel-soft rounded-2xl p-4">
              <p className="text-[10px] font-black uppercase tracking-[0.18em] text-white/55">Secondary CTA</p>
              <p className="mt-1 text-lg font-black text-white">Jump straight to trade</p>
            </div>
          </div>
          <Link className="mt-6 inline-flex rounded-full border border-chad-green/25 px-5 py-3 font-black text-chad-green transition hover:bg-chad-green hover:text-black" href="/trade">
            Open the bonus trading page
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {steps.map(({ icon: Icon, title, text }) => (
            <article className={cn('panel-soft group rounded-[2rem] border border-chad-green/10 p-5', cardHover)} key={title}>
              <div className="grid h-11 w-11 place-items-center rounded-2xl bg-chad-green/10 text-chad-green transition group-hover:bg-chad-green/20">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-xl font-black text-white">{title}</h3>
              <p className="mt-2 leading-7 text-white/54">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
