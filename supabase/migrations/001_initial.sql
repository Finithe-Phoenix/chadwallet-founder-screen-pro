create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key default gen_random_uuid(),
  privy_user_id text unique,
  email text,
  wallet_address text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.watchlist_tokens (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid references public.profiles(id) on delete cascade,
  chain text not null default 'solana',
  token_address text not null,
  symbol text,
  created_at timestamptz not null default now(),
  unique(profile_id, chain, token_address)
);

create table if not exists public.paper_trades (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid references public.profiles(id) on delete cascade,
  chain text not null default 'solana',
  token_address text not null,
  symbol text not null,
  side text not null check (side in ('buy', 'sell')),
  amount_usd numeric(20, 6) not null,
  token_amount numeric(30, 10) not null,
  execution_price numeric(30, 10) not null,
  created_at timestamptz not null default now()
);

create table if not exists public.waitlist_events (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  wallet text,
  source text not null default 'landing',
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.watchlist_tokens enable row level security;
alter table public.paper_trades enable row level security;
alter table public.waitlist_events enable row level security;

create policy "service role can manage profiles"
  on public.profiles
  for all
  using (auth.role() = 'service_role')
  with check (auth.role() = 'service_role');

create policy "service role can manage watchlists"
  on public.watchlist_tokens
  for all
  using (auth.role() = 'service_role')
  with check (auth.role() = 'service_role');

create policy "service role can manage paper trades"
  on public.paper_trades
  for all
  using (auth.role() = 'service_role')
  with check (auth.role() = 'service_role');

create policy "service role can insert waitlist"
  on public.waitlist_events
  for insert
  with check (auth.role() = 'service_role');
