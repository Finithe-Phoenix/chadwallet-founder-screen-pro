export type Chain = 'solana';

export type RiskLevel = 'low' | 'medium' | 'high' | 'degen';

export type Token = {
  symbol: string;
  name: string;
  address: string;
  chain: Chain;
  icon: string;
  price: number;
  change24h: number;
  volume24h: number;
  marketCap: number;
  liquidity: number;
  holders: number;
  score: number;
  narrative: string;
  tags: string[];
  rank?: number;
  socialMentions?: number;
  liquidityScore?: number;
  holderConcentration?: number;
  risk?: RiskLevel;
  launchAge?: string;
  catalyst?: string;
};

export type PricePoint = {
  time: number;
  value: number;
};

export type LiveTrade = {
  id: string;
  side: 'buy' | 'sell';
  token: string;
  wallet: string;
  amountUsd: number;
  price: number;
  timestamp: number;
};

export type Holder = {
  wallet: string;
  percent: number;
  valueUsd: number;
};

export type AlphaEvent = {
  id: string;
  type: 'whale' | 'social' | 'listing' | 'risk' | 'momentum';
  token: string;
  title: string;
  description: string;
  impact: 'bullish' | 'neutral' | 'caution';
  timestamp: string;
};

export type PortfolioPosition = {
  symbol: string;
  size: number;
  entryPrice: number;
  markPrice: number;
  valueUsd: number;
  pnlPercent: number;
};
