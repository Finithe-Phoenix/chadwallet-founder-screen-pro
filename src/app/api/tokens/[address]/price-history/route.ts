import { NextResponse } from 'next/server';
import { birdeyeFetch, fallbackJson, normalizePriceHistory } from '@/lib/birdeye';
import { generatePriceHistory, getTokenByAddress } from '@/lib/mock-data';

type Context = { params: Promise<{ address: string }> };

export const dynamic = 'force-dynamic';

export async function GET(request: Request, context: Context) {
  const { address } = await context.params;
  const { searchParams } = new URL(request.url);
  const now = Math.floor(Date.now() / 1000);
  const timeFrom = Number(searchParams.get('from') ?? now - 24 * 60 * 60);
  const timeTo = Number(searchParams.get('to') ?? now);

  try {
    const data = await birdeyeFetch<unknown>('/defi/history_price', {
      address,
      address_type: 'token',
      type: '15m',
      time_from: timeFrom,
      time_to: timeTo
    });
    return NextResponse.json({ mode: 'live', data: normalizePriceHistory(data, address) });
  } catch (error) {
    return fallbackJson(generatePriceHistory(getTokenByAddress(address)), error);
  }
}
