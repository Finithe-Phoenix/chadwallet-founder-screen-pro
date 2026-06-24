import { demoPortfolio } from '@/lib/mock-data';
import { cn, formatCurrency, formatPercent } from '@/lib/utils';
import type { Token } from '@/types/token';

export function UserPosition({ token }: { token: Token }) {
  const entry = token.price * 0.91;
  const size = token.symbol === 'SOL' ? 2.4 : 21000;
  const pnl = ((token.price - entry) / entry) * 100;
  const value = size * token.price;

  return (
    <aside className="glass rounded-[2rem] p-5">
      <p className="text-xs font-black uppercase tracking-[0.26em] text-chad-green">User position</p>
      <div className="mt-4 rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.03] to-chad-green/[0.04] p-4">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-2xl font-black text-white">{token.symbol}</p>
            <p className="text-sm text-white/45">Paper position</p>
          </div>
          <p className={pnl >= 0 ? 'text-xl font-black text-chad-green' : 'text-xl font-black text-chad-red'}>{formatPercent(pnl)}</p>
        </div>
        <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
          <div className="panel-soft rounded-2xl p-3">
            <p className="text-white/50">Size</p>
            <p className="font-black text-white">{size.toLocaleString()} {token.symbol}</p>
          </div>
          <div className="panel-soft rounded-2xl p-3">
            <p className="text-white/50">Value</p>
            <p className="font-black text-white">{formatCurrency(value, 0)}</p>
          </div>
          <div className="panel-soft rounded-2xl p-3">
            <p className="text-white/50">Entry</p>
            <p className="font-black text-white">{formatCurrency(entry, token.price < 0.01 ? 6 : 2)}</p>
          </div>
          <div className="panel-soft rounded-2xl p-3">
            <p className="text-white/50">Mark</p>
            <p className="font-black text-white">{formatCurrency(token.price, token.price < 0.01 ? 6 : 2)}</p>
          </div>
        </div>
      </div>

      <div className="mt-4 rounded-3xl border border-white/10 bg-black/35 p-4">
        <div className="mb-3 flex items-center justify-between">
          <p className="font-black text-white">Portfolio</p>
          <p className="text-xs font-black uppercase tracking-[0.16em] text-white/50">paper</p>
        </div>
        <div className="space-y-2">
          {demoPortfolio.map((position) => (
            <div className="panel-soft flex items-center justify-between rounded-2xl p-3 text-sm" key={position.symbol}>
              <div>
                <p className="font-black text-white">${position.symbol}</p>
                <p className="text-xs text-white/40">{formatCurrency(position.valueUsd, 0)}</p>
              </div>
              <p className={cn('font-black', position.pnlPercent >= 0 ? 'text-chad-green' : 'text-chad-red')}>{formatPercent(position.pnlPercent)}</p>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}
