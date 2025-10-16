import { supabase } from '../lib/supabase';

export async function seedProducts() {
  const products = [
    {
      name: 'Hydrating Gel Moisturizer',
      brand: 'CeraVe',
      category: 'moisturizer',
      description: 'Lightweight gel formula that provides 24-hour hydration. Non-comedogenic and fragrance-free.',
      key_ingredients: ['Hyaluronic Acid', 'Ceramides', 'Niacinamide'],
      active_acids: [],
      suitable_skin_types: ['oily', 'combination', 'normal'],
      addresses_concerns: ['dullness', 'dehydrated'],
      price: 18.99,
      ecommerce_link: 'https://amazon.com',
      discount_info: '10% off',
      rating: 4.5,
    },
    {
      name: 'Salicylic Acid Cleanser',
      brand: 'The Ordinary',
      category: 'face_wash',
      description: 'Deep cleansing formula with BHA to unclog pores and prevent breakouts.',
      key_ingredients: ['Salicylic Acid', 'Tea Tree Oil', 'Zinc'],
      active_acids: ['BHA (Salicylic Acid)'],
      suitable_skin_types: ['oily', 'combination', 'acne-prone'],
      addresses_concerns: ['acne', 'large_pores', 'blackheads'],
      price: 12.50,
      ecommerce_link: 'https://sephora.com',
      rating: 4.7,
    },
    {
      name: 'Vitamin C Brightening Serum',
      brand: 'Drunk Elephant',
      category: 'serum',
      description: 'Potent antioxidant serum that brightens and evens skin tone while reducing signs of aging.',
      key_ingredients: ['Vitamin C', 'Ferulic Acid', 'Vitamin E'],
      active_acids: ['L-Ascorbic Acid'],
      suitable_skin_types: ['all', 'dry', 'normal', 'combination'],
      addresses_concerns: ['pigmentation', 'dark_spots', 'dullness', 'fine_lines'],
      price: 80.00,
      ecommerce_link: 'https://sephora.com',
      discount_info: '15% off first purchase',
      rating: 4.8,
    },
    {
      name: 'Mineral SPF 50 Sunscreen',
      brand: 'La Roche-Posay',
      category: 'sunscreen',
      description: 'Broad spectrum mineral sunscreen for sensitive skin. Lightweight and non-greasy.',
      key_ingredients: ['Zinc Oxide', 'Titanium Dioxide', 'Antioxidants'],
      active_acids: [],
      suitable_skin_types: ['all', 'sensitive', 'dry', 'normal'],
      addresses_concerns: ['sun_protection', 'pigmentation_prevention'],
      price: 33.50,
      ecommerce_link: 'https://amazon.com',
      rating: 4.6,
    },
    {
      name: 'Retinol Night Cream',
      brand: 'Neutrogena',
      category: 'moisturizer',
      description: 'Anti-aging night cream with retinol to reduce wrinkles and improve skin texture.',
      key_ingredients: ['Retinol', 'Hyaluronic Acid', 'Peptides'],
      active_acids: ['Retinol'],
      suitable_skin_types: ['dry', 'normal', 'combination'],
      addresses_concerns: ['wrinkles', 'fine_lines', 'uneven_texture', 'aging'],
      price: 24.99,
      ecommerce_link: 'https://amazon.com',
      discount_info: '20% off',
      rating: 4.4,
    },
    {
      name: 'Glycolic Acid Toner',
      brand: 'Paula\'s Choice',
      category: 'toner',
      description: 'Exfoliating toner with AHA to smooth texture and brighten complexion.',
      key_ingredients: ['Glycolic Acid', 'Green Tea Extract', 'Aloe Vera'],
      active_acids: ['AHA (Glycolic Acid)'],
      suitable_skin_types: ['normal', 'combination', 'dry'],
      addresses_concerns: ['uneven_texture', 'dullness', 'fine_lines'],
      price: 28.00,
      ecommerce_link: 'https://paulaschoice.com',
      rating: 4.6,
    },
    {
      name: 'Niacinamide Serum',
      brand: 'The Ordinary',
      category: 'serum',
      description: 'High-strength vitamin B3 serum to minimize pores and regulate sebum production.',
      key_ingredients: ['Niacinamide 10%', 'Zinc 1%'],
      active_acids: [],
      suitable_skin_types: ['oily', 'combination', 'acne-prone'],
      addresses_concerns: ['large_pores', 'acne', 'redness', 'uneven_tone'],
      price: 6.50,
      ecommerce_link: 'https://sephora.com',
      rating: 4.3,
    },
    {
      name: 'Gentle Foaming Cleanser',
      brand: 'Cetaphil',
      category: 'face_wash',
      description: 'Mild, soap-free cleanser for sensitive skin. Removes impurities without stripping.',
      key_ingredients: ['Glycerin', 'Panthenol', 'Vitamin B5'],
      active_acids: [],
      suitable_skin_types: ['sensitive', 'dry', 'normal'],
      addresses_concerns: ['sensitivity', 'redness', 'dryness'],
      price: 14.99,
      ecommerce_link: 'https://amazon.com',
      rating: 4.5,
    },
    {
      name: 'Hyaluronic Acid Serum',
      brand: 'Vichy',
      category: 'serum',
      description: 'Intensive hydration serum that plumps and smooths skin instantly.',
      key_ingredients: ['Hyaluronic Acid', 'Vitamin B5', 'Mineralizing Water'],
      active_acids: [],
      suitable_skin_types: ['all', 'dry', 'dehydrated'],
      addresses_concerns: ['dullness', 'fine_lines', 'dehydration'],
      price: 29.99,
      ecommerce_link: 'https://amazon.com',
      discount_info: '10% off',
      rating: 4.7,
    },
    {
      name: 'Clay Mask Detox',
      brand: 'Innisfree',
      category: 'mask',
      description: 'Deep cleansing clay mask that absorbs excess oil and minimizes pores.',
      key_ingredients: ['Volcanic Clay', 'Charcoal', 'Tea Tree'],
      active_acids: [],
      suitable_skin_types: ['oily', 'combination', 'acne-prone'],
      addresses_concerns: ['acne', 'large_pores', 'excess_oil'],
      price: 12.00,
      ecommerce_link: 'https://sephora.com',
      rating: 4.4,
    },
    {
      name: 'Rich Repair Moisturizer',
      brand: 'First Aid Beauty',
      category: 'moisturizer',
      description: 'Ultra-rich cream that repairs and protects dry, damaged skin barrier.',
      key_ingredients: ['Colloidal Oatmeal', 'Shea Butter', 'Ceramides'],
      active_acids: [],
      suitable_skin_types: ['dry', 'sensitive', 'normal'],
      addresses_concerns: ['dryness', 'sensitivity', 'redness'],
      price: 34.00,
      ecommerce_link: 'https://sephora.com',
      rating: 4.6,
    },
    {
      name: 'AHA BHA Exfoliating Serum',
      brand: 'COSRX',
      category: 'serum',
      description: 'Dual-action exfoliant with AHA and BHA to improve skin texture and clarity.',
      key_ingredients: ['Glycolic Acid', 'Betaine Salicylate', 'Niacinamide'],
      active_acids: ['AHA (Glycolic Acid)', 'BHA (Betaine Salicylate)'],
      suitable_skin_types: ['oily', 'combination', 'normal'],
      addresses_concerns: ['uneven_texture', 'acne', 'large_pores', 'dullness'],
      price: 16.00,
      ecommerce_link: 'https://amazon.com',
      rating: 4.5,
    },
    {
      name: 'Peptide Firming Cream',
      brand: 'Olay',
      category: 'moisturizer',
      description: 'Anti-aging moisturizer with peptides to firm and lift skin.',
      key_ingredients: ['Peptides', 'Vitamin B3', 'Vitamin E'],
      active_acids: [],
      suitable_skin_types: ['normal', 'dry', 'combination'],
      addresses_concerns: ['wrinkles', 'fine_lines', 'loss_of_firmness'],
      price: 29.99,
      ecommerce_link: 'https://amazon.com',
      discount_info: '25% off',
      rating: 4.3,
    },
    {
      name: 'Rosewater Hydrating Toner',
      brand: 'Thayers',
      category: 'toner',
      description: 'Alcohol-free toner with rose water and witch hazel to soothe and balance.',
      key_ingredients: ['Rose Water', 'Witch Hazel', 'Aloe Vera'],
      active_acids: [],
      suitable_skin_types: ['all', 'sensitive', 'dry'],
      addresses_concerns: ['redness', 'sensitivity', 'dryness'],
      price: 10.95,
      ecommerce_link: 'https://amazon.com',
      rating: 4.6,
    },
    {
      name: 'Mandelic Acid Gentle Peel',
      brand: 'Wishtrend',
      category: 'exfoliant',
      description: 'Gentle PHA exfoliant suitable for sensitive skin. Brightens without irritation.',
      key_ingredients: ['Mandelic Acid', 'Lactobionic Acid', 'Panthenol'],
      active_acids: ['PHA (Mandelic Acid)', 'PHA (Lactobionic Acid)'],
      suitable_skin_types: ['sensitive', 'dry', 'normal'],
      addresses_concerns: ['pigmentation', 'dullness', 'uneven_texture'],
      price: 22.00,
      ecommerce_link: 'https://amazon.com',
      rating: 4.5,
    },
  ];

  const { error } = await supabase.from('products').insert(products);

  if (error) {
    console.error('Error seeding products:', error);
    throw error;
  }

  console.log('Products seeded successfully!');
}

export async function seedBadges() {
  const badges = [
    {
      name: 'Getting Started',
      description: 'Complete your first routine',
      icon: '🌱',
      requirement_type: 'routine_completions',
      requirement_value: 1,
      points_reward: 50,
    },
    {
      name: 'Consistency Champion',
      description: 'Complete 7 routines',
      icon: '⭐',
      requirement_type: 'routine_completions',
      requirement_value: 7,
      points_reward: 100,
    },
    {
      name: 'Skincare Devotee',
      description: 'Complete 30 routines',
      icon: '💎',
      requirement_type: 'routine_completions',
      requirement_value: 30,
      points_reward: 250,
    },
    {
      name: 'First Analysis',
      description: 'Complete your first skin analysis',
      icon: '🔬',
      requirement_type: 'analyses',
      requirement_value: 1,
      points_reward: 25,
    },
    {
      name: 'Point Collector',
      description: 'Earn 500 points',
      icon: '🏆',
      requirement_type: 'total_points',
      requirement_value: 500,
      points_reward: 0,
    },
  ];

  const { error } = await supabase.from('badges').insert(badges);

  if (error) {
    console.error('Error seeding badges:', error);
    throw error;
  }

  console.log('Badges seeded successfully!');
}

export async function initializeDatabase() {
  try {
    const { data: existingProducts } = await supabase
      .from('products')
      .select('id')
      .limit(1);

    if (!existingProducts || existingProducts.length === 0) {
      await seedProducts();
    }

    const { data: existingBadges } = await supabase
      .from('badges')
      .select('id')
      .limit(1);

    if (!existingBadges || existingBadges.length === 0) {
      await seedBadges();
    }

    console.log('Database initialization complete!');
  } catch (error) {
    console.error('Error initializing database:', error);
  }
}
