'use client';

import dynamic from 'next/dynamic';
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { useToast } from '@/components/ui/toaster';
import { isPrivyConfigured } from '@/lib/env';

const PrivyUserBridge = dynamic(() => import('@/components/providers/privy-user-bridge'), { ssr: false });

type WatchlistToken = { address: string; symbol: string };

type WatchlistContextValue = {
  /** Whether a token address is currently in the watchlist. */
  isSaved: (address: string) => boolean;
  /** Toggle a token in/out of the watchlist (optimistic, persists when signed in). */
  toggle: (token: WatchlistToken) => void;
  /** All saved addresses. */
  saved: string[];
  /** True when a Privy user is signed in (watchlist persists to Supabase). */
  authed: boolean;
};

const WatchlistContext = createContext<WatchlistContextValue | null>(null);

export function WatchlistProvider({ children }: { children: React.ReactNode }) {
  const { toast } = useToast();
  const [userId, setUserId] = useState<string | null>(null);
  const [saved, setSaved] = useState<string[]>([]);
  // Avoid nagging the user with the "sign in" hint more than once per session.
  const hintedRef = useRef(false);

  const handleUserId = useCallback((id: string | null) => {
    setUserId((current) => (current === id ? current : id));
    // Clear the previous user's stars on sign-out (handled here, not in an
    // effect, to avoid a synchronous setState during render).
    if (!id) setSaved([]);
  }, []);

  // Load the persisted watchlist whenever a user signs in.
  useEffect(() => {
    if (!userId) return;
    let alive = true;
    fetch(`/api/watchlist?userId=${encodeURIComponent(userId)}`)
      .then((res) => res.json())
      .then((body: { data?: string[] }) => {
        if (alive && Array.isArray(body.data)) setSaved(body.data);
      })
      .catch(() => {
        /* keep whatever is in session */
      });
    return () => {
      alive = false;
    };
  }, [userId]);

  const isSaved = useCallback((address: string) => saved.includes(address), [saved]);

  const toggle = useCallback(
    (token: WatchlistToken) => {
      const currentlySaved = saved.includes(token.address);
      // Optimistic update.
      setSaved((current) =>
        currentlySaved ? current.filter((address) => address !== token.address) : [...current, token.address]
      );

      if (!userId) {
        if (!hintedRef.current) {
          hintedRef.current = true;
          toast({ variant: 'info', title: 'Sign in to save your watchlist', description: 'Stars are kept for this session until you log in.' });
        }
        return;
      }

      const method = currentlySaved ? 'DELETE' : 'POST';
      fetch('/api/watchlist', {
        method,
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ userId, tokenAddress: token.address, symbol: token.symbol })
      }).catch(() => {
        // Revert on network failure.
        setSaved((current) =>
          currentlySaved ? [...current, token.address] : current.filter((address) => address !== token.address)
        );
        toast({ variant: 'error', title: 'Could not update watchlist', description: 'Please try again.' });
      });
    },
    [saved, userId, toast]
  );

  const value = useMemo<WatchlistContextValue>(
    () => ({ isSaved, toggle, saved, authed: Boolean(userId) }),
    [isSaved, toggle, saved, userId]
  );

  return (
    <WatchlistContext.Provider value={value}>
      {isPrivyConfigured ? <PrivyUserBridge onUserId={handleUserId} /> : null}
      {children}
    </WatchlistContext.Provider>
  );
}

export function useWatchlist(): WatchlistContextValue {
  const context = useContext(WatchlistContext);
  // Safe no-op fallback if the provider is ever absent.
  return context ?? { isSaved: () => false, toggle: () => {}, saved: [], authed: false };
}
