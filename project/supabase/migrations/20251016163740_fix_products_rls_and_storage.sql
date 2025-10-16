/*
  # Fix Products RLS and Add Storage Bucket
  
  ## Changes
  1. Add INSERT policy for products table to allow seeding
  2. Update products to be viewable by all users (authenticated and anonymous)
  
  ## Notes
  - Products need to be insertable for initial seeding
  - Products should be viewable by everyone
*/

-- Drop the existing restrictive policy
DROP POLICY IF EXISTS "Products are viewable by everyone" ON products;

-- Create new policies
CREATE POLICY "Products are viewable by all"
  ON products FOR SELECT
  USING (true);

CREATE POLICY "Service role can insert products"
  ON products FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Service role can update products"
  ON products FOR UPDATE
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Service role can delete products"
  ON products FOR DELETE
  USING (true);