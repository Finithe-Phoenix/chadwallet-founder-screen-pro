'use client';

import { useEffect, useRef } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { usePrivy } from '@privy-io/react-auth';
import { LogOut, Wallet } from 'lucide-react';
import { useToast } from '@/components/ui/toaster';
import { cn, shortenWallet } from '@/lib/utils';

export default function PrivyAuthButton({ compact = false }: { compact?: boolean }) {
  const { ready, authenticated, login, logout, user } = usePrivy();
  const router = useRouter();
  const pathname = usePathname();
  const { toast } = useToast();
  // Tracks the previous auth state so we only react to a fresh login
  // transition (false → true), not to returning users already signed in.
  const wasAuthenticated = useRef<boolean | null>(null);

  useEffect(() => {
    if (!ready) return;
    if (wasAuthenticated.current === null) {
      wasAuthenticated.current = authenticated;
      return;
    }
    if (!wasAuthenticated.current && authenticated) {
      toast({ variant: 'success', title: 'Welcome to ChadWallet', description: 'Opening the trading terminal…' });
      if (pathname !== '/trade') router.push('/trade');
    }
    wasAuthenticated.current = authenticated;
  }, [ready, authenticated, pathname, router, toast]);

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
