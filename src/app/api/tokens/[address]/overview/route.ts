import { NextResponse } from 'next/server';
import { birdeyeFetch, fallbackJson, normalizeOverview } from '@/lib/birdeye';
import { getTokenByAddress } from '@/lib/mock-data';

type Context = { params: Promise<{ address: string }> };

export const dynamic = 'force-dynamic';

export async function GET(_request: Request, context: Context) {
  const { address } = await context.params;
  try {
    const data = await birdeyeFetch<unknown>('/defi/token_overview', { address });
    return NextResponse.json({ mode: 'live', data: normalizeOverview(data, address) });
  } catch (error) {
    return fallbackJson(getTokenByAddress(address), error);
  }
}
