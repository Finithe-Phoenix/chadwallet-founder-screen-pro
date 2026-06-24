'use client';

import { useEffect } from 'react';
import { usePrivy } from '@privy-io/react-auth';

/**
 * Reports the current Privy user id up to a parent. Rendered only when Privy is
 * configured (so `usePrivy` is always inside a provider). Kept tiny and headless
 * so consumers can read auth identity without each touching Privy directly.
 */
export default function PrivyUserBridge({ onUserId }: { onUserId: (id: string | null) => void }) {
  const { ready, authenticated, user } = usePrivy();

  useEffect(() => {
    if (!ready) return;
    onUserId(authenticated ? user?.id ?? null : null);
  }, [ready, authenticated, user?.id, onUserId]);

  return null;
}
