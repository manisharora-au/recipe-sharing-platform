-- Fix the foreign key relationship between recipes and profiles
-- First, let's make sure the foreign key constraint exists
ALTER TABLE recipes 
DROP CONSTRAINT IF EXISTS recipes_user_id_fkey;

ALTER TABLE recipes 
ADD CONSTRAINT recipes_user_id_fkey 
FOREIGN KEY (user_id) REFERENCES profiles(id) ON DELETE CASCADE;

-- Also ensure the profiles table has the proper foreign key to auth.users
ALTER TABLE profiles 
DROP CONSTRAINT IF EXISTS profiles_id_fkey;

ALTER TABLE profiles 
ADD CONSTRAINT profiles_id_fkey 
FOREIGN KEY (id) REFERENCES auth.users(id) ON DELETE CASCADE;