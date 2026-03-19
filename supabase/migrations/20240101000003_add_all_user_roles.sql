
-- Alter users table to add new roles
ALTER TABLE public.users
DROP CONSTRAINT IF EXISTS users_role_check, 
ADD CONSTRAINT users_role_check CHECK (role IN ('admin', 'vendor', 'customer', 'vendor_staff', 'shop_manager', 'user'));
