'use client';

import dynamic from 'next/dynamic';
import { isPrivyConfigured } from '@/lib/env';
import { cn } from '@/lib/utils';

const PrivyAuthButton = dynamic(() => import('@/components/auth/privy-auth-button'), {
  ssr: false,
  loading: () => <DemoAuthButton compact />
});

export function AuthButton({ compact = false }: { compact?: boolean }) {
  if (!isPrivyConfigured) {
    return <DemoAuthButton compact={compact} />;
  }

  return <PrivyAuthButton compact={compact} />;
}

function DemoAuthButton({ compact = false }: { compact?: boolean }) {
  return (
    <button
      className={cn(
        'group inline-flex items-center gap-2 rounded-full border border-chad-green/25 bg-chad-green px-4 py-2 text-sm font-black text-black shadow-glow transition hover:scale-[1.02]',
        compact && 'px-3 py-2 text-xs'
      )}
      title="Demo mode. Set NEXT_PUBLIC_PRIVY_APP_ID for real Privy login."
      type="button"
    >
      <span className="h-2 w-2 rounded-full bg-black/70 shadow-[0_0_0_4px_rgba(0,0,0,0.08)]" />
      Demo login
    </button>
  );
}
