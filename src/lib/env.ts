export const isPrivyConfigured = Boolean(process.env.NEXT_PUBLIC_PRIVY_APP_ID);

export const publicEnv = {
  appUrl: process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000',
  privyAppId: process.env.NEXT_PUBLIC_PRIVY_APP_ID ?? '',
  privyClientId: process.env.NEXT_PUBLIC_PRIVY_CLIENT_ID ?? ''
};

export const serverEnv = {
  birdeyeApiKey: process.env.BIRDEYE_API_KEY ?? '',
  birdeyeChain: process.env.BIRDEYE_CHAIN ?? 'solana',
  solanaRpcUrl:
    process.env.ALCHEMY_SOLANA_RPC_URL ||
    process.env.SOLANA_RPC_URL ||
    'https://api.mainnet-beta.solana.com',
  supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL ?? '',
  supabaseAnonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? '',
  supabaseServiceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY ?? ''
};
