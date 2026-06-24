export function cn(...values: Array<string | false | null | undefined>) {
  return values.filter(Boolean).join(' ');
}

// Shared interactive-card hover language, applied across landing + trading
// surfaces so every card grid lifts/glows consistently.
export const cardHover = 'transition duration-200 hover:-translate-y-1 hover:border-chad-green/40 hover:shadow-card';

export function formatCurrency(value: number, maxFractionDigits = 2) {
  if (!Number.isFinite(value)) return '$0.00';
  if (Math.abs(value) < 0.01 && value !== 0) {
    return `$${value.toFixed(6)}`;
  }
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: maxFractionDigits
  }).format(value);
}

export function formatCompact(value: number) {
  if (!Number.isFinite(value)) return '0';
  return new Intl.NumberFormat('en-US', {
    notation: 'compact',
    maximumFractionDigits: 2
  }).format(value);
}

export function formatPercent(value: number) {
  const sign = value > 0 ? '+' : '';
  return `${sign}${value.toFixed(2)}%`;
}

export function shortenWallet(value: string, left = 4, right = 4) {
  if (value.length <= left + right + 3) return value;
  return `${value.slice(0, left)}…${value.slice(-right)}`;
}

export function deterministicNumber(seed: string, min: number, max: number) {
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  const normalized = hash / 0xffffffff;
  return min + normalized * (max - min);
}

export function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
