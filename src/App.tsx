/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { testFirestoreConnection } from './lib/firebase';
import { AppState, Subscription, UserProfile, MealType } from './types';
import LandingScreen from './components/LandingScreen';
import BuilderScreen from './components/BuilderScreen';
import AuthScreen from './components/AuthScreen';
import SuccessScreen from './components/SuccessScreen';
import MenuScreen from './components/MenuScreen';
import RootsScreen from './components/roots/RootsScreen';

const DURATION_DAYS: Record<string, number> = { '3day': 3, '1week': 5, '2week': 10 };

export const calcInvestment = (durationId: string, mealsPerDay: MealType[]): number => {
  const days = DURATION_DAYS[durationId] ?? 5;
  return 250 * mealsPerDay.length * days;
};

const STORAGE_KEY = 'fitopus_subscription_state_v1';

const getInitialSubscription = (): Subscription => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed.durationId && parsed.mealsPerDay) {
        return {
          ...parsed,
          totalInvestment: calcInvestment(parsed.durationId, parsed.mealsPerDay)
        };
      }
    }
  } catch {
    // Ignore storage parse errors
  }
  return {
    durationId: '1week',
    mealsPerDay: ['Breakfast', 'Dinner'],
    dietaryPreference: 'Vegetarian',
    primaryGoalId: 'loss',
    totalInvestment: calcInvestment('1week', ['Breakfast', 'Dinner']),
    status: 'draft'
  };
};

export default function App() {
  const [state, setState] = useState<AppState>(() => ({
    step: 'landing',
    userProfile: null,
    subscription: getInitialSubscription()
  }));

  useEffect(() => {
    testFirestoreConnection();
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [state.step]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.subscription));
    } catch {
      // Storage quota or restriction fallback
    }
  }, [state.subscription]);

  const navigate = (step: AppState['step']) => setState(prev => ({ ...prev, step }));
  
  const updateSubscription = (sub: Partial<Subscription>) => {
    setState(prev => {
      const updated = { ...prev.subscription, ...sub };
      updated.totalInvestment = calcInvestment(updated.durationId, updated.mealsPerDay);
      return { ...prev, subscription: updated };
    });
  };

  const updateProfile = (profile: UserProfile) => {
    setState(prev => ({ ...prev, userProfile: profile }));
  };

  const handleStartWithConfig = (goalId?: string, durationId?: string, meals?: MealType[], directToAuth?: boolean) => {
    setState(prev => {
      const updated: Subscription = {
        ...prev.subscription,
        ...(goalId ? { primaryGoalId: goalId } : {}),
        ...(durationId ? { durationId } : {}),
        ...(meals && meals.length > 0 ? { mealsPerDay: meals } : {}),
      };
      updated.totalInvestment = calcInvestment(updated.durationId, updated.mealsPerDay);
      return {
        ...prev,
        subscription: updated,
        step: directToAuth ? 'auth' : 'builder'
      };
    });
  };

  return (
    <div className="min-h-screen bg-surface text-on-surface selection:bg-primary-container selection:text-on-primary-container">
      {state.step === 'landing' && (
        <LandingScreen 
          subscription={state.subscription}
          onGetStarted={(goalId) => handleStartWithConfig(goalId, undefined, undefined, false)} 
          onStartTrial={(meals, goalId) => handleStartWithConfig(goalId, '3day', meals, false)}
          onQuickSubscribe={(goalId, durationId, meals) => handleStartWithConfig(goalId, durationId, meals, true)}
          onViewMenu={() => navigate('menu')}
          onNavigateToRoots={() => navigate('roots')}
        />
      )}
      {state.step === 'roots' && (
        <RootsScreen 
          onBackToFitopus={() => navigate('landing')}
        />
      )}
      {state.step === 'builder' && (
        <BuilderScreen 
          subscription={state.subscription}
          onUpdate={updateSubscription}
          onSubscribe={() => navigate('auth')}
          onBackHome={() => navigate('landing')}
          onViewMenu={() => navigate('menu')}
        />
      )}
      {state.step === 'menu' && (
        <MenuScreen
          onBack={() => navigate('landing')}
          onSelectPlan={() => navigate('builder')}
        />
      )}
      {state.step === 'auth' && (
        <AuthScreen 
          subscription={state.subscription}
          onProfileSubmit={(profile) => {
            updateProfile(profile);
            navigate('success');
          }}
          onBack={() => navigate('builder')}
          onViewMenu={() => navigate('menu')}
        />
      )}
      {state.step === 'success' && (
        <SuccessScreen 
          userProfile={state.userProfile}
          subscription={state.subscription}
          onBackHome={() => navigate('landing')}
        />
      )}
    </div>
  );
}
