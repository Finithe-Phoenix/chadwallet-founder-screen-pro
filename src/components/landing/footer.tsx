import Link from 'next/link';
import { ChadLogo } from '@/components/brand/chad-logo';
import { StoreBadges } from '@/components/ui/store-badges';

export function Footer() {
  return (
    <footer className="border-t border-chad-green/10 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div>
          <ChadLogo />
          <p className="mt-4 max-w-xl text-sm leading-6 text-white/45">
            Founder-screen demo built with Next.js, Tailwind, Privy, Solana RPC, Birdeye adapters, and deploy-ready infrastructure.
          </p>
        </div>
        <div className="space-y-5 md:text-right">
          <StoreBadges className="md:justify-end" />
          <div className="flex gap-5 text-sm font-bold text-white/45 md:justify-end">
            <Link className="hover:text-chad-green" href="/trade">Trading</Link>
            <Link className="hover:text-chad-green" href="/#features">Features</Link>
            <Link className="hover:text-chad-green" href="/#data-stack">Data stack</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
