/*
  # SkinWise Database Schema
  
  ## Overview
  Complete database schema for SkinWise - AI-Powered Skincare Recommendation Platform
  
  ## New Tables
  
  ### 1. profiles
  Extended user profile information linked to auth.users
  - `id` (uuid, primary key) - Links to auth.users
  - `full_name` (text) - User's full name
  - `age` (integer) - User's age
  - `gender` (text) - User's gender (optional)
  - `skin_type` (text) - Detected/selected skin type
  - `skin_concerns` (text[]) - Array of skin concerns
  - `profile_photo_url` (text) - Profile photo URL
  - `points` (integer) - Gamification points
  - `created_at` (timestamptz) - Account creation timestamp
  - `updated_at` (timestamptz) - Last update timestamp
  
  ### 2. products
  Skincare product catalog
  - `id` (uuid, primary key)
  - `name` (text) - Product name
  - `brand` (text) - Brand name
  - `category` (text) - Product category (moisturizer, sunscreen, etc.)
  - `description` (text) - Product description
  - `key_ingredients` (text[]) - Array of key ingredients
  - `active_acids` (text[]) - Array of active acids (AHA, BHA, PHA, etc.)
  - `suitable_skin_types` (text[]) - Array of suitable skin types
  - `addresses_concerns` (text[]) - Skin concerns this product addresses
  - `price` (decimal) - Product price
  - `ecommerce_link` (text) - Purchase link
  - `discount_info` (text) - Current discount information
  - `image_url` (text) - Product image URL
  - `rating` (decimal) - Average rating
  - `created_at` (timestamptz)
  
  ### 3. skin_analyses
  History of user skin analyses
  - `id` (uuid, primary key)
  - `user_id` (uuid) - References profiles.id
  - `analysis_type` (text) - 'text' or 'image'
  - `input_text` (text) - User's text description
  - `image_url` (text) - Uploaded image URL
  - `detected_skin_type` (text) - AI-detected skin type
  - `detected_concerns` (text[]) - AI-detected concerns
  - `created_at` (timestamptz)
  
  ### 4. recommendations
  Product recommendations generated for users
  - `id` (uuid, primary key)
  - `user_id` (uuid) - References profiles.id
  - `analysis_id` (uuid) - References skin_analyses.id
  - `product_id` (uuid) - References products.id
  - `match_score` (decimal) - Recommendation confidence score
  - `recommendation_reason` (text) - Why this product was recommended
  - `created_at` (timestamptz)
  
  ### 5. routines
  User's daily skincare routines
  - `id` (uuid, primary key)
  - `user_id` (uuid) - References profiles.id
  - `routine_type` (text) - 'morning' or 'night'
  - `steps` (jsonb) - Array of routine steps with product info
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)
  
  ### 6. routine_completions
  Track routine completion for gamification
  - `id` (uuid, primary key)
  - `user_id` (uuid) - References profiles.id
  - `routine_id` (uuid) - References routines.id
  - `completed_at` (timestamptz)
  - `points_earned` (integer)
  
  ### 7. badges
  Gamification badges catalog
  - `id` (uuid, primary key)
  - `name` (text) - Badge name
  - `description` (text) - Badge description
  - `icon` (text) - Badge icon identifier
  - `requirement_type` (text) - Type of requirement
  - `requirement_value` (integer) - Requirement threshold
  - `points_reward` (integer) - Points awarded
  
  ### 8. user_badges
  Badges earned by users
  - `id` (uuid, primary key)
  - `user_id` (uuid) - References profiles.id
  - `badge_id` (uuid) - References badges.id
  - `earned_at` (timestamptz)
  
  ## Security
  - Enable RLS on all tables
  - Users can only access their own data
  - Products table is publicly readable
  - Badges table is publicly readable
*/

-- Create profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name text NOT NULL,
  age integer,
  gender text,
  skin_type text,
  skin_concerns text[] DEFAULT '{}',
  profile_photo_url text,
  points integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- Create products table
CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  brand text NOT NULL,
  category text NOT NULL,
  description text NOT NULL,
  key_ingredients text[] DEFAULT '{}',
  active_acids text[] DEFAULT '{}',
  suitable_skin_types text[] DEFAULT '{}',
  addresses_concerns text[] DEFAULT '{}',
  price decimal(10,2),
  ecommerce_link text,
  discount_info text,
  image_url text,
  rating decimal(3,2) DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE products ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Products are viewable by everyone"
  ON products FOR SELECT
  TO authenticated
  USING (true);

-- Create skin_analyses table
CREATE TABLE IF NOT EXISTS skin_analyses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  analysis_type text NOT NULL CHECK (analysis_type IN ('text', 'image')),
  input_text text,
  image_url text,
  detected_skin_type text,
  detected_concerns text[] DEFAULT '{}',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE skin_analyses ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own analyses"
  ON skin_analyses FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own analyses"
  ON skin_analyses FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Create recommendations table
CREATE TABLE IF NOT EXISTS recommendations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  analysis_id uuid REFERENCES skin_analyses(id) ON DELETE CASCADE,
  product_id uuid NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  match_score decimal(5,2) NOT NULL,
  recommendation_reason text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE recommendations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own recommendations"
  ON recommendations FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own recommendations"
  ON recommendations FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Create routines table
CREATE TABLE IF NOT EXISTS routines (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  routine_type text NOT NULL CHECK (routine_type IN ('morning', 'night')),
  steps jsonb NOT NULL DEFAULT '[]',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE routines ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own routines"
  ON routines FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own routines"
  ON routines FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own routines"
  ON routines FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Create routine_completions table
CREATE TABLE IF NOT EXISTS routine_completions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  routine_id uuid NOT NULL REFERENCES routines(id) ON DELETE CASCADE,
  completed_at timestamptz DEFAULT now(),
  points_earned integer DEFAULT 10
);

ALTER TABLE routine_completions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own completions"
  ON routine_completions FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own completions"
  ON routine_completions FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Create badges table
CREATE TABLE IF NOT EXISTS badges (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text NOT NULL,
  icon text NOT NULL,
  requirement_type text NOT NULL,
  requirement_value integer NOT NULL,
  points_reward integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE badges ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Badges are viewable by everyone"
  ON badges FOR SELECT
  TO authenticated
  USING (true);

-- Create user_badges table
CREATE TABLE IF NOT EXISTS user_badges (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  badge_id uuid NOT NULL REFERENCES badges(id) ON DELETE CASCADE,
  earned_at timestamptz DEFAULT now(),
  UNIQUE(user_id, badge_id)
);

ALTER TABLE user_badges ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own badges"
  ON user_badges FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own badges"
  ON user_badges FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_profiles_user_id ON profiles(id);
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);
CREATE INDEX IF NOT EXISTS idx_products_skin_types ON products USING gin(suitable_skin_types);
CREATE INDEX IF NOT EXISTS idx_products_concerns ON products USING gin(addresses_concerns);
CREATE INDEX IF NOT EXISTS idx_skin_analyses_user_id ON skin_analyses(user_id);
CREATE INDEX IF NOT EXISTS idx_recommendations_user_id ON recommendations(user_id);
CREATE INDEX IF NOT EXISTS idx_recommendations_analysis_id ON recommendations(analysis_id);
CREATE INDEX IF NOT EXISTS idx_routines_user_id ON routines(user_id);
CREATE INDEX IF NOT EXISTS idx_routine_completions_user_id ON routine_completions(user_id);
CREATE INDEX IF NOT EXISTS idx_user_badges_user_id ON user_badges(user_id);