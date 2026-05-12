-- Tijarah Sirkular — initial schema
-- Run in Supabase SQL editor.

create extension if not exists "uuid-ossp";

-- Profiles (linked to auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  role text not null check (role in ('consumer', 'merchant')) default 'consumer',
  circular_points int not null default 0,
  eco_impact_grams int not null default 0,
  packaging_returned int not null default 0,
  created_at timestamptz not null default now()
);

-- UMKM merchants
create table if not exists public.umkm (
  id uuid primary key default uuid_generate_v4(),
  owner_id uuid not null references public.profiles(id) on delete cascade,
  name text not null,
  slug text unique not null,
  verified boolean not null default false,
  created_at timestamptz not null default now()
);

-- Products
create table if not exists public.products (
  id uuid primary key default uuid_generate_v4(),
  umkm_id uuid not null references public.umkm(id) on delete cascade,
  name text not null,
  price_idr int not null check (price_idr >= 0),
  packaging text not null check (packaging in ('Botol Kaca', 'Kardus Daur Ulang', 'Pouch Plastik')),
  points int not null default 0,
  rating numeric(2,1) not null default 0,
  sold int not null default 0,
  img_url text,
  halal_cert_id text,
  composition text,
  created_at timestamptz not null default now()
);

-- Transactions
create table if not exists public.transactions (
  id uuid primary key default uuid_generate_v4(),
  buyer_id uuid not null references public.profiles(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete restrict,
  amount_idr int not null check (amount_idr >= 0),
  status text not null check (status in ('Diproses', 'Dikirim', 'Selesai', 'Batal')) default 'Diproses',
  created_at timestamptz not null default now()
);

-- Packaging returns
create table if not exists public.packaging_returns (
  id uuid primary key default uuid_generate_v4(),
  buyer_id uuid not null references public.profiles(id) on delete cascade,
  umkm_id uuid not null references public.umkm(id) on delete cascade,
  packaging text not null,
  points_awarded int not null default 0,
  created_at timestamptz not null default now()
);

-- Inventory tracked per UMKM
create table if not exists public.inventory (
  umkm_id uuid primary key references public.umkm(id) on delete cascade,
  botol_kaca int not null default 0,
  kardus int not null default 0,
  pouch int not null default 0,
  updated_at timestamptz not null default now()
);

-- Row Level Security
alter table public.profiles enable row level security;
alter table public.umkm enable row level security;
alter table public.products enable row level security;
alter table public.transactions enable row level security;
alter table public.packaging_returns enable row level security;
alter table public.inventory enable row level security;

-- Profiles policies
create policy "profiles_self_read" on public.profiles
  for select using (auth.uid() = id);
create policy "profiles_self_update" on public.profiles
  for update using (auth.uid() = id);

-- Products are public
create policy "products_public_read" on public.products
  for select using (true);

-- Merchants manage their own products
create policy "products_merchant_write" on public.products
  for all using (
    exists (select 1 from public.umkm u where u.id = umkm_id and u.owner_id = auth.uid())
  );

-- Buyers see their own transactions, merchants see transactions for their UMKM
create policy "transactions_party_read" on public.transactions
  for select using (
    auth.uid() = buyer_id or
    exists (
      select 1 from public.products p
      join public.umkm u on u.id = p.umkm_id
      where p.id = transactions.product_id and u.owner_id = auth.uid()
    )
  );
create policy "transactions_buyer_insert" on public.transactions
  for insert with check (auth.uid() = buyer_id);
