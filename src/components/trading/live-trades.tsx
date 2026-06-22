'use client';

import { useEffect, useState } from 'react';
import { generateLiveTrades } from '@/lib/mock-data';
import { cn, formatCurrency, shortenWallet } from '@/lib/utils';
import type { LiveTrade, Token } from '@/types/token';

export function LiveTrades({ initialTrades, token }: { initialTrades: LiveTrade[]; token: Token }) {
  const [trades, setTrades] = useState(initialTrades);

  useEffect(() => setTrades(initialTrades), [initialTrades]);

  useEffect(() => {
    const interval = window.setInterval(() => {
      const nextTrade = generateLiveTrades(token, 1)[0];
      setTrades((current) => [{ ...nextTrade, id: `${nextTrade.id}-${Date.now()}` }, ...current].slice(0, 16));
    }, 3500);
    return () => window.clearInterval(interval);
  }, [token]);

  return (
    <div className="rounded-[1.8rem] border border-white/10 bg-black/35 p-4">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.22em] text-chad-green">Live trades</p>
          <h3 className="text-xl font-black text-white">Wallet tape</h3>
        </div>
        <span className="relative flex h-3 w-3">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-chad-green opacity-75" />
          <span className="relative inline-flex h-3 w-3 rounded-full bg-chad-green" />
        </span>
      </div>
      <div className="max-h-[360px] space-y-2 overflow-auto pr-1">
        {trades.map((trade) => (
          <div className="flex items-center justify-between rounded-2xl bg-white/[0.03] p-3" key={trade.id}>
            <div>
              <p className="font-black text-white">{shortenWallet(trade.wallet, 8, 4)}</p>
              <p className="text-xs text-white/40">{Math.max(1, Math.round((Date.now() - trade.timestamp) / 1000))}s ago</p>
            </div>
            <div className="text-right">
              <p className={cn('font-black uppercase', trade.side === 'buy' ? 'text-chad-green' : 'text-chad-red')}>{trade.side}</p>
              <p className="text-sm text-white/60">{formatCurrency(trade.amountUsd, 0)}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
