import { NextResponse } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabase';

type WaitlistPayload = {
  email?: string;
  wallet?: string;
  source?: string;
};

export async function POST(request: Request) {
  const payload = (await request.json()) as WaitlistPayload;
  const email = payload.email?.trim().toLowerCase();

  if (!email || !email.includes('@')) {
    return NextResponse.json({ ok: false, message: 'Valid email is required.' }, { status: 400 });
  }

  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json({ ok: true, mode: 'demo', message: 'Captured in demo mode.' });
  }

  const { error } = await supabase.from('waitlist_events').insert({
    email,
    wallet: payload.wallet ?? null,
    source: payload.source ?? 'landing'
  });

  if (error) {
    return NextResponse.json({ ok: false, message: error.message }, { status: 500 });
  }

  return NextResponse.json({ ok: true, mode: 'live', message: 'Captured.' });
}
