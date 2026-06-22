import { NextResponse } from 'next/server';
import { serverEnv } from '@/lib/env';

export const dynamic = 'force-dynamic';

export async function GET() {
  const startedAt = performance.now();
  try {
    const response = await fetch(serverEnv.solanaRpcUrl, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ jsonrpc: '2.0', id: 'chadwallet-status', method: 'getSlot' }),
      cache: 'no-store'
    });

    const body = (await response.json()) as { result?: number; error?: unknown };
    if (!response.ok || body.error || !body.result) {
      throw new Error('RPC did not return a slot');
    }

    return NextResponse.json({
      mode: serverEnv.solanaRpcUrl.includes('alchemy.com') ? 'alchemy' : 'rpc',
      slot: body.result,
      latencyMs: Math.round(performance.now() - startedAt)
    });
  } catch (error) {
    return NextResponse.json(
      {
        mode: 'demo',
        slot: 333_333_333,
        latencyMs: Math.round(performance.now() - startedAt),
        reason: error instanceof Error ? error.message : 'unknown error'
      },
      { status: 200 }
    );
  }
}
