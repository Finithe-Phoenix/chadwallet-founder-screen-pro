import Image from 'next/image';
import { APP_STORE_URL, PLAY_STORE_URL } from '@/lib/mock-data';
import { cn } from '@/lib/utils';

export function StoreBadges({ className }: { className?: string }) {
  return (
    <div className={cn('flex flex-wrap items-center gap-3', className)}>
      <a
        aria-label="Download ChadWallet on the App Store"
        className="transition hover:scale-[1.02]"
        href={APP_STORE_URL}
        rel="noreferrer"
        target="_blank"
      >
        <Image src="/apple-badge.svg" alt="Download on the App Store" width={154} height={46} />
      </a>
      <a
        aria-label="Get ChadWallet on Google Play"
        className="transition hover:scale-[1.02]"
        href={PLAY_STORE_URL}
        rel="noreferrer"
        target="_blank"
      >
        <Image src="/google-play-badge.svg" alt="Get it on Google Play" width={154} height={46} />
      </a>
    </div>
  );
}
