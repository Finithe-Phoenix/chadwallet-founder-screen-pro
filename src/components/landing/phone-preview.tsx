import Image from 'next/image';

export function PhonePreview() {
  return (
    <div className="animate-floaty overflow-hidden rounded-[2.6rem] border border-chad-green/20 bg-zinc-950 shadow-card ring-1 ring-chad-green/15">
      <Image
        src="/screens/token.png"
        alt="ChadWallet app — fast trading with live Solana token chart"
        width={1242}
        height={2688}
        className="h-auto w-full"
        sizes="(max-width: 1024px) 90vw, 520px"
        priority
      />
    </div>
  );
}
