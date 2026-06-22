'use client';

import { usePrivy } from '@privy-io/react-auth';
import { LogOut, Wallet } from 'lucide-react';
import { cn, shortenWallet } from '@/lib/utils';

export default function PrivyAuthButton({ compact = false }: { compact?: boolean }) {
  const { ready, authenticated, login, logout, user } = usePrivy();

  if (!ready) {
    return (
      <button className="rounded-full border border-chad-green/15 px-4 py-2 text-sm font-black text-white/50" disabled>
        Preparing Privy…
      </button>
    );
  }

  if (!authenticated) {
    return (
      <button
        className={cn(
          'inline-flex items-center gap-2 rounded-full bg-chad-green px-4 py-2 text-sm font-black text-black shadow-glow transition hover:scale-[1.02]',
          compact && 'px-3 py-2 text-xs'
        )}
        onClick={login}
        type="button"
      >
        <Wallet className="h-4 w-4" />
        Sign in
      </button>
    );
  }

  const identity = user?.wallet?.address || user?.email?.address || 'Privy user';

  return (
    <button
      className="inline-flex items-center gap-2 rounded-full border border-chad-green/20 bg-white/5 px-4 py-2 text-sm font-black text-white transition hover:border-chad-green/45"
      onClick={logout}
      title="Logout"
      type="button"
    >
      <span className="text-chad-green">{shortenWallet(identity, 5, 4)}</span>
      <LogOut className="h-4 w-4 text-white/50" />
    </button>
  );
}
