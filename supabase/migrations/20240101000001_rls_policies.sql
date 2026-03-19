
-- Enable RLS on all tables
alter table public.users enable row level security;
alter table public.vendors enable row level security;
alter table public.products enable row level security;
alter table public.orders enable row level security;
alter table public.reviews enable row level security;
alter table public.transactions enable row level security;

-- Policies

-- Vendors can view and manage only their own products
create policy "Vendors manage own products"
on public.products
for all
using (auth.uid() = (select user_id from vendors where id = products.vendor_id));

-- Customers view their own orders
create policy "Customers view own orders"
on public.orders
for select
using (auth.uid() = customer_id);

-- Admins can view all
create policy "Admins have full access"
on public.users
for all
using (exists (select 1 from users where id = auth.uid() and role = 'admin'));

create policy "Admins have full access"
on public.vendors
for all
using (exists (select 1 from users where id = auth.uid() and role = 'admin'));

create policy "Admins have full access"
on public.products
for all
using (exists (select 1 from users where id = auth.uid() and role = 'admin'));

create policy "Admins have full access"
on public.orders
for all
using (exists (select 1 from users where id = auth.uid() and role = 'admin'));

create policy "Admins have full access"
on public.reviews
for all
using (exists (select 1 from users where id = auth.uid() and role = 'admin'));

create policy "Admins have full access"
on public.transactions
for all
using (exists (select 1 from users where id = auth.uid() and role = 'admin'));
