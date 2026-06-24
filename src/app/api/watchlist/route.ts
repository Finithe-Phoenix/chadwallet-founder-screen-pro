import { NextResponse } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

type SupabaseAdmin = NonNullable<ReturnType<typeof getSupabaseAdmin>>;

type WatchlistPayload = {
  userId?: string;
  tokenAddress?: string;
  symbol?: string;
};

// Resolve (or lazily create) the profile row for a Privy user and return its id.
async function getProfileId(supabase: SupabaseAdmin, userId: string): Promise<string | null> {
  const existing = await supabase.from('profiles').select('id').eq('privy_user_id', userId).maybeSingle();
  if (existing.data?.id) return existing.data.id as string;
  const created = await supabase.from('profiles').insert({ privy_user_id: userId }).select('id').single();
  return (created.data?.id as string) ?? null;
}

export async function GET(request: Request) {
  const userId = new URL(request.url).searchParams.get('userId');
  const supabase = getSupabaseAdmin();
  if (!supabase || !userId) {
    return NextResponse.json({ mode: 'demo', data: [] as string[] });
  }
  try {
    const profileId = await getProfileId(supabase, userId);
    if (!profileId) return NextResponse.json({ mode: 'demo', data: [] as string[] });
    const { data, error } = await supabase.from('watchlist_tokens').select('token_address').eq('profile_id', profileId);
    if (error) return NextResponse.json({ mode: 'demo', data: [] as string[] });
    return NextResponse.json({ mode: 'live', data: data.map((row) => row.token_address as string) });
  } catch {
    return NextResponse.json({ mode: 'demo', data: [] as string[] });
  }
}

export async function POST(request: Request) {
  const { userId, tokenAddress, symbol } = (await request.json()) as WatchlistPayload;
  const supabase = getSupabaseAdmin();
  if (!supabase || !userId || !tokenAddress) {
    return NextResponse.json({ ok: true, mode: 'demo' });
  }
  try {
    const profileId = await getProfileId(supabase, userId);
    if (!profileId) return NextResponse.json({ ok: true, mode: 'demo' });
    const { error } = await supabase
      .from('watchlist_tokens')
      .upsert(
        { profile_id: profileId, chain: 'solana', token_address: tokenAddress, symbol: symbol ?? null },
        { onConflict: 'profile_id,chain,token_address' }
      );
    if (error) return NextResponse.json({ ok: false, mode: 'live', message: error.message }, { status: 500 });
    return NextResponse.json({ ok: true, mode: 'live' });
  } catch {
    return NextResponse.json({ ok: true, mode: 'demo' });
  }
}

export async function DELETE(request: Request) {
  const { userId, tokenAddress } = (await request.json()) as WatchlistPayload;
  const supabase = getSupabaseAdmin();
  if (!supabase || !userId || !tokenAddress) {
    return NextResponse.json({ ok: true, mode: 'demo' });
  }
  try {
    const profileId = await getProfileId(supabase, userId);
    if (!profileId) return NextResponse.json({ ok: true, mode: 'demo' });
    const { error } = await supabase
      .from('watchlist_tokens')
      .delete()
      .eq('profile_id', profileId)
      .eq('chain', 'solana')
      .eq('token_address', tokenAddress);
    if (error) return NextResponse.json({ ok: false, mode: 'live', message: error.message }, { status: 500 });
    return NextResponse.json({ ok: true, mode: 'live' });
  } catch {
    return NextResponse.json({ ok: true, mode: 'demo' });
  }
}
