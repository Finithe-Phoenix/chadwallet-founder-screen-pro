import Image from 'next/image';
import { StoreBadges } from '@/components/ui/store-badges';
import { cardHover, cn } from '@/lib/utils';

const flowShots = [
  { src: '/flow/launch-4.png', alt: 'Launch a token on ChadWallet' },
  { src: '/flow/buy-sell-4.png', alt: 'Buy and sell trending tokens' },
  { src: '/flow/portfolio-4.png', alt: 'Manage your assets and portfolio' },
  { src: '/flow/memecoin-4.png', alt: 'Discover memecoins early' },
  { src: '/flow/kol-4.png', alt: 'Follow top traders and KOLs' },
  { src: '/flow/relaunch-4.png', alt: 'Relaunch and trade tokens' }
];

export function AppShowcase() {
  return (
    <section id="app" className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-sm font-black uppercase tracking-[0.28em] text-chad-green">The real app</p>
        <h2 className="mt-3 font-display text-4xl font-black tracking-tight text-white sm:text-5xl">
          This is <span className="gradient-text">ChadWallet</span> shipping today
        </h2>
        <p className="mt-5 text-lg leading-8 text-white/60">
          Real product screens from the live iOS and Android apps — token discovery, one-tap buy/sell, portfolio, and top-trader copy flows.
        </p>
        <StoreBadges className="mt-7 justify-center" />
      </div>

      <div className="mt-12 aspect-video overflow-hidden rounded-[2rem] border border-chad-green/15 bg-black/40 shadow-card">
        <video
          className="h-full w-full object-cover"
          src="/chadwallet.mp4"
          poster="/screens/token.png"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        {flowShots.map((shot) => (
          <div
            key={shot.src}
            className={cn('overflow-hidden rounded-[1.6rem] border border-white/10 bg-black/30', cardHover)}
          >
            <Image
              src={shot.src}
              alt={shot.alt}
              width={3840}
              height={2160}
              className="h-auto w-full"
              sizes="(max-width: 1024px) 100vw, 600px"
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
