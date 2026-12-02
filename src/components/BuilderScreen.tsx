import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Subscription, MealType, PrimaryGoal, PlanDuration } from '../types';
import { PLAN_DURATIONS, PRIMARY_GOALS, getPerMealRate } from '../constants';

interface BuilderScreenProps {
  subscription: Subscription;
  onUpdate: (sub: Partial<Subscription>) => void;
  onSubscribe: () => void;
  onBackHome: () => void;
  onViewMenu: () => void;
}

export default function BuilderScreen({ 
  subscription, 
  onUpdate, 
  onSubscribe, 
  onBackHome,
  onViewMenu 
}: BuilderScreenProps) {
  const [activeStep, setActiveStep] = useState<number>(1);

  const toggleMeal = (meal: MealType) => {
    const next = subscription.mealsPerDay.includes(meal)
      ? subscription.mealsPerDay.filter(m => m !== meal)
      : [...subscription.mealsPerDay, meal];
    if (next.length > 0) onUpdate({ mealsPerDay: next });
  };

  const currentDuration: PlanDuration = PLAN_DURATIONS.find(d => d.id === subscription.durationId) || PLAN_DURATIONS[1];
  const currentGoal: PrimaryGoal = PRIMARY_GOALS.find(g => g.id === subscription.primaryGoalId) || PRIMARY_GOALS[0];

  const days = currentDuration.days;
  const mealCount = subscription.mealsPerDay.length;
  const perMealRate = getPerMealRate(subscription.primaryGoalId, subscription.durationId);
  const perDayCost = Math.round(perMealRate * mealCount);

  const STEPS = [
    { num: 1, title: 'Your Goal', subtitle: currentGoal.name },
    { num: 2, title: 'Meals / Day', subtitle: `${mealCount} selected` },
    { num: 3, title: 'Duration', subtitle: currentDuration.name },
    { num: 4, title: 'Review & Order', subtitle: `₹${subscription.totalInvestment}` },
  ];

  return (
    <div className="bg-surface text-on-surface font-body min-h-screen pb-28 lg:pb-16">
      {/* Top Header */}
      <nav className="fixed top-0 w-full z-50 glass-header border-b border-outline-variant/10 bg-surface/90 backdrop-blur-md">
        <div className="flex justify-between items-center px-6 md:px-12 py-4 max-w-7xl mx-auto">
          <div className="flex items-center gap-3">
            <button
              onClick={onBackHome}
              className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center hover:bg-surface-container-highest transition-colors"
              title="Back to Home"
            >
              <span className="material-symbols-outlined text-lg">arrow_back</span>
            </button>
            <span className="text-2xl font-black text-on-surface italic font-headline tracking-tighter">
              FitOpus
            </span>
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={onViewMenu}
              className="text-xs font-bold uppercase tracking-wider text-on-surface-variant hover:text-on-surface transition-colors"
            >
              View Menu
            </button>
            <button
              onClick={onSubscribe}
              className="bg-primary-container text-on-primary-container font-headline font-bold text-xs px-5 py-2 rounded-full hover:scale-105 active:scale-95 transition-all shadow-xs"
            >
              Continue to Order →
            </button>
          </div>
        </div>
      </nav>

      {/* Main Container */}
      <main className="pt-24 px-6 max-w-7xl mx-auto">
        {/* Step Progress Tracker */}
        <div className="mb-10 pt-4">
          <div className="max-w-3xl mx-auto">
            <div className="flex items-center justify-between relative">
              <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-outline-variant/30 -translate-y-1/2 -z-1" />
              {STEPS.map((s) => {
                const isCompleted = activeStep > s.num;
                const isCurrent = activeStep === s.num;
                return (
                  <button
                    key={s.num}
                    onClick={() => setActiveStep(s.num)}
                    className="flex flex-col items-center group relative z-10 focus:outline-none"
                  >
                    <div className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                      isCompleted 
                        ? 'bg-emerald-600 text-white' 
                        : isCurrent 
                        ? 'bg-on-surface text-surface ring-4 ring-primary-container' 
                        : 'bg-surface-container border border-outline-variant text-on-surface-variant'
                    }`}>
                      {isCompleted ? '✓' : s.num}
                    </div>
                    <span className="mt-2 text-xs font-bold hidden sm:block text-on-surface">
                      {s.title}
                    </span>
                    <span className="text-[10px] text-on-surface-variant/70 hidden sm:block">
                      {s.subtitle}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Builder Two-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Main Configuration Panels */}
          <div className="lg:col-span-8 space-y-12">
            <AnimatePresence mode="wait">
              {/* STEP 1: GOAL */}
              {activeStep === 1 && (
                <motion.section
                  key="step1"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="space-y-6"
                >
                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-secondary block mb-1">Step 1 of 4</span>
                    <h2 className="text-2xl sm:text-4xl font-headline font-black text-on-surface">
                      What is your primary fitness goal?
                    </h2>
                    <p className="text-sm text-on-surface-variant mt-1">
                      Our chefs calibrate daily portions and protein ratios based on your selected target.
                    </p>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    {PRIMARY_GOALS.map((goal) => {
                      const isSelected = subscription.primaryGoalId === goal.id;
                      return (
                        <button
                          key={goal.id}
                          onClick={() => {
                            onUpdate({ primaryGoalId: goal.id });
                          }}
                          className={`p-5 rounded-2xl text-left border-2 transition-all flex flex-col justify-between ${
                            isSelected
                              ? 'border-primary bg-primary-container/20 shadow-md ring-2 ring-primary/20'
                              : 'border-outline-variant/30 bg-surface-container-low hover:border-outline-variant'
                          }`}
                        >
                          <div>
                            <div className="flex justify-between items-center mb-2">
                              <span className="text-xs font-bold uppercase tracking-wider text-secondary">
                                ~{goal.kcal} kcal
                              </span>
                              <div className={`w-5 h-5 rounded-full flex items-center justify-center border ${
                                isSelected ? 'bg-on-surface text-surface border-on-surface' : 'border-outline-variant'
                              }`}>
                                {isSelected && <span className="material-symbols-outlined text-xs font-black">check</span>}
                              </div>
                            </div>
                            <h3 className="text-lg font-headline font-bold text-on-surface">{goal.name}</h3>
                            <p className="text-xs text-on-surface-variant mt-1 leading-relaxed">{goal.description}</p>
                          </div>
                          <div className="mt-4 pt-2 border-t border-outline-variant/20 flex justify-between text-xs font-bold text-on-surface-variant">
                            <span>Protein</span>
                            <span className="text-on-surface">{goal.protein}</span>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  <div className="pt-4 flex justify-end">
                    <button
                      onClick={() => setActiveStep(2)}
                      className="bg-on-surface text-surface px-8 py-3.5 rounded-full font-headline font-bold text-sm hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
                    >
                      <span>Next: Select Meals</span>
                      <span className="material-symbols-outlined text-base">arrow_forward</span>
                    </button>
                  </div>
                </motion.section>
              )}

              {/* STEP 2: MEALS PER DAY */}
              {activeStep === 2 && (
                <motion.section
                  key="step2"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="space-y-6"
                >
                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-secondary block mb-1">Step 2 of 4</span>
                    <h2 className="text-2xl sm:text-4xl font-headline font-black text-on-surface">
                      Which meals should we prepare for you?
                    </h2>
                    <p className="text-sm text-on-surface-variant mt-1">
                      Choose which meals you'd like delivered daily. You can select any combination.
                    </p>
                  </div>

                  <div className="space-y-3">
                    {(['Breakfast', 'Lunch', 'Dinner'] as MealType[]).map((meal) => {
                      const isSelected = subscription.mealsPerDay.includes(meal);
                      return (
                        <button
                          key={meal}
                          onClick={() => toggleMeal(meal)}
                          className={`w-full p-5 rounded-2xl border-2 flex items-center justify-between transition-all ${
                            isSelected
                              ? 'border-primary bg-primary-container/20 shadow-xs'
                              : 'border-outline-variant/30 bg-surface-container-low hover:bg-surface-container'
                          }`}
                        >
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-xl bg-surface flex items-center justify-center border border-outline-variant/20">
                              <span className="material-symbols-outlined text-2xl text-on-surface">
                                {meal === 'Breakfast' ? 'breakfast_dining' : meal === 'Lunch' ? 'lunch_dining' : 'dinner_dining'}
                              </span>
                            </div>
                            <div className="text-left">
                              <h3 className="text-base font-headline font-bold text-on-surface">{meal}</h3>
                              <p className="text-xs text-on-surface-variant">
                                {meal === 'Breakfast' && 'Fresh high-protein morning start (7:30 - 8:30 AM delivery)'}
                                {meal === 'Lunch' && 'Wholesome balanced midday fuel for office or home'}
                                {meal === 'Dinner' && 'Light, clean recovery dinner to prevent evening bingeing'}
                              </p>
                            </div>
                          </div>

                          <div className={`w-6 h-6 rounded-full flex items-center justify-center border ${
                            isSelected ? 'bg-on-surface text-surface border-on-surface' : 'border-outline-variant bg-surface'
                          }`}>
                            {isSelected && <span className="material-symbols-outlined text-sm font-black">check</span>}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  <div className="pt-4 flex justify-between items-center">
                    <button
                      onClick={() => setActiveStep(1)}
                      className="text-xs font-bold uppercase tracking-wider text-on-surface-variant hover:text-on-surface"
                    >
                      ← Back
                    </button>
                    <button
                      onClick={() => setActiveStep(3)}
                      className="bg-on-surface text-surface px-8 py-3.5 rounded-full font-headline font-bold text-sm hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
                    >
                      <span>Next: Select Duration</span>
                      <span className="material-symbols-outlined text-base">arrow_forward</span>
                    </button>
                  </div>
                </motion.section>
              )}

              {/* STEP 3: DURATION */}
              {activeStep === 3 && (
                <motion.section
                  key="step3"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="space-y-6"
                >
                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-secondary block mb-1">Step 3 of 4</span>
                    <h2 className="text-2xl sm:text-4xl font-headline font-black text-on-surface">
                      How long would you like to try it?
                    </h2>
                    <p className="text-sm text-on-surface-variant mt-1">
                      Start small with our risk-free 3-day trial or kick off a full workweek habit.
                    </p>
                  </div>

                  <div className="grid sm:grid-cols-3 gap-4">
                    {PLAN_DURATIONS.map((dur) => {
                      const isSelected = subscription.durationId === dur.id;
                      const planRate = getPerMealRate(subscription.primaryGoalId, dur.id);
                      const price = Math.round(planRate * mealCount * dur.days);
                      const planPerDayCost = Math.round(planRate * mealCount);
                      return (
                        <button
                          key={dur.id}
                          onClick={() => onUpdate({ durationId: dur.id })}
                          className={`relative p-5 rounded-2xl text-left border-2 transition-all flex flex-col justify-between ${
                            isSelected
                              ? 'border-primary bg-primary-container/20 shadow-md ring-2 ring-primary/20'
                              : 'border-outline-variant/30 bg-surface-container-low hover:border-outline-variant'
                          }`}
                        >
                          {dur.badge && (
                            <span className="absolute -top-2.5 right-4 bg-on-surface text-surface text-[9px] font-black uppercase tracking-widest px-2.5 py-0.5 rounded-full shadow-xs">
                              {dur.badge}
                            </span>
                          )}
                          <div>
                            <span className="text-xs font-bold text-secondary uppercase tracking-wider block mb-1">
                              {dur.subtitle}
                            </span>
                            <h3 className="text-lg font-headline font-bold text-on-surface mb-2">{dur.name}</h3>
                            <p className="text-xs text-on-surface-variant">
                              {dur.days} delivery days · {mealCount * dur.days} total meals
                            </p>
                          </div>

                          <div className="mt-6 pt-3 border-t border-outline-variant/20">
                            <span className="text-2xl font-headline font-black text-on-surface block">
                              ₹{price}
                            </span>
                            <span className="text-[10px] text-on-surface-variant font-medium">
                              ₹{planPerDayCost}/day (₹{Math.round(planRate)}/meal)
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  <div className="pt-4 flex justify-between items-center">
                    <button
                      onClick={() => setActiveStep(2)}
                      className="text-xs font-bold uppercase tracking-wider text-on-surface-variant hover:text-on-surface"
                    >
                      ← Back
                    </button>
                    <button
                      onClick={() => setActiveStep(4)}
                      className="bg-on-surface text-surface px-8 py-3.5 rounded-full font-headline font-bold text-sm hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
                    >
                      <span>Next: Final Review</span>
                      <span className="material-symbols-outlined text-base">arrow_forward</span>
                    </button>
                  </div>
                </motion.section>
              )}

              {/* STEP 4: DIETARY PREFERENCE & REVIEW */}
              {activeStep === 4 && (
                <motion.section
                  key="step4"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="space-y-6"
                >
                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-secondary block mb-1">Step 4 of 4</span>
                    <h2 className="text-2xl sm:text-4xl font-headline font-black text-on-surface">
                      Dietary preference & final review
                    </h2>
                    <p className="text-sm text-on-surface-variant mt-1">
                      Choose vegetarian or non-vegetarian preparations.
                    </p>
                  </div>

                  {/* Dietary Selector */}
                  <div className="grid grid-cols-2 gap-4">
                    {(['Vegetarian', 'Non-Vegetarian'] as const).map((pref) => {
                      const isSelected = subscription.dietaryPreference === pref;
                      return (
                        <button
                          key={pref}
                          onClick={() => onUpdate({ dietaryPreference: pref })}
                          className={`p-5 rounded-2xl border-2 text-left transition-all ${
                            isSelected
                              ? 'border-primary bg-primary-container text-on-primary-container font-bold shadow-xs'
                              : 'border-outline-variant/30 bg-surface-container-low text-on-surface'
                          }`}
                        >
                          <div className="flex items-center gap-2 mb-1">
                            <span className={`w-3 h-3 rounded-full ${pref === 'Vegetarian' ? 'bg-emerald-600' : 'bg-amber-600'}`} />
                            <h3 className="text-base font-headline font-bold">{pref}</h3>
                          </div>
                          <p className="text-xs opacity-80">
                            {pref === 'Vegetarian' ? '100% plant & dairy proteins (Paneer, Tofu, Legumes)' : 'High quality lean chicken, eggs, and seafood'}
                          </p>
                        </button>
                      );
                    })}
                  </div>

                  {/* Complete Plan Summary Card */}
                  <div className="bg-surface-container-low rounded-2xl p-6 border border-outline-variant/20 space-y-4">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">
                      Your Customized Subscription
                    </h3>
                    <div className="grid sm:grid-cols-3 gap-4 text-xs">
                      <div>
                        <span className="text-on-surface-variant/70 block">Fitness Goal</span>
                        <span className="font-bold text-on-surface text-sm">{currentGoal.name}</span>
                        <span className="text-[10px] text-secondary font-semibold block">{currentGoal.protein} Protein</span>
                      </div>
                      <div>
                        <span className="text-on-surface-variant/70 block">Daily Meals</span>
                        <span className="font-bold text-on-surface text-sm">
                          {subscription.mealsPerDay.join(', ')}
                        </span>
                        <span className="text-[10px] text-on-surface-variant block">{mealCount} meals / day</span>
                      </div>
                      <div>
                        <span className="text-on-surface-variant/70 block">Duration & Prep</span>
                        <span className="font-bold text-on-surface text-sm">{currentDuration.name}</span>
                        <span className="text-[10px] text-emerald-600 font-semibold block">{subscription.dietaryPreference}</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 flex justify-between items-center">
                    <button
                      onClick={() => setActiveStep(3)}
                      className="text-xs font-bold uppercase tracking-wider text-on-surface-variant hover:text-on-surface"
                    >
                      ← Back
                    </button>
                    <button
                      onClick={onSubscribe}
                      className="bg-primary-container text-on-primary-container px-8 py-4 rounded-full font-headline font-bold text-base hover:scale-105 active:scale-95 transition-all shadow-md flex items-center gap-2"
                    >
                      <span>Proceed to Delivery Details</span>
                      <span className="material-symbols-outlined text-base">arrow_forward</span>
                    </button>
                  </div>
                </motion.section>
              )}
            </AnimatePresence>
          </div>

          {/* Sticky Summary Sidebar (Desktop) */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
            <div className="bg-[#0f172a] text-white rounded-3xl p-6 md:p-8 shadow-xl border border-white/10 space-y-6">
              <div className="border-b border-white/10 pb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1">
                  Live Plan Summary
                </span>
                <h3 className="text-xl font-headline font-bold text-white">{currentGoal.name} Plan</h3>
                <p className="text-xs text-slate-400">{currentDuration.name}</p>
              </div>

              <div className="space-y-3 text-xs">
                <div className="flex justify-between items-center text-slate-300">
                  <span>Selected Meals:</span>
                  <span className="font-bold text-white">{subscription.mealsPerDay.join(' + ')}</span>
                </div>
                <div className="flex justify-between items-center text-slate-300">
                  <span>Delivery Schedule:</span>
                  <span className="font-bold text-white">{days} delivery days</span>
                </div>
                <div className="flex justify-between items-center text-slate-300">
                  <span>Preference:</span>
                  <span className="font-bold text-white">{subscription.dietaryPreference}</span>
                </div>
                <div className="flex justify-between items-center text-slate-300">
                  <span>Doorstep Delivery:</span>
                  <span className="font-bold text-emerald-400">Included (Free)</span>
                </div>
              </div>

              <div className="border-t border-white/10 pt-4">
                <div className="flex justify-between items-baseline mb-1">
                  <span className="text-xs uppercase font-bold text-slate-400">Total Investment</span>
                  <span className="text-3xl font-headline font-black text-primary-fixed">
                    ₹{subscription.totalInvestment}
                  </span>
                </div>
                <p className="text-xs text-slate-400">
                  That's approximately ₹{perDayCost}/day (₹{Math.round(perMealRate)}/meal)
                </p>
              </div>

              <button
                onClick={onSubscribe}
                className="w-full bg-primary-container text-on-primary-container py-4 rounded-full font-headline font-bold text-base hover:scale-[1.02] active:scale-95 transition-all shadow-md flex items-center justify-center gap-2"
              >
                <span>Continue to Checkout</span>
                <span className="material-symbols-outlined text-base">arrow_forward</span>
              </button>

              <div className="text-[11px] text-center text-slate-400 font-medium">
                🔒 No credit card required upfront · Verified upon confirmation
              </div>
            </div>
          </aside>
        </div>
      </main>

      {/* Sticky Mobile Price Bar (<12% Viewport Height) */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#0f172a] border-t border-white/10 px-4 py-2.5 flex items-center justify-between gap-3 shadow-xl">
        <div className="min-w-0">
          <span className="text-[10px] text-slate-400 uppercase tracking-wider font-bold block truncate">
            {currentGoal.name} · {currentDuration.name}
          </span>
          <span className="text-base font-black font-headline text-primary-fixed truncate">
            ₹{subscription.totalInvestment}
          </span>
        </div>

        <button
          onClick={onSubscribe}
          className="bg-primary-container text-on-primary-container py-2.5 px-5 rounded-full font-headline font-bold text-xs hover:scale-105 active:scale-95 transition-all shadow-md whitespace-nowrap"
        >
          Continue →
        </button>
      </div>
    </div>
  );
}
