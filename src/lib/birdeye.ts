import { NextResponse } from 'next/server';
import { serverEnv } from '@/lib/env';
import { demoTokens, generateLiveTrades, generatePriceHistory, getTokenByAddress } from '@/lib/mock-data';
import type { LiveTrade, PricePoint, Token } from '@/types/token';

const BIRDEYE_BASE_URL = 'https://public-api.birdeye.so';

type BirdeyeEnvelope<T> = {
  success?: boolean;
  data?: T;
  message?: string;
};

export function hasBirdeyeKey() {
  return Boolean(serverEnv.birdeyeApiKey);
}

export async function birdeyeFetch<T>(path: string, params?: Record<string, string | number | undefined>) {
  if (!serverEnv.birdeyeApiKey) {
    throw new Error('BIRDEYE_API_KEY is not configured');
  }

  const url = new URL(path, BIRDEYE_BASE_URL);
  Object.entries(params ?? {}).forEach(([key, value]) => {
    if (value !== undefined && value !== '') url.searchParams.set(key, String(value));
  });

  const response = await fetch(url, {
    headers: {
      accept: 'application/json',
      'X-API-KEY': serverEnv.birdeyeApiKey,
      'x-chain': serverEnv.birdeyeChain
    },
    next: { revalidate: 20 }
  });

  if (!response.ok) {
    throw new Error(`Birdeye request failed: ${response.status} ${response.statusText}`);
  }

  const body = (await response.json()) as BirdeyeEnvelope<T>;
  if (body.success === false) {
    throw new Error(body.message ?? 'Birdeye returned success=false');
  }

  return body.data as T;
}

export function normalizeTrendingTokens(payload: unknown): Token[] {
  const items = Array.isArray(payload)
    ? payload
    : Array.isArray((payload as { items?: unknown[] })?.items)
      ? (payload as { items: unknown[] }).items
      : Array.isArray((payload as { tokens?: unknown[] })?.tokens)
        ? (payload as { tokens: unknown[] }).tokens
        : [];

  if (!items.length) return demoTokens;

  return items.slice(0, 20).map((item, index) => {
    const source = item as Record<string, unknown>;
    const fallback = demoTokens[index % demoTokens.length];
    const price = Number(source.price ?? source.priceUsd ?? fallback.price);
    const symbol = String(source.symbol ?? fallback.symbol);
    const address = String(source.address ?? source.mint ?? fallback.address);
    return {
      symbol,
      name: String(source.name ?? fallback.name),
      address,
      chain: 'solana',
      icon: fallback.icon,
      price: Number.isFinite(price) ? price : fallback.price,
      change24h: Number(source.price24hChangePercent ?? source.priceChange24h ?? source.change24h ?? fallback.change24h),
      volume24h: Number(source.volume24hUSD ?? source.v24hUSD ?? source.volume24h ?? fallback.volume24h),
      marketCap: Number(source.mc ?? source.marketCap ?? fallback.marketCap),
      liquidity: Number(source.liquidity ?? source.liquidityUsd ?? fallback.liquidity),
      holders: Number(source.holder ?? source.holders ?? fallback.holders),
      score: Math.max(60, 96 - index * 2),
      narrative: fallback.narrative,
      tags: fallback.tags
    } satisfies Token;
  });
}

export function normalizeOverview(payload: unknown, address: string): Token {
  const fallback = getTokenByAddress(address);
  const source = (payload ?? {}) as Record<string, unknown>;
  const price = Number(source.price ?? source.priceUsd ?? fallback.price);
  return {
    ...fallback,
    symbol: String(source.symbol ?? fallback.symbol),
    name: String(source.name ?? fallback.name),
    address: String(source.address ?? address),
    price: Number.isFinite(price) ? price : fallback.price,
    change24h: Number(source.priceChange24hPercent ?? source.price24hChangePercent ?? source.change24h ?? fallback.change24h),
    volume24h: Number(source.volume24hUSD ?? source.v24hUSD ?? fallback.volume24h),
    marketCap: Number(source.mc ?? source.marketCap ?? fallback.marketCap),
    liquidity: Number(source.liquidity ?? source.liquidityUsd ?? fallback.liquidity),
    holders: Number(source.holder ?? source.holders ?? fallback.holders)
  };
}

export function normalizePriceHistory(payload: unknown, fallbackTokenAddress: string): PricePoint[] {
  const fallback = generatePriceHistory(getTokenByAddress(fallbackTokenAddress));
  const items = Array.isArray((payload as { items?: unknown[] })?.items)
    ? (payload as { items: unknown[] }).items
    : Array.isArray(payload)
      ? payload
      : [];

  if (!items.length) return fallback;

  return items
    .map((item) => {
      const source = item as Record<string, unknown>;
      const unix = Number(source.unixTime ?? source.time ?? source.t ?? 0);
      const value = Number(source.value ?? source.price ?? source.close ?? 0);
      return { time: unix, value };
    })
    .filter((point) => point.time > 0 && point.value > 0)
    .slice(-160);
}

export function normalizeTrades(payload: unknown, fallbackTokenAddress: string): LiveTrade[] {
  const token = getTokenByAddress(fallbackTokenAddress);
  const fallback = generateLiveTrades(token);
  const items = Array.isArray((payload as { items?: unknown[] })?.items)
    ? (payload as { items: unknown[] }).items
    : Array.isArray(payload)
      ? payload
      : [];

  if (!items.length) return fallback;

  return items.slice(0, 24).map((item, index) => {
    const source = item as Record<string, unknown>;
    const sideText = String(source.side ?? source.txType ?? '').toLowerCase();
    const side: 'buy' | 'sell' = sideText.includes('sell') ? 'sell' : 'buy';
    return {
      id: String(source.txHash ?? source.signature ?? `${token.symbol}-${index}`),
      side,
      token: token.symbol,
      wallet: String(source.owner ?? source.wallet ?? `trader${index}.sol`),
      amountUsd: Number(source.volumeUSD ?? source.amountUsd ?? source.valueUsd ?? 0) || fallback[index % fallback.length].amountUsd,
      price: Number(source.price ?? fallback[index % fallback.length].price),
      timestamp: Number(source.blockUnixTime ?? source.timestamp ?? Date.now() / 1000) * 1000
    };
  });
}

export function fallbackJson<T>(data: T, reason?: unknown) {
  return NextResponse.json({ mode: 'demo', reason: reason instanceof Error ? reason.message : undefined, data });
}
