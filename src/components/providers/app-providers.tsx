'use client';

import { PrivyProvider } from '@privy-io/react-auth';
import { publicEnv } from '@/lib/env';

export function AppProviders({ children }: { children: React.ReactNode }) {
  if (!publicEnv.privyAppId) {
    return <>{children}</>;
  }

  return (
    <PrivyProvider
      appId={publicEnv.privyAppId}
      clientId={publicEnv.privyClientId || undefined}
      config={{
        loginMethods: ['google', 'apple', 'email'],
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
      {children}
    </PrivyProvider>
  );
}
