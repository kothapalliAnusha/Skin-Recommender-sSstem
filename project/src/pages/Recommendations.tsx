import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { Card, CardContent, CardHeader, CardFooter } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Sparkles, ExternalLink, Star, Droplet } from 'lucide-react';
import { Recommendation } from '../types';

interface RecommendationsProps {
  analysisId?: string;
  onNavigate: (page: string) => void;
}

export function Recommendations({ analysisId, onNavigate }: RecommendationsProps) {
  const { user } = useAuth();
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadRecommendations();
  }, [analysisId]);

  const loadRecommendations = async () => {
    try {
      let query = supabase
        .from('recommendations')
        .select(`
          *,
          product:products(*)
        `)
        .eq('user_id', user!.id)
        .order('match_score', { ascending: false })
        .limit(5);

      if (analysisId) {
        query = query.eq('analysis_id', analysisId);
      }

      const { data, error } = await query;

      if (error) throw error;

      setRecommendations(data as Recommendation[]);
    } catch (err) {
      console.error('Error loading recommendations:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-emerald-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your recommendations...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-blue-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-600 rounded-2xl mb-4">
            <Sparkles className="text-white" size={32} />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Your Personalized Recommendations
          </h1>
          <p className="text-gray-600 text-lg">
            Top {recommendations.length} products matched to your skin profile
          </p>
        </div>

        {recommendations.length === 0 ? (
          <Card>
            <CardContent className="text-center py-12">
              <p className="text-gray-600 mb-4">No recommendations yet</p>
              <Button variant="primary" onClick={() => onNavigate('analysis')}>
                Start Skin Analysis
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-6">
            {recommendations.map((rec, index) => (
              <Card key={rec.id} hover>
                <div className="flex flex-col md:flex-row">
                  <div className="md:w-1/4 p-6 bg-gradient-to-br from-gray-50 to-white flex items-center justify-center">
                    {rec.product?.image_url ? (
                      <img
                        src={rec.product.image_url}
                        alt={rec.product.name}
                        className="w-full h-48 object-cover rounded-lg"
                      />
                    ) : (
                      <div className="w-full h-48 bg-gray-200 rounded-lg flex items-center justify-center">
                        <Droplet size={48} className="text-gray-400" />
                      </div>
                    )}
                  </div>

                  <div className="md:w-3/4 p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <div className="flex items-center space-x-2 mb-2">
                          <span className="inline-flex items-center justify-center w-8 h-8 bg-emerald-600 text-white rounded-full text-sm font-bold">
                            #{index + 1}
                          </span>
                          <h2 className="text-2xl font-bold text-gray-900">
                            {rec.product?.name}
                          </h2>
                        </div>
                        <p className="text-gray-600 font-medium">
                          {rec.product?.brand}
                        </p>
                        <div className="flex items-center mt-2 space-x-4">
                          <span className="inline-flex items-center px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-sm font-medium">
                            {rec.match_score.toFixed(0)}% Match
                          </span>
                          <span className="inline-flex items-center px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium capitalize">
                            {rec.product?.category}
                          </span>
                          {rec.product?.rating && (
                            <span className="flex items-center text-yellow-600">
                              <Star size={16} className="fill-current" />
                              <span className="ml-1 text-sm font-medium">
                                {rec.product.rating}
                              </span>
                            </span>
                          )}
                        </div>
                      </div>
                      {rec.product?.price && (
                        <div className="text-right">
                          <p className="text-3xl font-bold text-gray-900">
                            ${rec.product.price}
                          </p>
                          {rec.product.discount_info && (
                            <p className="text-sm text-emerald-600 font-medium">
                              {rec.product.discount_info}
                            </p>
                          )}
                        </div>
                      )}
                    </div>

                    <p className="text-gray-700 mb-4">{rec.product?.description}</p>

                    <div className="mb-4">
                      <h3 className="font-semibold text-gray-900 mb-2">
                        Why this product is recommended:
                      </h3>
                      <p className="text-gray-700">{rec.recommendation_reason}</p>
                    </div>

                    {rec.product?.active_acids && rec.product.active_acids.length > 0 && (
                      <div className="mb-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <h3 className="font-semibold text-blue-900 mb-2 flex items-center">
                          <Droplet size={18} className="mr-2" />
                          Active Acids for Your Skin Type:
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          {rec.product.active_acids.map((acid) => (
                            <span
                              key={acid}
                              className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium"
                            >
                              {acid}
                            </span>
                          ))}
                        </div>
                        <p className="text-sm text-blue-800 mt-2">
                          These acids help address your specific skin concerns effectively
                        </p>
                      </div>
                    )}

                    {rec.product?.key_ingredients && rec.product.key_ingredients.length > 0 && (
                      <div className="mb-4">
                        <h3 className="font-semibold text-gray-900 mb-2">Key Ingredients:</h3>
                        <div className="flex flex-wrap gap-2">
                          {rec.product.key_ingredients.map((ingredient) => (
                            <span
                              key={ingredient}
                              className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                            >
                              {ingredient}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {rec.product?.ecommerce_link && (
                      <Button
                        variant="primary"
                        onClick={() => window.open(rec.product!.ecommerce_link, '_blank')}
                      >
                        Shop Now <ExternalLink size={18} className="ml-2" />
                      </Button>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        <div className="mt-8 text-center space-x-4">
          <Button variant="outline" onClick={() => onNavigate('analysis')}>
            New Analysis
          </Button>
          <Button variant="primary" onClick={() => onNavigate('dashboard')}>
            Go to Dashboard
          </Button>
        </div>
      </div>
    </div>
  );
}
