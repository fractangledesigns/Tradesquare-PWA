
-- Alter users table to add first and last name columns
ALTER TABLE public.users
ADD COLUMN first_name text,
ADD COLUMN last_name text;
