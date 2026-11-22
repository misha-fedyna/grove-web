# grove-web

Frontend for Grove, a personal financial planning app.

Stack: Next.js 16 (App Router), Tailwind CSS 4, TanStack Query, next-intl, react-hook-form + zod, Supabase Auth.

## Setup

```bash
yarn install
cp .env.example .env
yarn dev
```

`yarn generate:client` generates the typed API client into `clients/` from grove-core's OpenAPI document (grove-core must be running).
