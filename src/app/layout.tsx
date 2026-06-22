import type { Metadata, Viewport } from 'next';
import './globals.css';
import { AppProviders } from '@/components/providers/app-providers';

const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000';

export const metadata: Metadata = {
  metadataBase: new URL(appUrl),
  title: 'ChadWallet — Solana Social Trading',
  description: 'A premium founding engineer screen for ChadWallet: fomo-style landing page and Solana trading terminal demo.',
  manifest: '/manifest.json',
  openGraph: {
    title: 'ChadWallet — Solana Social Trading',
    description: 'Discover, track, buy, and trade Solana assets through a fast social-first experience.',
    images: ['/og.svg']
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ChadWallet — Solana Social Trading',
    description: 'Fomo-style Solana landing page and trading terminal preview.',
    images: ['/og.svg']
  },
  icons: {
    icon: '/chadwallet-mark.png',
    apple: '/chadwallet-mark.png'
  }
};

export const viewport: Viewport = {
  themeColor: '#030403',
  width: 'device-width',
  initialScale: 1
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="noise font-sans antialiased">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
