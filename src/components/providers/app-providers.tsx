'use client';

import { PrivyProvider } from '@privy-io/react-auth';
import { ToasterProvider } from '@/components/ui/toaster';
import { WatchlistProvider } from '@/components/providers/watchlist-provider';
import { publicEnv } from '@/lib/env';

export function AppProviders({ children }: { children: React.ReactNode }) {
  if (!publicEnv.privyAppId) {
    return (
      <ToasterProvider>
        <WatchlistProvider>{children}</WatchlistProvider>
      </ToasterProvider>
    );
  }

  return (
    <PrivyProvider
      appId={publicEnv.privyAppId}
      clientId={publicEnv.privyClientId || undefined}
      config={{
        // Apple is wired and ready — re-add 'apple' here once Apple Developer
        // OAuth credentials are configured in the Privy dashboard.
        loginMethods: ['google', 'email'],
        appearance: {
          theme: 'dark',
          accentColor: '#00e676',
          logo: '/chadwallet-mark.png'
        },
        embeddedWallets: {
          solana: {
            createOnLogin: 'users-without-wallets'
          }
        }
      }}
    >
      <ToasterProvider>
        <WatchlistProvider>{children}</WatchlistProvider>
      </ToasterProvider>
    </PrivyProvider>
  );
}
