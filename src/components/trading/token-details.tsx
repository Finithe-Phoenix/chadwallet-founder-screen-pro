'use client';

import { useEffect, useState } from 'react';
import { Activity, CircleDollarSign, Droplets, Flame, ShieldAlert, UsersRound, WalletCards } from 'lucide-react';
import { HoldersList } from '@/components/trading/holders-list';
import { LiveTrades } from '@/components/trading/live-trades';
import { PriceChart } from '@/components/trading/price-chart';
import { generateHolders, generateLiveTrades } from '@/lib/mock-data';
import { cn, formatCompact, formatCurrency, formatPercent, shortenWallet } from '@/lib/utils';
import type { Holder, LiveTrade, Token } from '@/types/token';

export function TokenDetails({ token }: { token: Token }) {
  const [overview, setOverview] = useState<Token>(token);
  const [holders, setHolders] = useState<Holder[]>(() => generateHolders(token));
  const [trades, setTrades] = useState<LiveTrade[]>(() => generateLiveTrades(token));

  useEffect(() => {
    let alive = true;
    setOverview(token);
    setHolders(generateHolders(token));
    setTrades(generateLiveTrades(token));

    Promise.allSettled([
      fetch(`/api/tokens/${encodeURIComponent(token.address)}/overview`).then((res) => res.json()),
      fetch(`/api/tokens/${encodeURIComponent(token.address)}/trades`).then((res) => res.json())
    ]).then(([overviewResult, tradesResult]) => {
      if (!alive) return;
      if (overviewResult.status === 'fulfilled' && overviewResult.value?.data) {
        setOverview(overviewResult.value.data as Token);
        setHolders(generateHolders(overviewResult.value.data as Token));
      }
      if (tradesResult.status === 'fulfilled' && tradesResult.value?.data) {
        setTrades(tradesResult.value.data as LiveTrade[]);
      }
    });

    return () => {
      alive = false;
    };
  }, [token]);

  const stats = [
    { label: 'Market cap', value: formatCompact(overview.marketCap), icon: CircleDollarSign },
    { label: 'Liquidity', value: formatCompact(overview.liquidity), icon: Droplets },
    { label: 'Holders', value: formatCompact(overview.holders), icon: UsersRound },
    { label: '24h volume', value: formatCompact(overview.volume24h), icon: Activity }
  ];

  const riskTone = overview.risk === 'low' ? 'text-chad-green bg-chad-green/10 border-chad-green/20' : overview.risk === 'medium' ? 'text-chad-gold bg-chad-gold/10 border-chad-gold/20' : 'text-chad-red bg-chad-red/10 border-chad-red/20';

  return (
    <section className="glass rounded-[2rem] p-4">
      <div className="mb-4 flex flex-col gap-4 rounded-[1.75rem] border border-white/10 bg-gradient-to-r from-white/[0.03] to-chad-green/[0.04] p-5 md:flex-row md:items-start md:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <div className="grid h-14 w-14 place-items-center rounded-3xl bg-white/10 text-3xl">{overview.icon}</div>
            <div>
              <p className="text-xs font-black uppercase tracking-[0.22em] text-chad-green">Middle panel</p>
              <h2 className="text-3xl font-black text-white">${overview.symbol}</h2>
            </div>
          </div>
          <p className="mt-3 max-w-2xl leading-7 text-white/55">{overview.narrative}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {overview.tags.map((tag) => (
              <span className="rounded-full border border-chad-green/15 bg-chad-green/10 px-3 py-1 text-xs font-bold text-chad-green" key={tag}>{tag}</span>
            ))}
            <span className={cn('inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-black uppercase tracking-[0.12em]', riskTone)}>
              <ShieldAlert className="h-3.5 w-3.5" /> {overview.risk ?? 'medium'} risk
            </span>
          </div>
        </div>
        <div className="highlight-ring rounded-3xl border border-chad-green/15 bg-black/45 p-4 text-right">
          <p className="text-sm text-white/45">Price</p>
          <p className="text-3xl font-black text-white">{formatCurrency(overview.price, overview.price < 0.01 ? 6 : 2)}</p>
          <p className={overview.change24h >= 0 ? 'font-black text-chad-green' : 'font-black text-chad-red'}>{formatPercent(overview.change24h)}</p>
          <p className="mt-2 text-xs text-white/35">{shortenWallet(overview.address, 5, 5)}</p>
        </div>
      </div>

      <div className="mb-4 grid gap-3 md:grid-cols-4">
        {stats.map(({ label, value, icon: Icon }) => (
          <div className="panel-soft rounded-3xl p-4" key={label}>
            <Icon className="mb-3 h-5 w-5 text-chad-green" />
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-white/35">{label}</p>
            <p className="mt-1 text-xl font-black text-white">{value}</p>
          </div>
        ))}
      </div>

      <div className="mb-4 grid gap-3 md:grid-cols-4">
        <div className="rounded-3xl border border-chad-green/10 bg-chad-green/[0.055] p-4">
          <Flame className="mb-3 h-5 w-5 text-chad-green" />
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-white/35">Social mentions</p>
          <p className="mt-1 text-xl font-black text-white">{formatCompact(overview.socialMentions ?? 0)}</p>
        </div>
        <div className="panel-soft rounded-3xl p-4">
          <Droplets className="mb-3 h-5 w-5 text-chad-green" />
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-white/35">Liquidity score</p>
          <p className="mt-1 text-xl font-black text-white">{overview.liquidityScore ?? overview.score}/100</p>
        </div>
        <div className="panel-soft rounded-3xl p-4">
          <WalletCards className="mb-3 h-5 w-5 text-chad-green" />
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-white/35">Top holder</p>
          <p className="mt-1 text-xl font-black text-white">{(overview.holderConcentration ?? 0).toFixed(1)}%</p>
        </div>
        <div className="panel-soft rounded-3xl p-4">
          <Activity className="mb-3 h-5 w-5 text-chad-green" />
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-white/35">Catalyst</p>
          <p className="mt-1 text-sm font-black leading-5 text-white">{overview.catalyst ?? overview.launchAge ?? 'Momentum watch'}</p>
        </div>
      </div>

      <PriceChart token={overview} />

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <HoldersList holders={holders} />
        <LiveTrades initialTrades={trades} token={overview} />
      </div>
    </section>
  );
}
