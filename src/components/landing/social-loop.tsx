const loops = [
  ['01', 'Discover', 'Trending tokens, leaderboards, and social feed surface early movement.'],
  ['02', 'Research', 'Charts, holders, liquidity, live swaps, and token score reduce blind ape risk.'],
  ['03', 'Execute', 'One ticket for buy/sell preview, slippage, position state, and follow-up alerts.']
];

export function SocialLoop() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="overflow-hidden rounded-[2.5rem] border border-chad-green/15 bg-radial-lime shadow-card">
        <div className="grid gap-0 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="border-b border-chad-green/10 p-8 lg:border-b-0 lg:border-r lg:p-10">
            <p className="text-xs font-black uppercase tracking-[0.32em] text-chad-green">Social-first loop</p>
            <h2 className="mt-4 text-4xl font-black tracking-tight text-white sm:text-6xl">From alpha to action in three taps.</h2>
            <p className="mt-5 text-lg leading-8 text-white/58">
              The UX is optimized for users who think in memes, feeds, and wallets — not complex DeFi screens.
            </p>
          </div>
          <div className="grid md:grid-cols-3">
            {loops.map(([step, title, body]) => (
              <div className="border-b border-chad-green/10 p-8 last:border-b-0 md:border-b-0 md:border-r md:last:border-r-0" key={title}>
                <p className="text-6xl font-black text-chad-green/20">{step}</p>
                <h3 className="mt-6 text-2xl font-black text-white">{title}</h3>
                <p className="mt-3 leading-7 text-white/55">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
