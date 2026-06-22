import { NextResponse } from 'next/server';
import { birdeyeFetch, fallbackJson, normalizeTrades } from '@/lib/birdeye';
import { generateLiveTrades, getTokenByAddress } from '@/lib/mock-data';

type Context = { params: Promise<{ address: string }> };

export const dynamic = 'force-dynamic';

export async function GET(_request: Request, context: Context) {
  const { address } = await context.params;
  try {
    const data = await birdeyeFetch<unknown>('/defi/txs/token', {
      address,
      offset: 0,
      limit: 24,
      tx_type: 'swap'
    });
    return NextResponse.json({ mode: 'live', data: normalizeTrades(data, address) });
  } catch (error) {
    return fallbackJson(generateLiveTrades(getTokenByAddress(address)), error);
  }
}
