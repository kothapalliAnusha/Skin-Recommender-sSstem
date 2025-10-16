import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { Card, CardContent, CardHeader } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import {
  Calendar,
  CheckCircle2,
  Award,
  TrendingUp,
  Sun,
  Moon,
  Sparkles,
} from 'lucide-react';
import { Routine, RoutineStep, UserBadge } from '../types';

interface DashboardProps {
  onNavigate: (page: string) => void;
}

export function Dashboard({ onNavigate }: DashboardProps) {
  const { user, profile } = useAuth();
  const [morningRoutine, setMorningRoutine] = useState<Routine | null>(null);
  const [nightRoutine, setNightRoutine] = useState<Routine | null>(null);
  const [userBadges, setUserBadges] = useState<UserBadge[]>([]);
  const [completionCount, setCompletionCount] = useState(0);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    const { data: routines } = await supabase
      .from('routines')
      .select('*')
      .eq('user_id', user!.id);

    if (routines) {
      setMorningRoutine(routines.find((r) => r.routine_type === 'morning') || null);
      setNightRoutine(routines.find((r) => r.routine_type === 'night') || null);
    }

    const { data: badges } = await supabase
      .from('user_badges')
      .select(`
        *,
        badge:badges(*)
      `)
      .eq('user_id', user!.id)
      .order('earned_at', { ascending: false });

    if (badges) {
      setUserBadges(badges as UserBadge[]);
    }

    const { count } = await supabase
      .from('routine_completions')
      .select('*', { count: 'exact', head: true })
      .eq('user_id', user!.id);

    setCompletionCount(count || 0);
  };

  const completeRoutine = async (routineId: string, routineType: string) => {
    const { error } = await supabase.from('routine_completions').insert({
      user_id: user!.id,
      routine_id: routineId,
      points_earned: 10,
    });

    if (error) {
      console.error('Error completing routine:', error);
      return;
    }

    await supabase
      .from('profiles')
      .update({ points: (profile?.points || 0) + 10 })
      .eq('id', user!.id);

    alert(`${routineType} routine completed! +10 points`);
    loadDashboardData();
  };

  const RoutineCard = ({
    routine,
    type,
    icon,
  }: {
    routine: Routine | null;
    type: string;
    icon: React.ReactNode;
  }) => {
    if (!routine) {
      return (
        <Card>
          <CardHeader>
            <div className="flex items-center space-x-2">
              {icon}
              <h3 className="text-xl font-bold capitalize">{type} Routine</h3>
            </div>
          </CardHeader>
          <CardContent className="text-center py-8">
            <p className="text-gray-600 mb-4">No routine set yet</p>
            <Button variant="outline" size="sm" onClick={() => onNavigate('analysis')}>
              Get Recommendations
            </Button>
          </CardContent>
        </Card>
      );
    }

    return (
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              {icon}
              <h3 className="text-xl font-bold capitalize">{type} Routine</h3>
            </div>
            <Button
              variant="primary"
              size="sm"
              onClick={() => completeRoutine(routine.id, type)}
            >
              <CheckCircle2 size={18} className="mr-1" />
              Complete
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {routine.steps.map((step: RoutineStep, index: number) => (
              <div
                key={index}
                className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg"
              >
                <div className="flex-shrink-0 w-8 h-8 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center font-semibold">
                  {index + 1}
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900">{step.product_name}</h4>
                  <p className="text-sm text-gray-600 capitalize">{step.category}</p>
                  {step.description && (
                    <p className="text-sm text-gray-500 mt-1">{step.description}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-blue-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Welcome back, {profile?.full_name}!
          </h1>
          <p className="text-gray-600 text-lg">Track your skincare journey</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardContent className="flex items-center space-x-4 py-6">
              <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center">
                <Sparkles className="text-emerald-600" size={24} />
              </div>
              <div>
                <p className="text-gray-600 text-sm">Total Points</p>
                <p className="text-3xl font-bold text-gray-900">{profile?.points || 0}</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-center space-x-4 py-6">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Calendar className="text-blue-600" size={24} />
              </div>
              <div>
                <p className="text-gray-600 text-sm">Routines Completed</p>
                <p className="text-3xl font-bold text-gray-900">{completionCount}</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-center space-x-4 py-6">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <Award className="text-purple-600" size={24} />
              </div>
              <div>
                <p className="text-gray-600 text-sm">Badges Earned</p>
                <p className="text-3xl font-bold text-gray-900">{userBadges.length}</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <RoutineCard
            routine={morningRoutine}
            type="morning"
            icon={<Sun className="text-orange-500" size={24} />}
          />
          <RoutineCard
            routine={nightRoutine}
            type="night"
            icon={<Moon className="text-indigo-500" size={24} />}
          />
        </div>

        {userBadges.length > 0 && (
          <Card>
            <CardHeader>
              <div className="flex items-center space-x-2">
                <Award className="text-purple-600" size={24} />
                <h3 className="text-xl font-bold">Your Badges</h3>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {userBadges.map((userBadge) => (
                  <div
                    key={userBadge.id}
                    className="text-center p-4 bg-gradient-to-br from-purple-50 to-white rounded-lg border border-purple-200"
                  >
                    <div className="text-4xl mb-2">{userBadge.badge?.icon}</div>
                    <h4 className="font-semibold text-gray-900 text-sm">
                      {userBadge.badge?.name}
                    </h4>
                    <p className="text-xs text-gray-600 mt-1">
                      {userBadge.badge?.description}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        <div className="mt-8 flex justify-center space-x-4">
          <Button variant="primary" onClick={() => onNavigate('analysis')}>
            New Skin Analysis
          </Button>
          <Button variant="outline" onClick={() => onNavigate('recommendations')}>
            View Recommendations
          </Button>
          <Button variant="outline" onClick={() => onNavigate('profile')}>
            Edit Profile
          </Button>
        </div>
      </div>
    </div>
  );
}
