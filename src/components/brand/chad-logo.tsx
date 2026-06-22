import Image from 'next/image';
import { cn } from '@/lib/utils';

export function ChadLogo({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <Image
        src="/chadwallet-mark.png"
        alt="ChadWallet logo"
        width={compact ? 36 : 44}
        height={compact ? 36 : 44}
        className="rounded-2xl border border-chad-green/20 shadow-glow"
        priority
      />
      <div className={cn('leading-none', compact && 'hidden sm:block')}>
        <p className="text-lg font-black tracking-tight text-white">ChadWallet</p>
        <p className="text-[10px] font-black uppercase tracking-[0.26em] text-chad-green/75">Solana Social</p>
      </div>
    </div>
  );
}
