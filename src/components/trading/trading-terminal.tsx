'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Bot, CandlestickChart, ListOrdered, ShieldCheck, Waves, Wallet } from 'lucide-react';
import { MarketStatus } from '@/components/trading/market-status';
import { TokenList } from '@/components/trading/token-list';
import { TokenDetails } from '@/components/trading/token-details';
import { OrderTicket } from '@/components/trading/order-ticket';
import { UserPosition } from '@/components/trading/user-position';
import { demoTokens, getTokenByAddress } from '@/lib/mock-data';
import { cn } from '@/lib/utils';
import type { Token } from '@/types/token';

type MobileTab = 'list' | 'detail' | 'trade';

const mobileTabs: { id: MobileTab; label: string; icon: typeof ListOrdered }[] = [
  { id: 'list', label: 'Markets', icon: ListOrdered },
  { id: 'detail', label: 'Chart', icon: CandlestickChart },
  { id: 'trade', label: 'Trade', icon: Wallet }
];

export function TradingTerminal() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const selectedAddress = searchParams.get('token');
  const [tokens, setTokens] = useState<Token[]>(demoTokens);
  const [loading, setLoading] = useState(true);
  const [mobileTab, setMobileTab] = useState<MobileTab>('list');
  const selectedToken = useMemo(
    () => tokens.find((token) => token.address === selectedAddress) ?? getTokenByAddress(selectedAddress),
    [selectedAddress, tokens]
  );

  useEffect(() => {
    let alive = true;
    fetch('/api/tokens/trending')
      .then((response) => response.json())
      .then((body: { data?: Token[] }) => {
        if (alive && body.data?.length) setTokens(body.data);
      })
      .catch(() => {
        if (alive) setTokens(demoTokens);
      })
      .finally(() => {
        if (alive) setLoading(false);
      });
    return () => {
      alive = false;
    };
  }, []);

  function onSelect(token: Token) {
    router.push(`/trade?token=${token.address}`);
    // On mobile, jump straight to the chart for the token just tapped.
    setMobileTab('detail');
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-3">
        {[
          { icon: Waves, label: 'Solana-first signal board' },
          { icon: ShieldCheck, label: 'No real transaction signing' },
          { icon: Bot, label: 'AI context CTA included' }
        ].map(({ icon: Icon, label }) => (
          <div className="panel-soft inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-black uppercase tracking-[0.16em] text-white/55" key={label}>
            <Icon className="h-4 w-4 text-chad-green" />
            {label}
          </div>
        ))}
      </div>
      <MarketStatus />

      {/* Mobile segmented control — hidden once the 3-column grid kicks in (xl). */}
      <div className="glass sticky top-[4.75rem] z-30 grid grid-cols-3 gap-1 rounded-2xl p-1 xl:hidden">
        {mobileTabs.map(({ id, label, icon: Icon }) => (
          <button
            aria-pressed={mobileTab === id}
            className={cn(
              'flex items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-sm font-black uppercase tracking-[0.12em] transition',
              mobileTab === id ? 'bg-chad-green text-black shadow-glow' : 'text-white/55 hover:text-white'
            )}
            key={id}
            onClick={() => setMobileTab(id)}
            type="button"
          >
            <Icon className="h-4 w-4" />
            {label}
          </button>
        ))}
      </div>

      <div className="grid gap-4 xl:min-h-[760px] xl:grid-cols-[350px_minmax(0,1fr)_390px]">
        <div className={cn(mobileTab === 'list' ? 'block' : 'hidden', 'xl:block')}>
          <TokenList loading={loading} onSelect={onSelect} selectedAddress={selectedToken.address} tokens={tokens} />
        </div>
        <div className={cn(mobileTab === 'detail' ? 'block' : 'hidden', 'min-w-0 xl:block')}>
          <TokenDetails key={selectedToken.address} token={selectedToken} />
        </div>
        <div className={cn('space-y-4', mobileTab === 'trade' ? 'block' : 'hidden', 'xl:block')}>
          <OrderTicket token={selectedToken} />
          <UserPosition token={selectedToken} />
        </div>
      </div>
    </div>
  );
}
