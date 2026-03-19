
-- Create users table
create table public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  wp_id integer unique,
  role text check (role in ('admin', 'vendor', 'customer')),
  name text,
  email text unique,
  phone text,
  created_at timestamp with time zone default now()
);

-- Create vendors table
create table public.vendors (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.users(id) on delete cascade,
  store_name text not null,
  slug text unique,
  logo_url text,
  banner_url text,
  description text,
  status text default 'active',
  created_at timestamp with time zone default now()
);

-- Create products table
create table public.products (
  id uuid primary key default gen_random_uuid(),
  wp_id integer unique,
  vendor_id uuid references public.users(id) on delete cascade,
  name text not null,
  slug text unique,
  price numeric(10,2),
  stock integer default 0,
  description text,
  category text,
  image_urls jsonb default '[]'::jsonb,
  is_active boolean default true,
  created_at timestamp with time zone default now()
);

-- Create orders table
create table public.orders (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid references public.users(id) on delete set null,
  vendor_id uuid references public.users(id) on delete set null, -- Changed from vendors to users
  total_amount numeric(10,2),
  status text default 'pending',
  payment_status text default 'unpaid',
  created_at timestamp with time zone default now()
);

-- Create reviews table
create table public.reviews (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid references public.users(id) on delete set null,
  vendor_id uuid references public.users(id) on delete set null, -- Changed from vendors to users
  product_id uuid references public.products(id) on delete set null,
  rating integer check (rating between 1 and 5),
  comment text,
  created_at timestamp with time zone default now()
);

-- Create transactions table
create table public.transactions (
  id uuid primary key default gen_random_uuid(),
  order_id uuid references public.orders(id) on delete cascade,
  amount numeric(10,2),
  payment_gateway text,
  reference text,
  status text default 'pending',
  created_at timestamp with time zone default now()
);
