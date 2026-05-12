# Tijarah Sirkular — Next.js + Supabase MVP

E-commerce halal & green tech: marketplace UMKM dengan sistem kemasan sirkular
(take-back) dan verifikasi sertifikat halal MUI.

Scaffold ini adalah migrasi dari prototipe single-file `tijarah.html` ke
**Next.js 14 (App Router) + TypeScript + Tailwind + Supabase**.

## Stack

- **Framework**: Next.js 14 (App Router, RSC)
- **Lang**: TypeScript (strict)
- **Styling**: Tailwind v3 + custom design tokens (`brand`, `gold`)
- **Icons**: lucide-react
- **Fonts**: Plus Jakarta Sans (via `next/font`)
- **Auth + DB**: Supabase (`@supabase/ssr`)
- **Data layer**: Repository pattern (`lib/repositories/`) — `MockRepository`
  default; swap to `SupabaseRepository` via env var when DB ready.

## Quick start

```bash
cp .env.example .env.local
npm install
npm run dev
```

Open <http://localhost:3000>.

## Routes

| Path                          | Description                              |
| ----------------------------- | ---------------------------------------- |
| `/`                           | Landing page                             |
| `/login`                      | Login (Supabase Auth, demo stub)         |
| `/app`                        | Consumer — Katalog UMKM                  |
| `/app/scan`                   | Consumer — Pindai QR Halal & Kemasan     |
| `/app/profile`                | Consumer — Dampak lingkungan & history   |
| `/dashboard`                  | UMKM — Ringkasan bisnis                  |
| `/dashboard/transactions`     | UMKM — Catatan penjualan (POS)           |
| `/dashboard/take-back`        | UMKM — Validasi pengembalian kemasan     |
| `/dashboard/inventory`        | UMKM — Inventaris sirkular & rekomendasi |

## Architecture

```
app/                 # routes (App Router)
components/
  ui/                # reusable: Modal, ToastProvider
  consumer/          # DeviceFrame, ConsumerHeader, BottomNav, ProductCard
  merchant/          # Sidebar
lib/
  utils.ts
  mock/data.ts       # MOCK_PRODUCTS, INITIAL_TRANSACTIONS, ...
  repositories/      # DataRepository interface + Mock + (future) Supabase impl
  supabase/          # client.ts, server.ts
types/               # Product, Transaction, Inventory, UserProfile
supabase/schema.sql  # initial DB schema + RLS policies
middleware.ts        # Supabase session refresh hook
```

## Data layer

All pages fetch data via `getRepository().<method>()`. Today the factory always
returns `MockRepository`. Once a Supabase project is provisioned, implement
`SupabaseRepository` and branch in `lib/repositories/index.ts`:

```ts
const source = process.env.NEXT_PUBLIC_DATA_SOURCE;
cached = source === "supabase" ? new SupabaseRepository() : new MockRepository();
```

## Supabase setup

1. Create a project at <https://supabase.com>.
2. In the SQL editor, run `supabase/schema.sql`.
3. Copy `Project URL` and `anon` key into `.env.local`:

   ```
   NEXT_PUBLIC_SUPABASE_URL=...
   NEXT_PUBLIC_SUPABASE_ANON_KEY=...
   NEXT_PUBLIC_DATA_SOURCE=supabase
   ```

4. Implement `lib/repositories/supabase.ts` (template stub provided).
5. Wire `LoginForm` to `supabase.auth.signInWithPassword`.

## What's intentionally NOT done yet (next steps)

- Real Supabase repository implementation (only mock today).
- Real camera QR scanning (use `html5-qrcode` or `@zxing/browser`).
- Real payment gateway (Midtrans / Xendit).
- Real ongkir (RajaOngkir / Biteship).
- Halal cert verification against BPJPH API.
- Notifications (email / push / WhatsApp).
- PWA manifest + service worker for offline.
- Internationalization (currently id only).
- Comprehensive tests (Jest/Vitest + Playwright).

## Scripts

| Command            | What it does                       |
| ------------------ | ---------------------------------- |
| `npm run dev`      | Start dev server                   |
| `npm run build`    | Production build                   |
| `npm run start`    | Run built app                      |
| `npm run lint`     | ESLint (next/core-web-vitals + ts) |
| `npm run typecheck`| `tsc --noEmit`                     |

## License

Demo / internal MVP.
