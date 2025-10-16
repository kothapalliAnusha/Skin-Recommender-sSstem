import React from 'react';
import { Sparkles, Scan, ShoppingBag, Target, Award, Calendar } from 'lucide-react';
import { Button } from '../components/ui/Button';

interface LandingProps {
  onNavigate: (page: string) => void;
}

export function Landing({ onNavigate }: LandingProps) {
  return (
    <div className="min-h-screen bg-white">
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-40 backdrop-blur-sm bg-white/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center">
                <Sparkles className="text-white" size={24} />
              </div>
              <span className="text-2xl font-bold text-gray-900">SkinWise</span>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" onClick={() => onNavigate('login')}>
                Sign In
              </Button>
              <Button variant="primary" onClick={() => onNavigate('signup')}>
                Get Started
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-blue-50 py-20 sm:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
              AI-Powered
              <span className="block bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent">
                Skincare Intelligence
              </span>
            </h1>
            <p className="text-xl sm:text-2xl text-gray-600 mb-10 max-w-3xl mx-auto leading-relaxed">
              Discover personalized skincare recommendations powered by advanced AI.
              Analyze your skin, get expert product suggestions, and track your journey to radiant skin.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button
                variant="primary"
                size="lg"
                onClick={() => onNavigate('signup')}
                className="text-lg px-8 py-4"
              >
                Start Your Journey
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => onNavigate('login')}
                className="text-lg px-8 py-4"
              >
                Sign In
              </Button>
            </div>
          </div>
        </div>

        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-200 rounded-full filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-200 rounded-full filter blur-3xl opacity-20 animate-pulse delay-1000"></div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Everything You Need for Perfect Skin
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              SkinWise combines AI technology with skincare expertise to deliver personalized solutions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-emerald-50 to-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-emerald-100">
              <div className="w-14 h-14 bg-emerald-600 rounded-xl flex items-center justify-center mb-6">
                <Scan className="text-white" size={28} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Smart Skin Analysis</h3>
              <p className="text-gray-600 leading-relaxed">
                Upload a selfie or describe your skin concerns. Our AI analyzes your skin type,
                conditions, and specific needs with precision.
              </p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-blue-100">
              <div className="w-14 h-14 bg-blue-600 rounded-xl flex items-center justify-center mb-6">
                <Target className="text-white" size={28} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Personalized Recommendations</h3>
              <p className="text-gray-600 leading-relaxed">
                Get top 5 product recommendations tailored to your skin type and concerns.
                Learn which active acids and ingredients work best for you.
              </p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-purple-100">
              <div className="w-14 h-14 bg-purple-600 rounded-xl flex items-center justify-center mb-6">
                <ShoppingBag className="text-white" size={28} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Direct Shopping Links</h3>
              <p className="text-gray-600 leading-relaxed">
                Shop recommended products instantly with integrated e-commerce links.
                Access exclusive discounts and deals curated for you.
              </p>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-orange-100">
              <div className="w-14 h-14 bg-orange-600 rounded-xl flex items-center justify-center mb-6">
                <Calendar className="text-white" size={28} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Daily Routine Tracker</h3>
              <p className="text-gray-600 leading-relaxed">
                Follow personalized morning and night routines. Track your progress
                and build consistent skincare habits.
              </p>
            </div>

            <div className="bg-gradient-to-br from-pink-50 to-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-pink-100">
              <div className="w-14 h-14 bg-pink-600 rounded-xl flex items-center justify-center mb-6">
                <Award className="text-white" size={28} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Gamification & Rewards</h3>
              <p className="text-gray-600 leading-relaxed">
                Earn points and unlock badges for completing your routines.
                Get exclusive discounts as you progress on your skincare journey.
              </p>
            </div>

            <div className="bg-gradient-to-br from-teal-50 to-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-teal-100">
              <div className="w-14 h-14 bg-teal-600 rounded-xl flex items-center justify-center mb-6">
                <Sparkles className="text-white" size={28} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">AI-Powered Insights</h3>
              <p className="text-gray-600 leading-relaxed">
                Natural language processing understands your concerns.
                Machine learning continuously improves recommendations based on your feedback.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-emerald-600 to-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            Ready to Transform Your Skin?
          </h2>
          <p className="text-xl mb-10 text-emerald-50">
            Join thousands of users who've discovered their perfect skincare routine with SkinWise
          </p>
          <Button
            variant="secondary"
            size="lg"
            onClick={() => onNavigate('signup')}
            className="bg-white text-emerald-600 hover:bg-gray-100 text-lg px-8 py-4"
          >
            Get Started Free
          </Button>
        </div>
      </section>

      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center">
                <Sparkles className="text-white" size={24} />
              </div>
              <span className="text-2xl font-bold text-white">SkinWise</span>
            </div>
            <p className="text-gray-400">
              2025 SkinWise. AI-Powered Skincare Recommendations.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
