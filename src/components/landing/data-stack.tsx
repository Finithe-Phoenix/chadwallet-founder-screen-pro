'use client';

import { useEffect, useState } from 'react';
import { Cloud, Database, RadioTower, Shield, WalletCards } from 'lucide-react';
import { WaitlistForm } from '@/components/landing/waitlist-form';

const stack = [
  ['Privy', 'Google/Apple login + Solana embedded wallet path', WalletCards],
  ['Birdeye', 'Trending tokens, overview, history, swaps', RadioTower],
  ['Alchemy RPC', 'Low-latency Solana slot and transaction reads', Shield],
  ['Supabase', 'Waitlist, watchlists, paper trades, profiles', Database],
  ['Vercel / Cloudflare', 'Preview deployments and edge-ready delivery', Cloud]
] as const;

type Status = {
  mode: string;
  slot: number;
  latencyMs: number;
};

export function DataStack() {
  const [status, setStatus] = useState<Status | null>(null);

  useEffect(() => {
    let alive = true;
    fetch('/api/solana/status')
      .then((res) => res.json())
      .then((data: Status) => {
        if (alive) setStatus(data);
      })
      .catch(() => {
        if (alive) setStatus({ mode: 'demo', slot: 333333333, latencyMs: 0 });
      });
    return () => {
      alive = false;
    };
  }, []);

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8" id="data-stack">
      <div className="grid gap-6 lg:grid-cols-[1fr_0.8fr]">
        <div className="glass rounded-[2.5rem] p-8 lg:p-10">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.32em] text-chad-green">Real-data ready</p>
              <h2 className="mt-3 text-4xl font-black tracking-tight text-white sm:text-6xl">API adapters are already isolated.</h2>
            </div>
            <div className="rounded-3xl border border-chad-green/20 bg-black/50 p-4 text-right">
              <p className="text-xs font-black uppercase tracking-[0.18em] text-white/45">Solana status</p>
              <p className="mt-1 text-2xl font-black text-chad-green">{status ? status.mode : 'checking'}</p>
              <p className="text-xs text-white/45">slot {status?.slot.toLocaleString() ?? '—'} • {status?.latencyMs ?? '—'} ms</p>
            </div>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {stack.map(([name, body, Icon]) => (
              <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5" key={name}>
                <div className="mb-4 inline-grid h-11 w-11 place-items-center rounded-2xl bg-chad-green text-black">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-black text-white">{name}</h3>
                <p className="mt-2 text-sm leading-6 text-white/52">{body}</p>
              </div>
            ))}
          </div>
        </div>
        <WaitlistForm />
      </div>
    </section>
  );
}
