'use client';

import { useMemo, useState } from 'react';
import { ArrowDownUp, CheckCircle2, ShieldAlert, Sparkles, Zap } from 'lucide-react';
import { formatCurrency, cn } from '@/lib/utils';
import type { Token } from '@/types/token';

export function OrderTicket({ token }: { token: Token }) {
  const [side, setSide] = useState<'buy' | 'sell'>('buy');
  const [amount, setAmount] = useState('250');
  const [slippage, setSlippage] = useState('1.5');
  const amountNumber = Number(amount || 0);
  const estimatedTokens = useMemo(() => (token.price ? amountNumber / token.price : 0), [amountNumber, token.price]);
  const estimatedFee = Math.max(0.02, amountNumber * 0.0015);
  const priceImpact = Math.min(8.5, Math.max(0.05, (amountNumber / Math.max(token.liquidity, 1)) * 100));

  // The preview auto-clears whenever any input changes: we snapshot the order
  // signature on preview, and only show the result while it still matches.
  const signature = `${side}|${amount}|${slippage}|${token.address}`;
  const [previewSignature, setPreviewSignature] = useState<string | null>(null);
  const previewed = previewSignature === signature;

  return (
    <aside className="glass rounded-[2rem] p-5" data-tour="order-ticket">
      <div className="mb-4 flex items-start justify-between">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.26em] text-chad-green">Right rail</p>
          <h2 className="mt-1 text-2xl font-black text-white">Buy & sell</h2>
        </div>
        <div className="rounded-2xl bg-chad-green/10 p-2 text-chad-green">
          <ArrowDownUp className="h-5 w-5" />
        </div>
      </div>

      <div className="mb-4 grid grid-cols-2 gap-2 rounded-2xl bg-black/50 p-1">
        {(['buy', 'sell'] as const).map((value) => (
          <button
            className={cn(
              'rounded-xl px-4 py-3 text-sm font-black uppercase transition',
              side === value ? (value === 'buy' ? 'bg-chad-green text-black' : 'bg-chad-red text-white') : 'text-white/45 hover:text-white'
            )}
            key={value}
            onClick={() => setSide(value)}
            type="button"
          >
            {value}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        <label className="block rounded-3xl border border-white/10 bg-black/35 p-4">
          <span className="text-xs font-black uppercase tracking-[0.18em] text-white/50">Pay with USDC</span>
          <div className="mt-2 flex items-center justify-between gap-3">
            <input
              className="w-full bg-transparent text-3xl font-black text-white outline-none"
              inputMode="decimal"
              onChange={(event) => setAmount(event.target.value)}
              value={amount}
            />
            <span className="font-black text-chad-green">USDC</span>
          </div>
        </label>

        <div className="highlight-ring rounded-3xl border border-white/10 bg-black/35 p-4">
          <p className="text-xs font-black uppercase tracking-[0.18em] text-white/50">Receive estimate</p>
          <p className="mt-2 text-3xl font-black text-white">
            {estimatedTokens.toLocaleString('en-US', { maximumFractionDigits: token.price < 0.01 ? 0 : 4 })} {token.symbol}
          </p>
          <p className="mt-1 text-sm text-white/45">Price {formatCurrency(token.price, token.price < 0.01 ? 6 : 2)}</p>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {[100, 250, 1000].map((preset) => (
            <button
              className="rounded-2xl border border-white/10 bg-white/[0.03] px-3 py-2 text-sm font-black text-white/65 transition hover:border-chad-green/40 hover:text-chad-green"
              key={preset}
              onClick={() => setAmount(String(preset))}
              type="button"
            >
              ${preset}
            </button>
          ))}
        </div>

        <label className="block rounded-3xl border border-white/10 bg-black/35 p-4">
          <span className="text-xs font-black uppercase tracking-[0.18em] text-white/50">Max slippage</span>
          <div className="mt-2 flex items-center justify-between gap-3">
            <input
              className="w-full bg-transparent text-2xl font-black text-white outline-none"
              inputMode="decimal"
              onChange={(event) => setSlippage(event.target.value)}
              value={slippage}
            />
            <span className="font-black text-chad-green">%</span>
          </div>
        </label>

        <div className="panel-soft rounded-3xl p-4">
          <div className="flex items-center justify-between text-sm">
            <span className="text-white/45">Price impact</span>
            <span className="font-black text-white">{priceImpact.toFixed(2)}%</span>
          </div>
          <div className="mt-2 flex items-center justify-between text-sm">
            <span className="text-white/45">Priority fee</span>
            <span className="font-black text-white">Auto</span>
          </div>
          <div className="mt-2 flex items-center justify-between text-sm">
            <span className="text-white/45">Est. network fee</span>
            <span className="font-black text-white">{formatCurrency(estimatedFee, 4)}</span>
          </div>
        </div>

        <button
          className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-chad-green px-5 py-4 font-black text-black shadow-glow transition hover:scale-[1.01]"
          onClick={() => setPreviewSignature(signature)}
          type="button"
        >
          <Zap className="h-5 w-5" />
          Preview {side}
        </button>

        {previewed ? (
          <div className="animate-fadeUp rounded-3xl border border-chad-green/25 bg-chad-green/[0.07] p-4">
            <p className="flex items-center gap-2 text-sm font-black uppercase tracking-[0.14em] text-chad-green">
              <CheckCircle2 className="h-4 w-4" />
              Order preview ready
            </p>
            <p className="mt-2 leading-6 text-white/70">
              {side === 'buy' ? 'Buy' : 'Sell'} <span className="font-black text-white">{formatCurrency(amountNumber, 2)}</span> of{' '}
              <span className="font-black text-white">${token.symbol}</span> ≈{' '}
              <span className="font-black text-white">
                {estimatedTokens.toLocaleString('en-US', { maximumFractionDigits: token.price < 0.01 ? 0 : 4 })} {token.symbol}
              </span>
            </p>
            <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs">
              <div className="panel-soft rounded-2xl p-2">
                <p className="text-white/40">Impact</p>
                <p className="font-black text-white">{priceImpact.toFixed(2)}%</p>
              </div>
              <div className="panel-soft rounded-2xl p-2">
                <p className="text-white/40">Slippage</p>
                <p className="font-black text-white">{slippage || '0'}%</p>
              </div>
              <div className="panel-soft rounded-2xl p-2">
                <p className="text-white/40">Fee</p>
                <p className="font-black text-white">{formatCurrency(estimatedFee, 4)}</p>
              </div>
            </div>
          </div>
        ) : null}

        <button className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-chad-green/20 bg-chad-green/10 px-5 py-3 font-black text-chad-green transition hover:bg-chad-green hover:text-black" type="button">
          <Sparkles className="h-5 w-5" />
          Ask AI for trade context
        </button>

        <p className="flex gap-2 rounded-2xl border border-chad-gold/20 bg-chad-gold/10 p-3 text-xs leading-5 text-chad-gold/90">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
          Demo only. This UI intentionally does not sign or submit real transactions.
        </p>
      </div>
    </aside>
  );
}
