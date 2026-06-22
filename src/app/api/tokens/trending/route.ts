import { NextResponse } from 'next/server';
import { birdeyeFetch, fallbackJson, normalizeTrendingTokens } from '@/lib/birdeye';
import { demoTokens } from '@/lib/mock-data';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const data = await birdeyeFetch<unknown>('/defi/token_trending', {
      sort_by: 'rank',
      sort_type: 'asc',
      offset: 0,
      limit: 20
    });
    return NextResponse.json({ mode: 'live', data: normalizeTrendingTokens(data) });
  } catch (error) {
    return fallbackJson(demoTokens, error);
  }
}
