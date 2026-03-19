alter table public.users add column if not exists wp_id integer unique;
alter table public.products add column if not exists wp_id integer unique;
