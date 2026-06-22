'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Bot, ShieldCheck, Waves } from 'lucide-react';
import { MarketStatus } from '@/components/trading/market-status';
import { TokenList } from '@/components/trading/token-list';
import { TokenDetails } from '@/components/trading/token-details';
import { OrderTicket } from '@/components/trading/order-ticket';
import { UserPosition } from '@/components/trading/user-position';
import { demoTokens, getTokenByAddress } from '@/lib/mock-data';
import type { Token } from '@/types/token';

export function TradingTerminal() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const selectedAddress = searchParams.get('token');
  const [tokens, setTokens] = useState<Token[]>(demoTokens);
  const [loading, setLoading] = useState(true);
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
      <div className="grid min-h-[760px] gap-4 xl:grid-cols-[350px_minmax(0,1fr)_390px]">
        <TokenList loading={loading} onSelect={onSelect} selectedAddress={selectedToken.address} tokens={tokens} />
        <TokenDetails key={selectedToken.address} token={selectedToken} />
        <div className="space-y-4">
          <OrderTicket token={selectedToken} />
          <UserPosition token={selectedToken} />
        </div>
      </div>
    </div>
  );
}
