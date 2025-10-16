import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';
import { Card, CardContent, CardHeader } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input, Textarea } from '../components/ui/Input';
import { Scan, Image, Sparkles } from 'lucide-react';
import { analyzeTextInput, rankProducts } from '../utils/recommendationEngine';
import { Product } from '../types';

interface SkinAnalysisProps {
  onNavigate: (page: string, data?: any) => void;
}

export function SkinAnalysis({ onNavigate }: SkinAnalysisProps) {
  const { user, profile } = useAuth();
  const [analysisType, setAnalysisType] = useState<'text' | 'image'>('text');
  const [textInput, setTextInput] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleTextAnalysis = async () => {
    if (!textInput.trim()) {
      setError('Please describe your skin concerns');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const analysis = analyzeTextInput(textInput);

      const { data: analysisData, error: analysisError } = await supabase
        .from('skin_analyses')
        .insert({
          user_id: user!.id,
          analysis_type: 'text',
          input_text: textInput,
          detected_skin_type: analysis.skinType || null,
          detected_concerns: analysis.concerns,
        })
        .select()
        .single();

      if (analysisError) throw analysisError;

      const { data: products, error: productsError } = await supabase
        .from('products')
        .select('*');

      if (productsError) throw productsError;

      const rankedProducts = rankProducts(products as Product[], analysis);

      if (rankedProducts.length === 0) {
        throw new Error('No matching products found. Please try describing your skin type and concerns more specifically.');
      }

      const recommendations = rankedProducts.map((item) => ({
        user_id: user!.id,
        analysis_id: analysisData.id,
        product_id: item.product.id,
        match_score: item.score,
        recommendation_reason: item.reason,
      }));

      const { error: recError } = await supabase
        .from('recommendations')
        .insert(recommendations);

      if (recError) throw recError;

      if (analysis.skinType) {
        await supabase
          .from('profiles')
          .update({
            skin_type: analysis.skinType,
            skin_concerns: analysis.concerns,
          })
          .eq('id', user!.id);
      }

      onNavigate('recommendations', { analysisId: analysisData.id });
    } catch (err: any) {
      setError(err.message || 'Failed to analyze skin');
    } finally {
      setLoading(false);
    }
  };

  const handleImageAnalysis = async () => {
    if (!imageFile) {
      setError('Please select an image');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const imageUrl = URL.createObjectURL(imageFile);

      const simulatedAnalysis = {
        skinType: 'combination',
        concerns: ['acne', 'large_pores'],
      };

      const { data: analysisData, error: analysisError } = await supabase
        .from('skin_analyses')
        .insert({
          user_id: user!.id,
          analysis_type: 'image',
          image_url: imageUrl,
          detected_skin_type: simulatedAnalysis.skinType,
          detected_concerns: simulatedAnalysis.concerns,
        })
        .select()
        .single();

      if (analysisError) throw analysisError;

      const { data: products, error: productsError } = await supabase
        .from('products')
        .select('*');

      if (productsError) throw productsError;

      const rankedProducts = rankProducts(products as Product[], simulatedAnalysis);

      if (rankedProducts.length === 0) {
        throw new Error('No matching products found. Please try different criteria.');
      }

      const recommendations = rankedProducts.map((item) => ({
        user_id: user!.id,
        analysis_id: analysisData.id,
        product_id: item.product.id,
        match_score: item.score,
        recommendation_reason: item.reason,
      }));

      const { error: recError } = await supabase
        .from('recommendations')
        .insert(recommendations);

      if (recError) throw recError;

      await supabase
        .from('profiles')
        .update({
          skin_type: simulatedAnalysis.skinType,
          skin_concerns: simulatedAnalysis.concerns,
        })
        .eq('id', user!.id);

      onNavigate('recommendations', { analysisId: analysisData.id });
    } catch (err: any) {
      setError(err.message || 'Failed to analyze image');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-blue-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-600 rounded-2xl mb-4">
            <Scan className="text-white" size={32} />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Skin Analysis</h1>
          <p className="text-gray-600 text-lg">
            Tell us about your skin or upload a photo for personalized recommendations
          </p>
        </div>

        <Card>
          <CardHeader>
            <div className="flex justify-center space-x-4">
              <button
                onClick={() => setAnalysisType('text')}
                className={`px-6 py-3 rounded-lg font-medium transition-all ${
                  analysisType === 'text'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                <Sparkles className="inline mr-2" size={20} />
                Text Description
              </button>
              <button
                onClick={() => setAnalysisType('image')}
                className={`px-6 py-3 rounded-lg font-medium transition-all ${
                  analysisType === 'image'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                <Image className="inline mr-2" size={20} />
                Upload Photo
              </button>
            </div>
          </CardHeader>

          <CardContent className="space-y-6">
            {analysisType === 'text' ? (
              <>
                <div>
                  <Textarea
                    label="Describe Your Skin"
                    placeholder="Example: My skin is oily with frequent breakouts. I have large pores and some dark spots from previous acne."
                    rows={6}
                    value={textInput}
                    onChange={(e) => setTextInput(e.target.value)}
                    helperText="Describe your skin type, concerns, and any specific issues you're facing"
                  />
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h3 className="font-semibold text-blue-900 mb-2">Tips for better analysis:</h3>
                  <ul className="text-blue-800 text-sm space-y-1 list-disc list-inside">
                    <li>Mention your skin type (dry, oily, combination, sensitive)</li>
                    <li>Describe specific concerns (acne, wrinkles, pigmentation, etc.)</li>
                    <li>Include any problem areas or conditions</li>
                  </ul>
                </div>

                {error && (
                  <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
                    {error}
                  </div>
                )}

                <Button
                  variant="primary"
                  fullWidth
                  size="lg"
                  onClick={handleTextAnalysis}
                  disabled={loading}
                >
                  {loading ? 'Analyzing...' : 'Analyze My Skin'}
                </Button>
              </>
            ) : (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Upload a Clear Selfie
                  </label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-emerald-500 transition-colors">
                    <Image className="mx-auto mb-4 text-gray-400" size={48} />
                    <Input
                      type="file"
                      accept="image/*"
                      onChange={(e) => setImageFile(e.target.files?.[0] || null)}
                      className="max-w-xs mx-auto"
                    />
                    {imageFile && (
                      <p className="mt-4 text-sm text-gray-600">
                        Selected: {imageFile.name}
                      </p>
                    )}
                  </div>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h3 className="font-semibold text-blue-900 mb-2">Photo guidelines:</h3>
                  <ul className="text-blue-800 text-sm space-y-1 list-disc list-inside">
                    <li>Use natural lighting for best results</li>
                    <li>Face the camera directly</li>
                    <li>Remove makeup if possible</li>
                    <li>Ensure your face is clearly visible</li>
                  </ul>
                </div>

                {error && (
                  <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
                    {error}
                  </div>
                )}

                <Button
                  variant="primary"
                  fullWidth
                  size="lg"
                  onClick={handleImageAnalysis}
                  disabled={loading}
                >
                  {loading ? 'Analyzing...' : 'Analyze Photo'}
                </Button>
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
