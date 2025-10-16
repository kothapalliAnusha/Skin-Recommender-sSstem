export interface Profile {
  id: string;
  full_name: string;
  age?: number;
  gender?: string;
  skin_type?: string;
  skin_concerns: string[];
  profile_photo_url?: string;
  points: number;
  created_at: string;
  updated_at: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  description: string;
  key_ingredients: string[];
  active_acids: string[];
  suitable_skin_types: string[];
  addresses_concerns: string[];
  price: number;
  ecommerce_link?: string;
  discount_info?: string;
  image_url?: string;
  rating: number;
  created_at: string;
}

export interface SkinAnalysis {
  id: string;
  user_id: string;
  analysis_type: 'text' | 'image';
  input_text?: string;
  image_url?: string;
  detected_skin_type?: string;
  detected_concerns: string[];
  created_at: string;
}

export interface Recommendation {
  id: string;
  user_id: string;
  analysis_id: string;
  product_id: string;
  match_score: number;
  recommendation_reason: string;
  created_at: string;
  product?: Product;
}

export interface RoutineStep {
  order: number;
  product_id?: string;
  product_name: string;
  category: string;
  description: string;
  completed?: boolean;
}

export interface Routine {
  id: string;
  user_id: string;
  routine_type: 'morning' | 'night';
  steps: RoutineStep[];
  created_at: string;
  updated_at: string;
}

export interface RoutineCompletion {
  id: string;
  user_id: string;
  routine_id: string;
  completed_at: string;
  points_earned: number;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  requirement_type: string;
  requirement_value: number;
  points_reward: number;
  created_at: string;
}

export interface UserBadge {
  id: string;
  user_id: string;
  badge_id: string;
  earned_at: string;
  badge?: Badge;
}

export type SkinType = 'dry' | 'oily' | 'combination' | 'sensitive' | 'normal';

export type SkinConcern =
  | 'acne'
  | 'pigmentation'
  | 'wrinkles'
  | 'dark_spots'
  | 'dullness'
  | 'redness'
  | 'large_pores'
  | 'fine_lines'
  | 'uneven_texture';

export type ProductCategory =
  | 'moisturizer'
  | 'sunscreen'
  | 'toner'
  | 'face_wash'
  | 'serum'
  | 'exfoliant'
  | 'mask';
