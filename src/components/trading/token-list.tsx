import { Flame, Search, ShieldAlert } from 'lucide-react';
import { formatCompact, formatCurrency, formatPercent, cn } from '@/lib/utils';
import type { Token } from '@/types/token';

export function TokenList({
  tokens,
  selectedAddress,
  onSelect,
  loading
}: {
  tokens: Token[];
  selectedAddress: string;
  onSelect: (token: Token) => void;
  loading: boolean;
}) {
  return (
    <aside className="glass overflow-hidden rounded-[2rem]">
      <div className="border-b border-chad-green/10 p-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.26em] text-chad-green">Left rail</p>
            <h2 className="mt-1 text-2xl font-black text-white">Trending</h2>
          </div>
          {loading ? (
            <span className="animate-pulse rounded-full bg-chad-green/20 px-3 py-1 text-xs font-black text-chad-green">sync</span>
          ) : (
            <span className="rounded-full bg-white/5 px-3 py-1 text-xs font-black text-white/45">{tokens.length} pairs</span>
          )}
        </div>
        <div className="mt-4 flex items-center gap-2 rounded-2xl border border-white/10 bg-black/40 px-3 py-3 text-white/40">
          <Search className="h-4 w-4" />
          <span className="text-sm">Search token, ticker, wallet…</span>
        </div>
      </div>
      <div className="max-h-[720px] overflow-auto p-2">
        {loading
          ? Array.from({ length: 6 }).map((_, index) => (
              <div className="skeleton mb-2 h-[150px] w-full rounded-3xl border border-white/5" key={`skeleton-${index}`} aria-hidden />
            ))
          : tokens.map((token, index) => {
          const selected = token.address === selectedAddress;
          const riskTone = token.risk === 'low' ? 'text-chad-green' : token.risk === 'medium' ? 'text-chad-gold' : 'text-chad-red';
          return (
            <button
              className={cn(
                'mb-2 w-full rounded-3xl border p-4 text-left transition hover:-translate-y-0.5 hover:border-chad-green/40 hover:bg-chad-green/5',
                selected ? 'border-chad-green/60 bg-gradient-to-br from-chad-green/10 to-white/[0.04] shadow-[0_0_34px_rgba(0,230,118,0.08)]' : 'border-white/5 bg-white/[0.02]'
              )}
              key={`${token.address}-${index}`}
              onClick={() => onSelect(token)}
              type="button"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="relative grid h-11 w-11 place-items-center rounded-2xl bg-white/10 text-xl">
                    {token.icon}
                    <span className="absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full bg-chad-green text-[10px] font-black text-black">{token.rank ?? index + 1}</span>
                  </div>
                  <div>
                    <p className="font-black text-white">${token.symbol}</p>
                    <p className="text-xs text-white/45">{token.name}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={token.change24h >= 0 ? 'font-black text-chad-green' : 'font-black text-chad-red'}>
                    {formatPercent(token.change24h)}
                  </p>
                  <p className="mt-1 text-[10px] font-black uppercase tracking-[0.16em] text-white/45">24h</p>
                </div>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2 text-xs">
                <div>
                  <p className="text-white/50">Price</p>
                  <p className="font-black text-white">{formatCurrency(token.price, token.price < 0.01 ? 6 : 2)}</p>
                </div>
                <div>
                  <p className="text-white/50">Vol</p>
                  <p className="font-black text-white">{formatCompact(token.volume24h)}</p>
                </div>
                <div>
                  <p className="text-white/50">Score</p>
                  <p className="font-black text-chad-green">{token.score}</p>
                </div>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-white/[0.04] px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.14em] text-white/45">
                  <Flame className="h-3 w-3 text-chad-green" /> {formatCompact(token.socialMentions ?? 0)} mentions
                </span>
                <span className={cn('inline-flex items-center gap-1 rounded-full bg-white/[0.04] px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.14em]', riskTone)}>
                  <ShieldAlert className="h-3 w-3" /> {token.risk ?? 'medium'} risk
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </aside>
  );
}
