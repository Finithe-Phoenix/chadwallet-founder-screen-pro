import Link from 'next/link';
import { TrendingUp } from 'lucide-react';
import { cn, formatPercent } from '@/lib/utils';

type BannerToken = {
  symbol: string;
  change: number;
  label?: string;
  href: string;
};

export function TokenBanner({
  tokens,
  direction = 'left',
  compact = false
}: {
  tokens: BannerToken[];
  direction?: 'left' | 'right';
  compact?: boolean;
}) {
  const duplicated = [...tokens, ...tokens];

  return (
    <div className={cn('ticker-mask overflow-hidden border-y border-chad-green/10 bg-black/72 backdrop-blur-xl', compact ? 'py-2' : 'py-3')} data-tour="token-banner">
      <div className={cn('flex min-w-max gap-3 px-3', direction === 'left' ? 'animate-tickerLeft' : 'animate-tickerRight')}>
        {duplicated.map((token, index) => {
          const neutral = token.change === 0;
          const positive = token.change > 0;
          return (
            <Link
              aria-label={`Trade ${token.symbol}, ${token.label ?? formatPercent(token.change)} in 24 hours`}
              className="group inline-flex items-center gap-2 rounded-full border border-chad-green/15 bg-gradient-to-r from-chad-panel/95 to-black/90 px-3 py-1.5 text-xs font-black uppercase tracking-[0.16em] text-white/85 shadow-[0_0_24px_rgba(0,230,118,0.04)] transition hover:-translate-y-0.5 hover:border-chad-green/70 hover:bg-chad-green hover:text-black"
              href={token.href}
              key={`${token.symbol}-${index}`}
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-chad-green/10 text-chad-green group-hover:bg-black/10 group-hover:text-black">
                <TrendingUp className="h-3 w-3" />
              </span>
              <span>${token.symbol}</span>
              <span className={cn('group-hover:text-black', neutral ? 'text-white/50' : positive ? 'text-chad-green' : 'text-chad-red')}>
                {token.label ?? formatPercent(token.change)}
              </span>
              <span className="hidden text-white/30 group-hover:text-black/50 md:inline">tap to trade</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
