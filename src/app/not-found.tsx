import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-chad-black px-6 text-center text-white">
      <div className="max-w-md rounded-[2rem] border border-chad-green/20 bg-chad-panel/70 p-8 shadow-glow">
        <p className="text-sm font-black uppercase tracking-[0.3em] text-chad-green">404</p>
        <h1 className="mt-3 text-4xl font-black">Token escaped.</h1>
        <p className="mt-3 text-white/60">The page you opened is not part of this ChadWallet demo.</p>
        <Link className="mt-6 inline-flex rounded-full bg-chad-green px-5 py-3 font-black text-black" href="/">
          Back home
        </Link>
      </div>
    </main>
  );
}
