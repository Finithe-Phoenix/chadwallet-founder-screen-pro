'use client';

import { FormEvent, useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Confetti, makeConfettiPieces, type ConfettiPiece } from '@/components/ui/confetti';
import { useToast } from '@/components/ui/toaster';

export function WaitlistForm() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');
  const [confetti, setConfetti] = useState<ConfettiPiece[] | null>(null);
  const { toast } = useToast();

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus('loading');
    setMessage('');
    try {
      const response = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ email, source: 'landing-demo' })
      });
      const body = (await response.json()) as { ok: boolean; message?: string; mode?: string };
      setStatus(body.ok ? 'success' : 'error');
      setMessage(body.message ?? (body.ok ? 'Captured.' : 'Could not capture email.'));
      if (body.ok) {
        toast({
          variant: 'success',
          title: body.mode === 'live' ? "You're on the list" : 'Captured in demo mode',
          description: body.mode === 'live' ? `We saved ${email}.` : 'Set Supabase env vars to persist real signups.'
        });
        setConfetti(makeConfettiPieces());
        window.setTimeout(() => setConfetti(null), 2600);
      } else {
        toast({ variant: 'error', title: 'Could not capture email', description: 'Please check the address and try again.' });
      }
    } catch {
      setStatus('error');
      setMessage('Could not capture email.');
      toast({ variant: 'error', title: 'Network error', description: 'We could not reach the waitlist service.' });
    }
  }

  return (
    <aside className="glass rounded-[2.5rem] p-8 shadow-glow lg:p-10">
      <p className="text-xs font-black uppercase tracking-[0.32em] text-chad-green">Founder touch</p>
      <h2 className="mt-3 text-3xl font-black tracking-tight text-white">Capture leads while the trading demo proves depth.</h2>
      <p className="mt-4 leading-7 text-white/55">
        This section shows Supabase persistence readiness without blocking the reviewer when env vars are missing.
      </p>
      <form className="mt-8 space-y-3" onSubmit={onSubmit}>
        <label className="sr-only" htmlFor="email">Email</label>
        <input
          className="w-full rounded-2xl border border-white/10 bg-black/50 px-5 py-4 text-white outline-none transition placeholder:text-white/25 focus:border-chad-green/60"
          id="email"
          onChange={(event) => setEmail(event.target.value)}
          placeholder="founder@chadwallet.xyz"
          type="email"
          value={email}
        />
        <button
          className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-chad-green px-5 py-4 font-black text-black transition hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-50"
          disabled={status === 'loading'}
          type="submit"
        >
          {status === 'loading' ? 'Saving…' : 'Join preview list'}
          {status === 'success' ? <CheckCircle2 className="h-5 w-5" /> : <ArrowRight className="h-5 w-5" />}
        </button>
      </form>
      {message ? <p className={status === 'error' ? 'mt-4 text-sm text-chad-red' : 'mt-4 text-sm text-chad-green'}>{message}</p> : null}
      {confetti ? <Confetti pieces={confetti} /> : null}
    </aside>
  );
}
