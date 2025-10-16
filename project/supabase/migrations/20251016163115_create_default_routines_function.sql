/*
  # Create Default Routines Function
  
  ## Overview
  Automatically creates default morning and night skincare routines for new users
  
  ## Changes
  1. Creates a function to generate default routines
  2. Sets up a trigger to automatically create routines when a user profile is created
  
  ## Default Routines
  - Morning: Cleanser → Toner → Serum → Moisturizer → Sunscreen
  - Night: Cleanser → Toner → Serum → Treatment → Moisturizer
*/

CREATE OR REPLACE FUNCTION create_default_routines()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO routines (user_id, routine_type, steps) VALUES
  (
    NEW.id,
    'morning',
    '[
      {"order": 1, "product_name": "Gentle Face Wash", "category": "face_wash", "description": "Cleanse your face with lukewarm water"},
      {"order": 2, "product_name": "Hydrating Toner", "category": "toner", "description": "Apply toner to prep skin"},
      {"order": 3, "product_name": "Vitamin C Serum", "category": "serum", "description": "Apply serum to brighten"},
      {"order": 4, "product_name": "Light Moisturizer", "category": "moisturizer", "description": "Hydrate your skin"},
      {"order": 5, "product_name": "SPF 50 Sunscreen", "category": "sunscreen", "description": "Protect from UV damage"}
    ]'::jsonb
  ),
  (
    NEW.id,
    'night',
    '[
      {"order": 1, "product_name": "Gentle Face Wash", "category": "face_wash", "description": "Double cleanse to remove makeup and dirt"},
      {"order": 2, "product_name": "Balancing Toner", "category": "toner", "description": "Balance skin pH"},
      {"order": 3, "product_name": "Treatment Serum", "category": "serum", "description": "Apply targeted treatment"},
      {"order": 4, "product_name": "Night Cream", "category": "moisturizer", "description": "Deep hydration overnight"}
    ]'::jsonb
  );
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_trigger WHERE tgname = 'create_default_routines_trigger'
  ) THEN
    CREATE TRIGGER create_default_routines_trigger
    AFTER INSERT ON profiles
    FOR EACH ROW
    EXECUTE FUNCTION create_default_routines();
  END IF;
END $$;