import { formatCurrency, shortenWallet } from '@/lib/utils';
import type { Holder } from '@/types/token';

export function HoldersList({ holders }: { holders: Holder[] }) {
  return (
    <div className="rounded-[1.8rem] border border-white/10 bg-black/35 p-4">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.22em] text-chad-green">Holders</p>
          <h3 className="text-xl font-black text-white">Top wallets</h3>
        </div>
        <span className="rounded-full border border-chad-green/20 px-3 py-1 text-xs font-black text-chad-green">demo risk view</span>
      </div>
      <div className="space-y-3">
        {holders.slice(0, 8).map((holder, index) => (
          <div className="flex items-center justify-between rounded-2xl bg-white/[0.03] p-3" key={`${holder.wallet}-${index}`}>
            <div>
              <p className="font-black text-white">{shortenWallet(holder.wallet, 7, 5)}</p>
              <p className="text-xs text-white/40">{holder.percent}% supply</p>
            </div>
            <p className="font-black text-white">{formatCurrency(holder.valueUsd, 0)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
