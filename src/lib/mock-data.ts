import type { AlphaEvent, Holder, LiveTrade, PortfolioPosition, PricePoint, RiskLevel, Token } from '@/types/token';
import { deterministicNumber } from '@/lib/utils';

export const APP_STORE_URL = 'https://apps.apple.com/us/app/chadwallet/id6757367474';
export const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=xyz.chadwallet.www';

export const SOL_MINT = 'So11111111111111111111111111111111111111112';
export const BONK_MINT = 'DezXAZ8z7PnrnRJjz3TXn75CZ8GH46eX9hM7oY6rX';
export const USDC_MINT = 'EPjFWdd5AufqSSqeM2qkKQbCqMNVbYNPx3U7p42Dt1v';
export const JUP_MINT = 'JUPyiwrYJFskUPiHa7hkeR8VUtAeFoSYbKedZNsDvCN';
export const WIF_MINT = 'EKpQGSJtjMFqKZ9KQanSqYXRcF8fBopzLkpVn4wtpump';

export const demoTokens: Token[] = [
  {
    rank: 1,
    symbol: 'SOL',
    name: 'Solana',
    address: SOL_MINT,
    chain: 'solana',
    icon: '◎',
    price: 149.28,
    change24h: 5.82,
    volume24h: 2680000000,
    marketCap: 69000000000,
    liquidity: 420000000,
    holders: 2240000,
    score: 96,
    socialMentions: 184200,
    liquidityScore: 98,
    holderConcentration: 11.8,
    risk: 'low',
    launchAge: 'L1 rail',
    catalyst: 'ETF chatter + ecosystem flow',
    narrative: 'Base rail for the fastest retail trading loops and the quote network behind the ChadWallet experience.',
    tags: ['L1', 'High TPS', 'Blue chip']
  },
  {
    rank: 2,
    symbol: 'USDC',
    name: 'USD Coin',
    address: USDC_MINT,
    chain: 'solana',
    icon: '💵',
    price: 1,
    change24h: 0.01,
    volume24h: 920000000,
    marketCap: 32000000000,
    liquidity: 250000000,
    holders: 1680000,
    score: 92,
    socialMentions: 31400,
    liquidityScore: 99,
    holderConcentration: 8.6,
    risk: 'low',
    launchAge: 'Stable asset',
    catalyst: 'Quote liquidity',
    narrative: 'Stable quote asset for fast Solana trading sessions and paper-trading position estimates.',
    tags: ['Stablecoin', 'Quote', 'Liquidity']
  },
  {
    rank: 3,
    symbol: 'BONK',
    name: 'Bonk',
    address: BONK_MINT,
    chain: 'solana',
    icon: '🐶',
    price: 0.000023,
    change24h: 12.44,
    volume24h: 171000000,
    marketCap: 1790000000,
    liquidity: 52200000,
    holders: 844000,
    score: 91,
    socialMentions: 128600,
    liquidityScore: 89,
    holderConcentration: 18.2,
    risk: 'medium',
    launchAge: 'OG meme',
    catalyst: 'Community bid + CEX rotation',
    narrative: 'Community meme with deep Solana-native distribution and enough liquidity for a realistic trading demo.',
    tags: ['Meme', 'Community', 'High volume']
  },
  {
    rank: 4,
    symbol: 'JUP',
    name: 'Jupiter',
    address: JUP_MINT,
    chain: 'solana',
    icon: '🪐',
    price: 0.79,
    change24h: 3.11,
    volume24h: 104000000,
    marketCap: 1100000000,
    liquidity: 39000000,
    holders: 287000,
    score: 88,
    socialMentions: 78400,
    liquidityScore: 91,
    holderConcentration: 21.4,
    risk: 'medium',
    launchAge: 'DeFi beta',
    catalyst: 'Aggregator flow',
    narrative: 'Aggregator liquidity backbone and routing layer. Great for proving that the terminal can move beyond memes.',
    tags: ['DEX', 'Aggregator', 'DeFi']
  },
  {
    rank: 5,
    symbol: 'WIF',
    name: 'dogwifhat',
    address: WIF_MINT,
    chain: 'solana',
    icon: '🧢',
    price: 1.88,
    change24h: -2.92,
    volume24h: 92000000,
    marketCap: 1870000000,
    liquidity: 45500000,
    holders: 203000,
    score: 83,
    socialMentions: 99800,
    liquidityScore: 84,
    holderConcentration: 24.9,
    risk: 'high',
    launchAge: 'High beta meme',
    catalyst: 'Retail cooldown',
    narrative: 'High-beta meme exposure with strong retail mindshare and visible risk/reward swings.',
    tags: ['Meme', 'Volatile', 'Top social']
  },
  {
    rank: 6,
    symbol: 'CHAD',
    name: 'Chad Points',
    address: 'Chad111111111111111111111111111111111111111',
    chain: 'solana',
    icon: '💪',
    price: 0.0042,
    change24h: 27.8,
    volume24h: 4100000,
    marketCap: 18000000,
    liquidity: 1900000,
    holders: 11800,
    score: 79,
    socialMentions: 22600,
    liquidityScore: 56,
    holderConcentration: 38.7,
    risk: 'degen',
    launchAge: 'Demo rewards',
    catalyst: 'Referral loop',
    narrative: 'Rewards loop for fast fills, referrals, missions, and social trading mechanics in the demo.',
    tags: ['Rewards', 'Social', 'Demo']
  },
  {
    rank: 7,
    symbol: 'PUMP',
    name: 'Pump.fun',
    address: 'Pump111111111111111111111111111111111111111',
    chain: 'solana',
    icon: '🚀',
    price: 0.0067,
    change24h: 8.19,
    volume24h: 38200000,
    marketCap: 612000000,
    liquidity: 15400000,
    holders: 151000,
    score: 82,
    socialMentions: 63500,
    liquidityScore: 74,
    holderConcentration: 29.6,
    risk: 'high',
    launchAge: 'Launch activity',
    catalyst: 'Meme launch cycle',
    narrative: 'Launch activity proxy for retail meme discovery and rapid alpha-feed validation.',
    tags: ['Launchpad', 'Meme', 'Trending']
  }
];

export const bannerTokens = [
  { symbol: 'ASTEROID', change: 19.57, href: `/trade?token=${SOL_MINT}` },
  { symbol: 'ZERO', change: -25.58, href: `/trade?token=${WIF_MINT}` },
  { symbol: 'Jotchua', change: 44.01, href: `/trade?token=${BONK_MINT}` },
  { symbol: 'KINS', change: 19.23, href: `/trade?token=${JUP_MINT}` },
  { symbol: 'QAI', change: 491.91, href: `/trade?token=${SOL_MINT}` },
  { symbol: 'Kirby', change: 1100, label: '11.94X', href: `/trade?token=${BONK_MINT}` },
  { symbol: 'PUMP', change: 8.19, href: `/trade?token=${USDC_MINT}` },
  { symbol: 'KWM', change: 5300, label: '53.61X', href: `/trade?token=${JUP_MINT}` },
  { symbol: 'MOODENG', change: 0.6, href: `/trade?token=${WIF_MINT}` },
  { symbol: 'MANIFEST', change: -6.61, href: `/trade?token=${BONK_MINT}` },
  { symbol: 'GIGA', change: 34.23, href: `/trade?token=${SOL_MINT}` },
  { symbol: 'RETARDIO', change: 74.4, href: `/trade?token=${WIF_MINT}` }
];

export const alphaEvents: AlphaEvent[] = [
  {
    id: 'evt-whale-bonk',
    type: 'whale',
    token: 'BONK',
    title: 'Whale accumulation detected',
    description: 'Top wallet added a visible position while volume accelerated across Solana meme pairs.',
    impact: 'bullish',
    timestamp: '42s ago'
  },
  {
    id: 'evt-social-wif',
    type: 'social',
    token: 'WIF',
    title: 'Social mentions spiking',
    description: 'Mentions are above baseline but price is lagging, a classic watchlist setup for traders.',
    impact: 'neutral',
    timestamp: '2m ago'
  },
  {
    id: 'evt-risk-chad',
    type: 'risk',
    token: 'CHAD',
    title: 'Holder concentration elevated',
    description: 'Demo risk engine flags top holder concentration before allowing a trade preview.',
    impact: 'caution',
    timestamp: '5m ago'
  },
  {
    id: 'evt-momentum-pump',
    type: 'momentum',
    token: 'PUMP',
    title: 'Launch activity moving',
    description: 'New launches are driving discovery traffic. Great entry point for fomo-style banners.',
    impact: 'bullish',
    timestamp: '8m ago'
  }
];

export const productMetrics = [
  { label: 'Target first action', value: '<15 sec', detail: 'from landing to trade preview' },
  { label: 'Data mode', value: 'Live-ready', detail: 'Birdeye / Alchemy with demo fallback' },
  { label: 'Surface area', value: '2 pages', detail: 'landing + bonus trading terminal' },
  { label: 'Investor-demo polish', value: 'High', detail: 'animations, story, status, README' }
];

export const productLoop = [
  'Spot a moving token in the top or bottom banner.',
  'Open the Solana trading terminal with the selected token preloaded.',
  'Review price action, holders, live trades, risk and narrative.',
  'Preview a paper buy/sell with slippage, fees and position impact.',
  'Return to the feed and keep hunting alpha.'
];

export const demoPortfolio: PortfolioPosition[] = demoTokens.slice(0, 4).map((token, index) => {
  const size = index === 0 ? 2.4 : Math.round(deterministicNumber(token.symbol, 500, 42000));
  const entryPrice = token.price * deterministicNumber(`${token.symbol}-entry`, 0.78, 1.04);
  const valueUsd = size * token.price;
  return {
    symbol: token.symbol,
    size,
    entryPrice,
    markPrice: token.price,
    valueUsd,
    pnlPercent: ((token.price - entryPrice) / entryPrice) * 100
  };
});

export function getTokenByAddress(address?: string | null) {
  return demoTokens.find((token) => token.address === address) ?? demoTokens[0];
}

export function riskLabel(risk?: RiskLevel) {
  if (!risk) return 'medium';
  return risk;
}

export function generatePriceHistory(token: Token, points = 128): PricePoint[] {
  const now = Math.floor(Date.now() / 1000);
  const interval = 10 * 60;
  const volatility = Math.abs(token.change24h) / 100 + 0.06;
  const data: PricePoint[] = [];

  for (let i = points - 1; i >= 0; i -= 1) {
    const t = now - i * interval;
    const wave = Math.sin(i / 5.5) * volatility * 0.2;
    const microWave = Math.cos(i / 2.4) * volatility * 0.08;
    const drift = (token.change24h / 100) * ((points - i) / points);
    const value = Math.max(token.price * (1 + wave + microWave + drift), token.price * 0.18);
    data.push({ time: t, value: Number(value.toFixed(token.price < 0.01 ? 8 : 4)) });
  }

  return data;
}

export function generateHolders(token: Token): Holder[] {
  const names = ['9xQe', 'H3L1', '7Ape', 'Fomo', 'Degen', 'Alpha', 'Chad', 'Sol'];
  return names.map((name, index) => {
    const ceiling = index === 0 ? token.holderConcentration ?? 13 : 4.8;
    const percent = deterministicNumber(`${token.symbol}-${name}`, index === 0 ? 5 : 0.2, ceiling);
    return {
      wallet: `${name}${token.address.slice(0, 4)}${index}...${token.address.slice(-4)}`,
      percent: Number(percent.toFixed(2)),
      valueUsd: Math.round((token.marketCap * percent) / 100)
    };
  });
}

export function generateLiveTrades(token: Token, count = 22): LiveTrade[] {
  return Array.from({ length: count }).map((_, index) => {
    const side = deterministicNumber(`${token.symbol}-${index}`, 0, 1) > 0.42 ? 'buy' : 'sell';
    const amountUsd = deterministicNumber(`${token.address}-${index}`, 120, 48000);
    const priceShift = deterministicNumber(`${index}-${token.symbol}`, -0.018, 0.018);
    return {
      id: `${token.symbol}-${index}-${Date.now()}`,
      side,
      token: token.symbol,
      wallet: `${['chad', 'ape', 'sol', 'alpha', 'pc', 'legend'][index % 6]}${String(index).padStart(2, '0')}.sol`,
      amountUsd: Math.round(amountUsd),
      price: Number((token.price * (1 + priceShift)).toFixed(token.price < 0.01 ? 8 : 4)),
      timestamp: Date.now() - index * 22_000
    };
  });
}
