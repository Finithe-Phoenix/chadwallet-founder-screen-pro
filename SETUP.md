# Guía de setup y deploy — ChadWallet

Esta guía te lleva del proyecto local al **live preview** que el reclutador pidió.
Todo el código ya está listo y compila. Solo faltan: (A) crear las cuentas free y
pegar las keys, y (B) desplegar a Vercel.

> Sin keys la app ya funciona 100% en **modo demo**. Las keys solo activan los datos
> reales y el login verdadero. Puedes desplegar primero en demo y agregar keys después.

---

## A. Cuentas y API keys (todas tienen free tier)

Pega cada valor en el archivo `.env.local` (ya creado en la raíz). El nombre de la
variable está indicado en cada paso.

### 1. Privy — login Apple/Google + wallet Solana  *(requisito del reto)*
1. Entra a https://dashboard.privy.io y crea una cuenta.
2. **Create app** → tipo "Web".
3. En **Login methods** activa: **Google**, **Apple** y **Email**.
4. En **Embedded wallets** activa **Solana** (create on login: "users without wallets").
5. En **App settings → Basics** copia:
   - **App ID** → `NEXT_PUBLIC_PRIVY_APP_ID`
   - **Client ID** (si aparece) → `NEXT_PUBLIC_PRIVY_CLIENT_ID` (opcional)
6. En **Allowed domains** agrega `http://localhost:3000` y, más tarde, tu dominio de Vercel.

### 2. Birdeye — datos reales de tokens Solana  *(tip del reto: "real data")*
1. Entra a https://birdeye.so/data-api → **Get API Key** (free tier).
2. Copia la key → `BIRDEYE_API_KEY`
3. Deja `BIRDEYE_CHAIN=solana`.

### 3. Alchemy — RPC de Solana  *(estado de la cadena)*
1. Entra a https://dashboard.alchemy.com y crea cuenta.
2. **Create App** → Chain: **Solana**, Network: **Mainnet**.
3. En la app, pestaña **Endpoints**, copia el **HTTPS URL** (tipo
   `https://solana-mainnet.g.alchemy.com/v2/XXXX`) → `ALCHEMY_SOLANA_RPC_URL`
4. `SOLANA_RPC_URL` déjalo vacío (es el fallback público).

### 4. Supabase — persistir el waitlist  *(opcional)*
1. Entra a https://supabase.com/dashboard y crea un proyecto.
2. **SQL Editor** → pega y ejecuta el contenido de
   `supabase/migrations/001_initial.sql` (crea las tablas y políticas).
3. **Project Settings → API** copia:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public** key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - **service_role** key → `SUPABASE_SERVICE_ROLE_KEY`  *(secreto, solo server)*

### Probar en local con datos reales
```bash
npm run dev
```
Abre http://localhost:3000. Con las keys puestas verás login real y datos de Birdeye;
sin ellas, modo demo. Puedes confirmar el RPC en http://localhost:3000/api/solana/status
(`mode: "alchemy"` o `"rpc"` = real; `"demo"` = falta key).

---

## B. Deploy a Vercel (live preview)

El repo ya está inicializado en git con un commit. Elige una vía:

### Vía 1 — CLI (la más rápida)
```bash
npm i -g vercel
vercel login
vercel              # primer deploy (preview). Acepta los defaults (framework: Next.js)
```
Luego carga las variables de entorno (una por una o desde el dashboard):
```bash
vercel env add NEXT_PUBLIC_PRIVY_APP_ID
vercel env add BIRDEYE_API_KEY
vercel env add ALCHEMY_SOLANA_RPC_URL
# ...y el resto que vayas a usar
vercel --prod      # deploy de producción → te da la URL final
```

### Vía 2 — GitHub + Vercel (recomendada para compartir)
1. Crea un repo en GitHub y súbelo:
   ```bash
   git remote add origin https://github.com/<tu-usuario>/chadwallet-screen.git
   git push -u origin main
   ```
2. En https://vercel.com → **Add New → Project** → importa el repo.
3. En **Environment Variables** pega todas las del `.env.local`.
4. Pon `NEXT_PUBLIC_APP_URL` con tu dominio de Vercel (ej. `https://chadwallet-screen.vercel.app`).
5. **Deploy**. Vercel te da la URL pública.

### Después del deploy
- Vuelve al dashboard de **Privy** y agrega tu dominio de Vercel a **Allowed domains**
  (si no, el login no abre en producción).
- Comparte la URL con el reclutador. 🎉

---

## Checklist final (100%)
- [ ] `.env.local` con keys reales (Privy + Birdeye + Alchemy mínimo)
- [ ] Migración de Supabase ejecutada (si usas waitlist persistente)
- [ ] `npm run build` pasa  ✅ (ya verificado)
- [ ] Deploy a Vercel hecho y URL obtenida
- [ ] Dominio de Vercel agregado en Privy Allowed domains
- [ ] URL enviada al reclutador
