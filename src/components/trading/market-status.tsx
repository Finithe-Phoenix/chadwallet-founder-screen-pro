'use client';

import { useEffect, useState } from 'react';
import { Activity, Gauge, Radio, Server } from 'lucide-react';

type Status = {
  mode: string;
  slot: number;
  latencyMs: number;
  reason?: string;
};

export function MarketStatus() {
  const [status, setStatus] = useState<Status | null>(null);

  useEffect(() => {
    let alive = true;
    fetch('/api/solana/status')
      .then((res) => res.json())
      .then((body: Status) => {
        if (alive) setStatus(body);
      })
      .catch(() => {
        if (alive) setStatus({ mode: 'demo', slot: 333333333, latencyMs: 0, reason: 'local fallback' });
      });
    return () => {
      alive = false;
    };
  }, []);

  return (
    <div className="grid gap-3 md:grid-cols-4" data-tour="market-status">
      <div className="panel-soft rounded-3xl p-4">
        <Radio className="mb-3 h-5 w-5 text-chad-green" />
        <p className="text-xs font-black uppercase tracking-[0.16em] text-white/50">Data mode</p>
        <p className="mt-1 text-xl font-black text-white">{status?.mode ?? 'syncing'}</p>
      </div>
      <div className="panel-soft rounded-3xl p-4">
        <Server className="mb-3 h-5 w-5 text-chad-green" />
        <p className="text-xs font-black uppercase tracking-[0.16em] text-white/50">Solana slot</p>
        <p className="mt-1 text-xl font-black text-white">{status?.slot?.toLocaleString() ?? '—'}</p>
      </div>
      <div className="panel-soft rounded-3xl p-4">
        <Gauge className="mb-3 h-5 w-5 text-chad-green" />
        <p className="text-xs font-black uppercase tracking-[0.16em] text-white/50">RPC latency</p>
        <p className="mt-1 text-xl font-black text-white">{status ? `${status.latencyMs}ms` : '—'}</p>
      </div>
      <div className="rounded-3xl border border-chad-green/10 bg-chad-green/[0.055] p-4 shadow-[0_18px_40px_rgba(0,0,0,0.18)]">
        <Activity className="mb-3 h-5 w-5 text-chad-green" />
        <p className="text-xs font-black uppercase tracking-[0.16em] text-white/50">Safety mode</p>
        <p className="mt-1 text-xl font-black text-white">Paper only</p>
      </div>
    </div>
  );
}
