import Link from 'next/link';
import { Activity, Github, Rocket, Sparkles } from 'lucide-react';
import { AuthButton } from '@/components/auth/auth-button';
import { MobileNav } from '@/components/landing/mobile-nav';
import { ChadLogo } from '@/components/brand/chad-logo';
import { cn } from '@/lib/utils';

export function Header({ compact = false }: { compact?: boolean }) {
  return (
    <header className={cn('sticky top-0 z-50 border-b border-chad-green/10 bg-chad-black/70 backdrop-blur-2xl', compact ? 'py-3' : 'py-4')}>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4">
          <Link className="group" href="/" aria-label="ChadWallet home">
            <ChadLogo compact={compact} />
          </Link>
          {!compact ? (
            <div className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 text-[10px] font-black uppercase tracking-[0.22em] text-white/40 xl:inline-flex">
              <Sparkles className="h-3.5 w-3.5 text-chad-green" />
              Product-grade take-home
            </div>
          ) : null}
        </div>

        <nav className="hidden items-center gap-6 text-sm font-bold text-white/60 md:flex">
          <Link className="transition hover:text-chad-green" href="/#app">App</Link>
          <Link className="transition hover:text-chad-green" href="/#features">Product</Link>
          <Link className="transition hover:text-chad-green" href="/#alpha-loop">Alpha loop</Link>
          <Link className="transition hover:text-chad-green" href="/#data-stack">Data stack</Link>
          <Link className="transition hover:text-chad-green" href="/trade">Trading</Link>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden items-center gap-2 rounded-full border border-chad-green/20 bg-chad-green/10 px-3 py-2 text-xs font-black uppercase tracking-[0.18em] text-chad-green lg:inline-flex">
            <Activity className="h-3.5 w-3.5 animate-pulse" />
            Live-ready MVP
          </div>
          <Link
            className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm font-black text-white/75 transition hover:border-chad-green/40 hover:text-chad-green sm:inline-flex"
            href="/trade"
          >
            <Rocket className="h-4 w-4" />
            Terminal
          </Link>
          <Link
            className="hidden rounded-full border border-white/10 bg-white/[0.03] p-2 text-white/55 transition hover:border-chad-green/40 hover:text-chad-green xl:inline-flex"
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
            aria-label="Repository placeholder"
          >
            <Github className="h-4 w-4" />
          </Link>
          <AuthButton compact={compact} />
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
