'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Menu, Rocket, X } from 'lucide-react';
import { cn } from '@/lib/utils';

const links = [
  { href: '/#app', label: 'App' },
  { href: '/#features', label: 'Product' },
  { href: '/#alpha-loop', label: 'Alpha loop' },
  { href: '/#data-stack', label: 'Data stack' }
];

export function MobileNav() {
  const [open, setOpen] = useState(false);

  // Lock body scroll while the menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        aria-controls="mobile-menu"
        aria-expanded={open}
        aria-label={open ? 'Close menu' : 'Open menu'}
        className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-white/75 transition hover:border-chad-green/40 hover:text-chad-green"
        onClick={() => setOpen((value) => !value)}
        type="button"
      >
        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      {/* Backdrop */}
      <div
        aria-hidden
        className={cn(
          'fixed inset-0 top-[var(--header-h,4.25rem)] z-40 bg-black/60 backdrop-blur-sm transition-opacity duration-300',
          open ? 'opacity-100' : 'pointer-events-none opacity-0'
        )}
        onClick={() => setOpen(false)}
      />

      {/* Sliding panel */}
      <div
        className={cn(
          'absolute left-0 right-0 top-full z-50 origin-top border-b border-chad-green/15 bg-chad-black/95 px-4 pb-6 pt-3 shadow-card backdrop-blur-2xl transition-all duration-300',
          open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-3 opacity-0'
        )}
        id="mobile-menu"
      >
        <nav className="flex flex-col gap-1">
          {links.map((link) => (
            <Link
              className="rounded-2xl px-4 py-3 text-base font-bold text-white/75 transition hover:bg-chad-green/10 hover:text-chad-green"
              href={link.href}
              key={link.href}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            className="mt-2 inline-flex items-center justify-center gap-2 rounded-2xl bg-chad-green px-4 py-3.5 text-base font-black text-black shadow-glow transition hover:scale-[1.01]"
            href="/trade"
            onClick={() => setOpen(false)}
          >
            <Rocket className="h-5 w-5" />
            Open trading terminal
          </Link>
        </nav>
      </div>
    </div>
  );
}
