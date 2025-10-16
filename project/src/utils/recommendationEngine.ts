import { Product, SkinType, SkinConcern } from '../types';

interface AnalysisInput {
  skinType?: string;
  concerns: string[];
  inputText?: string;
}

const skinTypeKeywords: Record<SkinType, string[]> = {
  dry: ['dry', 'flaky', 'tight', 'rough', 'dehydrated', 'parched'],
  oily: ['oily', 'greasy', 'shiny', 'sebum', 'excess oil'],
  combination: ['combination', 't-zone', 'mixed', 'partly oily', 'partly dry'],
  sensitive: ['sensitive', 'reactive', 'irritated', 'red', 'inflamed', 'allergic'],
  normal: ['normal', 'balanced', 'healthy', 'clear'],
};

const concernKeywords: Record<string, string[]> = {
  acne: ['acne', 'pimples', 'breakouts', 'spots', 'blemishes', 'zits'],
  pigmentation: ['pigmentation', 'dark spots', 'hyperpigmentation', 'uneven tone', 'discoloration'],
  wrinkles: ['wrinkles', 'aging', 'fine lines', 'sagging', 'loss of elasticity'],
  dark_spots: ['dark spots', 'age spots', 'sun spots', 'melasma'],
  dullness: ['dull', 'tired', 'lackluster', 'lifeless', 'no glow'],
  redness: ['redness', 'rosacea', 'flushing', 'inflammation'],
  large_pores: ['large pores', 'enlarged pores', 'visible pores', 'open pores'],
  fine_lines: ['fine lines', 'crow feet', 'expression lines'],
  uneven_texture: ['uneven texture', 'rough texture', 'bumpy', 'textured'],
};

export function analyzeTextInput(text: string): AnalysisInput {
  const lowerText = text.toLowerCase();
  const detectedSkinType = detectSkinType(lowerText);
  const detectedConcerns = detectConcerns(lowerText);

  return {
    skinType: detectedSkinType,
    concerns: detectedConcerns,
    inputText: text,
  };
}

function detectSkinType(text: string): string | undefined {
  for (const [skinType, keywords] of Object.entries(skinTypeKeywords)) {
    if (keywords.some((keyword) => text.includes(keyword))) {
      return skinType;
    }
  }
  return undefined;
}

function detectConcerns(text: string): string[] {
  const concerns: string[] = [];

  for (const [concern, keywords] of Object.entries(concernKeywords)) {
    if (keywords.some((keyword) => text.includes(keyword))) {
      concerns.push(concern);
    }
  }

  return concerns;
}

export function calculateMatchScore(
  product: Product,
  analysis: AnalysisInput
): number {
  let score = 0;
  let maxScore = 100;

  if (analysis.skinType) {
    if (product.suitable_skin_types.includes(analysis.skinType)) {
      score += 40;
    } else if (product.suitable_skin_types.includes('all')) {
      score += 30;
    } else {
      score += 10;
    }
  } else {
    score += 20;
  }

  if (analysis.concerns.length > 0) {
    const concernMatches = analysis.concerns.filter((concern) =>
      product.addresses_concerns.includes(concern)
    ).length;

    if (concernMatches > 0) {
      score += (concernMatches / analysis.concerns.length) * 60;
    } else {
      score += 10;
    }
  } else {
    score += 30;
  }

  if (product.rating >= 4.5) {
    score += 10;
  } else if (product.rating >= 4.0) {
    score += 5;
  }

  return Math.min(score, maxScore);
}

export function generateRecommendationReason(
  product: Product,
  analysis: AnalysisInput
): string {
  const reasons: string[] = [];

  if (analysis.skinType && product.suitable_skin_types.includes(analysis.skinType)) {
    reasons.push(`Perfect for ${analysis.skinType} skin`);
  } else if (product.suitable_skin_types.includes('all')) {
    reasons.push('Suitable for all skin types');
  }

  const matchingConcerns = analysis.concerns.filter((concern) =>
    product.addresses_concerns.includes(concern)
  );

  if (matchingConcerns.length > 0) {
    reasons.push(
      `Addresses ${matchingConcerns.map((c) => c.replace('_', ' ')).join(', ')}`
    );
  }

  if (product.active_acids.length > 0) {
    reasons.push(
      `Contains active acids: ${product.active_acids.join(', ')} which help treat your skin concerns`
    );
  }

  if (product.key_ingredients.length > 0) {
    const keyIngredients = product.key_ingredients.slice(0, 3).join(', ');
    reasons.push(`Key ingredients: ${keyIngredients}`);
  }

  if (reasons.length === 0) {
    reasons.push(`Highly rated ${product.category} from ${product.brand}`);
  }

  return reasons.join('. ') + '.';
}

export function rankProducts(
  products: Product[],
  analysis: AnalysisInput
): Array<{ product: Product; score: number; reason: string }> {
  if (!products || products.length === 0) {
    return [];
  }

  const scored = products.map((product) => ({
    product,
    score: calculateMatchScore(product, analysis),
    reason: generateRecommendationReason(product, analysis),
  }));

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);
}
