# Guía rápida en español para Daniel

Este proyecto es una versión mejorada para tu prueba de **Founding Engineer en ChadWallet**.

Lo que debes hacer antes de enviarlo:

1. Descomprime el ZIP.
2. Instala dependencias.
3. Corre localmente.
4. Reemplaza logos/assets con los oficiales si logras descargar el Google Drive.
5. Súbelo a GitHub.
6. Despliégalo en Vercel.
7. Copia el mensaje de `DELIVERY_MESSAGE.md` y reemplaza las URLs.

Comandos:

```bash
npm install
cp .env.example .env.local
npm run dev
```

Abre:

```text
http://localhost:3000
http://localhost:3000/trade
```

Para Vercel, puedes desplegar incluso sin API keys. La app funcionará en modo demo.

Variables opcionales que sí mejoran mucho la entrega:

```env
NEXT_PUBLIC_PRIVY_APP_ID=
BIRDEYE_API_KEY=
ALCHEMY_SOLANA_RPC_URL=
```

Mensaje final listo para mandar está en:

```text
DELIVERY_MESSAGE.md
```
