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

const MEAL_META: Record<MealType, { icon: string; desc: string; image: string }> = {
  Breakfast: {
    icon: 'breakfast_dining',
    desc: 'Fresh high-protein morning start (7:30 – 8:30 AM delivery)',
    image: '/assets/menu/01-moong-keema-dosa.jpg',
  },
  Lunch: {
    icon: 'lunch_dining',
    desc: 'Wholesome balanced midday fuel for office or home',
    image: '/assets/menu/06-mexican-rice-bowl.jpg',
  },
  Dinner: {
    icon: 'dinner_dining',
    desc: 'Light, clean recovery dinner to prevent evening cravings',
    image: '/assets/menu/12-tacos.jpg',
  },
};

export default function BuilderScreen({
  subscription,
  onUpdate,
  onSubscribe,
  onBackHome,
  onViewMenu,
}: BuilderScreenProps) {
  const [activeStep, setActiveStep] = useState<number>(1);

  const toggleMeal = (meal: MealType) => {
    const next = subscription.mealsPerDay.includes(meal)
      ? subscription.mealsPerDay.filter((m) => m !== meal)
      : [...subscription.mealsPerDay, meal];
    if (next.length > 0) onUpdate({ mealsPerDay: next });
  };

  const currentDuration: PlanDuration =
    PLAN_DURATIONS.find((d) => d.id === subscription.durationId) || PLAN_DURATIONS[1];
  const currentGoal: PrimaryGoal =
    PRIMARY_GOALS.find((g) => g.id === subscription.primaryGoalId) || PRIMARY_GOALS[0];

  const days = currentDuration.days;
  const mealCount = subscription.mealsPerDay.length;
  const perMealRate = getPerMealRate(subscription.primaryGoalId, subscription.durationId);
  const perDayCost = Math.round(perMealRate * mealCount);

  const STEPS = [
    { num: 1, code: '01', title: 'Your Goal', subtitle: currentGoal.name },
    { num: 2, code: '02', title: 'Meals / Day', subtitle: `${mealCount} selected` },
    { num: 3, code: '03', title: 'Duration', subtitle: currentDuration.name },
    { num: 4, code: '04', title: 'Review & Order', subtitle: `₹${subscription.totalInvestment}` },
  ];

  return (
    <div className="bg-surface text-on-surface font-body min-h-screen flex flex-col pb-24 lg:pb-16 antialiased selection:bg-primary selection:text-on-primary">
      {/* Dark Architectural Top Header */}
      <header className="sticky top-0 z-50 border-b border-obsidian-border bg-obsidian/95 text-on-obsidian backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 py-4 gap-4">
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onBackHome}
              className="h-9 w-9 rounded-full border border-obsidian-border bg-obsidian-elevated flex items-center justify-center text-on-obsidian hover:border-primary hover:text-primary transition-colors cursor-pointer"
              title="Back to Home"
              aria-label="Back to Home"
            >
              <span className="material-symbols-outlined text-lg" aria-hidden="true">
                arrow_back
              </span>
            </button>
            <button
              type="button"
              onClick={onBackHome}
              className="font-display text-2xl font-bold tracking-tight text-on-obsidian flex items-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <span className="inline-block h-3 w-3 rounded-full bg-primary" />
              <span>Fitopus</span>
            </button>
          </div>

          <div className="flex items-center gap-3 sm:gap-5 shrink-0">
            <button
              type="button"
              onClick={onViewMenu}
              className="font-label text-xs uppercase tracking-wider text-on-obsidian-muted hover:text-primary transition-colors whitespace-nowrap cursor-pointer"
            >
              View Menu
            </button>
            <button
              type="button"
              onClick={onSubscribe}
              className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 sm:px-5 py-2 text-on-primary font-body text-xs sm:text-sm font-bold hover:bg-surface hover:text-on-surface transition-colors active:scale-95 whitespace-nowrap cursor-pointer"
            >
              <span>Checkout</span>
              <span className="material-symbols-outlined text-sm" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Architectural Dark Step Bar */}
      <div className="bg-obsidian text-on-obsidian border-b border-obsidian-border">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-5">
          <div className="grid grid-cols-4 gap-2 sm:gap-4 max-w-3xl">
            {STEPS.map((s) => {
              const isCompleted = activeStep > s.num;
              const isCurrent = activeStep === s.num;
              return (
                <button
                  key={s.num}
                  type="button"
                  onClick={() => setActiveStep(s.num)}
                  className={`flex flex-col items-start rounded-xl border p-2.5 sm:p-3.5 text-left transition-all cursor-pointer ${
                    isCurrent
                      ? 'border-primary bg-obsidian-elevated'
                      : isCompleted
                      ? 'border-obsidian-border bg-obsidian-elevated/60 hover:border-primary/50'
                      : 'border-obsidian-border/60 bg-transparent hover:border-obsidian-border'
                  }`}
                >
                  <div className="flex items-center justify-between w-full mb-1">
                    <span
                      className={`font-label text-[11px] font-semibold tabular-nums ${
                        isCurrent ? 'text-primary' : isCompleted ? 'text-secondary-container' : 'text-on-obsidian-muted'
                      }`}
                    >
                      {s.code}
                    </span>
                    {isCompleted && (
                      <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-primary text-on-primary">
                        <span className="material-symbols-outlined text-[11px] font-bold" aria-hidden="true">
                          check
                        </span>
                      </span>
                    )}
                  </div>
                  <span className="font-headline text-xs sm:text-sm font-bold text-on-obsidian truncate w-full">
                    {s.title}
                  </span>
                  <span className="font-label text-[10px] text-on-obsidian-muted truncate w-full hidden sm:block mt-0.5 tabular-nums">
                    {s.subtitle}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Workspace */}
      <main className="flex-1 mx-auto w-full max-w-7xl px-5 sm:px-8 pt-10 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Main Configuration Panels */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              {/* STEP 1: GOAL */}
              {activeStep === 1 && (
                <motion.section
                  key="step1"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.22 }}
                  className="space-y-6"
                >
                  <div className="border-b border-outline-variant pb-5">
                    <span className="font-label text-xs font-medium uppercase tracking-wider text-secondary block mb-1.5">
                      Step 01 of 04 · Goal Calibration
                    </span>
                    <h1 className="font-headline text-3xl sm:text-4xl font-extrabold tracking-tight text-on-surface">
                      What is your primary fitness goal?
                    </h1>
                    <p className="font-body text-sm sm:text-[15px] text-on-surface-variant mt-1.5">
                      Our chefs calibrate daily portions and protein ratios based on your selected target.
                    </p>
                  </div>

                  <div className="grid sm:grid-cols-3 gap-4">
                    {PRIMARY_GOALS.map((goal) => {
                      const isSelected = subscription.primaryGoalId === goal.id;
                      const bestRate = getPerMealRate(goal.id, '2week');
                      return (
                        <button
                          key={goal.id}
                          type="button"
                          onClick={() => onUpdate({ primaryGoalId: goal.id })}
                          className={`group rounded-3xl overflow-hidden text-left border-2 transition-all flex flex-col justify-between cursor-pointer ${
                            isSelected
                              ? 'border-obsidian bg-surface-container-lowest shadow-md ring-2 ring-primary'
                              : 'border-outline-variant bg-surface-container-lowest hover:border-obsidian/50'
                          }`}
                        >
                          <div>
                            <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-container">
                              <img
                                src={goal.imageUrl}
                                alt={goal.name}
                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                              />
                              <div className="absolute top-2.5 right-2.5">
                                <div
                                  className={`h-6 w-6 rounded-full flex items-center justify-center border transition-colors ${
                                    isSelected
                                      ? 'bg-primary text-on-primary border-obsidian'
                                      : 'bg-obsidian/70 text-on-obsidian border-obsidian-border'
                                  }`}
                                >
                                  {isSelected && (
                                    <span className="material-symbols-outlined text-sm font-bold" aria-hidden="true">
                                      check
                                    </span>
                                  )}
                                </div>
                              </div>
                              <span className="absolute bottom-2.5 left-2.5 rounded bg-obsidian/90 px-2.5 py-0.5 font-label text-[11px] font-semibold text-primary tabular-nums">
                                From ₹{bestRate}/meal
                              </span>
                            </div>

                            <div className="p-5">
                              <span className="font-label text-[11px] uppercase tracking-wider text-secondary block mb-1 tabular-nums">
                                ~{goal.kcal} kcal / day
                              </span>
                              <h2 className="font-headline text-xl font-bold text-on-surface">{goal.name}</h2>
                              <p className="font-body text-xs leading-5 text-on-surface-variant mt-1.5">
                                {goal.description}
                              </p>
                            </div>
                          </div>

                          <div className="mx-5 mb-5 pt-3 border-t border-outline-variant/60 flex justify-between items-center font-label text-[11px]">
                            <span className="text-on-surface-variant uppercase">Protein</span>
                            <span className="font-semibold text-on-surface tabular-nums">{goal.protein}</span>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  <div className="pt-4 flex justify-center sm:justify-end">
                    <button
                      type="button"
                      onClick={() => setActiveStep(2)}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-obsidian px-8 py-4 text-on-obsidian font-body text-sm font-bold hover:bg-primary hover:text-on-primary transition-colors active:scale-95 cursor-pointer"
                    >
                      <span>Next: Select Meals</span>
                      <span className="material-symbols-outlined text-base" aria-hidden="true">
                        arrow_forward
                      </span>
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
                  transition={{ duration: 0.22 }}
                  className="space-y-6"
                >
                  <div className="border-b border-outline-variant pb-5">
                    <span className="font-label text-xs font-medium uppercase tracking-wider text-secondary block mb-1.5">
                      Step 02 of 04 · Daily Cadence
                    </span>
                    <h1 className="font-headline text-3xl sm:text-4xl font-extrabold tracking-tight text-on-surface">
                      Which meals should we prepare for you?
                    </h1>
                    <p className="font-body text-sm sm:text-[15px] text-on-surface-variant mt-1.5">
                      Select any combination of daily meals. At least 1 meal must remain selected.
                    </p>
                  </div>

                  <div className="space-y-3.5">
                    {(['Breakfast', 'Lunch', 'Dinner'] as MealType[]).map((meal) => {
                      const isSelected = subscription.mealsPerDay.includes(meal);
                      const meta = MEAL_META[meal];
                      return (
                        <button
                          key={meal}
                          type="button"
                          onClick={() => toggleMeal(meal)}
                          className={`w-full p-4 sm:p-5 rounded-3xl border-2 flex items-center justify-between gap-4 transition-all cursor-pointer ${
                            isSelected
                              ? 'border-obsidian bg-surface-container-lowest shadow-sm ring-2 ring-primary'
                              : 'border-outline-variant bg-surface-container-lowest hover:border-obsidian/40'
                          }`}
                        >
                          <div className="flex items-center gap-4 min-w-0">
                            <div className="h-16 w-20 sm:h-18 sm:w-24 rounded-2xl overflow-hidden bg-surface-container shrink-0 border border-outline-variant">
                              <img
                                src={meta.image}
                                alt={meal}
                                className="h-full w-full object-cover"
                              />
                            </div>
                            <div className="text-left min-w-0">
                              <div className="flex items-center gap-2">
                                <span className="material-symbols-outlined text-lg text-secondary" aria-hidden="true">
                                  {meta.icon}
                                </span>
                                <h2 className="font-headline text-lg sm:text-xl font-bold text-on-surface">
                                  {meal}
                                </h2>
                              </div>
                              <p className="font-body text-xs sm:text-sm text-on-surface-variant mt-1">
                                {meta.desc}
                              </p>
                            </div>
                          </div>

                          <div
                            className={`h-7 w-7 rounded-full flex items-center justify-center border-2 shrink-0 transition-colors ${
                              isSelected
                                ? 'bg-primary text-on-primary border-obsidian'
                                : 'border-outline-variant bg-surface'
                            }`}
                          >
                            {isSelected && (
                              <span className="material-symbols-outlined text-sm font-bold" aria-hidden="true">
                                check
                              </span>
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  <div className="pt-4 flex flex-col-reverse sm:flex-row justify-between items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setActiveStep(1)}
                      className="font-label text-xs uppercase tracking-wider text-on-surface-variant hover:text-on-surface py-2 cursor-pointer"
                    >
                      ← Back to Goal
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveStep(3)}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-obsidian px-8 py-4 text-on-obsidian font-body text-sm font-bold hover:bg-primary hover:text-on-primary transition-colors active:scale-95 cursor-pointer"
                    >
                      <span>Next: Select Duration</span>
                      <span className="material-symbols-outlined text-base" aria-hidden="true">
                        arrow_forward
                      </span>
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
                  transition={{ duration: 0.22 }}
                  className="space-y-6"
                >
                  <div className="border-b border-outline-variant pb-5">
                    <span className="font-label text-xs font-medium uppercase tracking-wider text-secondary block mb-1.5">
                      Step 03 of 04 · Subscription Window
                    </span>
                    <h1 className="font-headline text-3xl sm:text-4xl font-extrabold tracking-tight text-on-surface">
                      How long would you like to try it?
                    </h1>
                    <p className="font-body text-sm sm:text-[15px] text-on-surface-variant mt-1.5">
                      Start with a risk-free 3-day trial or lock in a Mon–Fri workweek rhythm. Same price for Veg &amp; Non-Veg.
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
                          type="button"
                          onClick={() => onUpdate({ durationId: dur.id })}
                          className={`relative p-6 rounded-3xl text-left border-2 transition-all flex flex-col justify-between cursor-pointer ${
                            isSelected
                              ? 'border-obsidian bg-surface-container-lowest shadow-md ring-2 ring-primary'
                              : 'border-outline-variant bg-surface-container-lowest hover:border-obsidian/40'
                          }`}
                        >
                          {dur.badge && (
                            <span className="inline-flex self-start rounded-full bg-primary px-3 py-0.5 font-label text-[10px] font-semibold uppercase tracking-wider text-on-primary mb-3">
                              {dur.badge}
                            </span>
                          )}
                          <div>
                            <span className="font-label text-[11px] font-medium text-secondary uppercase tracking-wider block mb-1">
                              {dur.subtitle}
                            </span>
                            <h2 className="font-headline text-xl font-bold text-on-surface mb-2">
                              {dur.name}
                            </h2>
                            <p className="font-body text-xs text-on-surface-variant tabular-nums">
                              {dur.days} delivery days · {mealCount * dur.days} total meals
                            </p>
                          </div>

                          <div className="mt-6 pt-4 border-t border-outline-variant/60">
                            <span className="font-display text-3xl font-extrabold text-on-surface block tabular-nums">
                              ₹{price}
                            </span>
                            <span className="font-label text-[11px] text-on-surface-variant block mt-1 tabular-nums">
                              ₹{planPerDayCost}/day · ₹{Math.round(planRate)}/meal
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  <div className="pt-4 flex flex-col-reverse sm:flex-row justify-between items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setActiveStep(2)}
                      className="font-label text-xs uppercase tracking-wider text-on-surface-variant hover:text-on-surface py-2 cursor-pointer"
                    >
                      ← Back to Meals
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveStep(4)}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-obsidian px-8 py-4 text-on-obsidian font-body text-sm font-bold hover:bg-primary hover:text-on-primary transition-colors active:scale-95 cursor-pointer"
                    >
                      <span>Next: Dietary &amp; Review</span>
                      <span className="material-symbols-outlined text-base" aria-hidden="true">
                        arrow_forward
                      </span>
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
                  transition={{ duration: 0.22 }}
                  className="space-y-6"
                >
                  <div className="border-b border-outline-variant pb-5">
                    <span className="font-label text-xs font-medium uppercase tracking-wider text-secondary block mb-1.5">
                      Step 04 of 04 · Preference &amp; Review
                    </span>
                    <h1 className="font-headline text-3xl sm:text-4xl font-extrabold tracking-tight text-on-surface">
                      Dietary preference &amp; final review
                    </h1>
                    <p className="font-body text-sm sm:text-[15px] text-on-surface-variant mt-1.5">
                      Choose Vegetarian or Non-Vegetarian preparations—pricing stays identical either way.
                    </p>
                  </div>

                  {/* Dietary Selector */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    {(['Vegetarian', 'Non-Vegetarian'] as const).map((pref) => {
                      const isSelected = subscription.dietaryPreference === pref;
                      return (
                        <button
                          key={pref}
                          type="button"
                          onClick={() => onUpdate({ dietaryPreference: pref })}
                          className={`p-6 rounded-3xl border-2 text-left transition-all cursor-pointer ${
                            isSelected
                              ? 'border-obsidian bg-primary text-on-primary shadow-sm'
                              : 'border-outline-variant bg-surface-container-lowest text-on-surface hover:border-obsidian/40'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 mb-2">
                            <div className="flex items-center gap-2">
                              <span
                                className={`h-3 w-3 rounded-full ${
                                  pref === 'Vegetarian' ? 'bg-secondary' : 'bg-obsidian'
                                }`}
                              />
                              <h2 className="font-headline text-xl font-bold">{pref}</h2>
                            </div>
                            <span
                              className={`font-label text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                                isSelected
                                  ? 'bg-obsidian text-primary'
                                  : 'bg-surface-container-low text-on-surface-variant'
                              }`}
                            >
                              Same Price
                            </span>
                          </div>
                          <p className={`font-body text-xs leading-5 ${isSelected ? 'text-on-primary/85' : 'text-on-surface-variant'}`}>
                            {pref === 'Vegetarian'
                              ? '100% plant & dairy proteins (Paneer, Tofu, Sprouts, Legumes) prepared in a segregated vegetarian line.'
                              : 'High-quality lean chicken, eggs, and protein-balanced chef bowls with full macro precision.'}
                          </p>
                        </button>
                      );
                    })}
                  </div>

                  {/* Complete Plan Summary Card */}
                  <div className="rounded-3xl bg-surface-container-lowest p-6 border border-outline-variant space-y-4">
                    <h3 className="font-label text-xs font-semibold uppercase tracking-wider text-secondary">
                      Your Customized Subscription
                    </h3>
                    <div className="grid sm:grid-cols-3 gap-4 text-xs">
                      <div className="rounded-2xl bg-surface p-4 border border-outline-variant/60">
                        <span className="font-label text-[10px] uppercase tracking-wider text-on-surface-variant block">
                          Fitness Goal
                        </span>
                        <span className="font-headline font-bold text-on-surface text-base block mt-1">
                          {currentGoal.name}
                        </span>
                        <span className="font-label text-[11px] text-secondary block mt-0.5 tabular-nums">
                          {currentGoal.protein} Protein
                        </span>
                      </div>
                      <div className="rounded-2xl bg-surface p-4 border border-outline-variant/60">
                        <span className="font-label text-[10px] uppercase tracking-wider text-on-surface-variant block">
                          Daily Meals
                        </span>
                        <span className="font-headline font-bold text-on-surface text-base block mt-1">
                          {subscription.mealsPerDay.join(', ')}
                        </span>
                        <span className="font-label text-[11px] text-on-surface-variant block mt-0.5 tabular-nums">
                          {mealCount} meals / day
                        </span>
                      </div>
                      <div className="rounded-2xl bg-surface p-4 border border-outline-variant/60">
                        <span className="font-label text-[10px] uppercase tracking-wider text-on-surface-variant block">
                          Duration &amp; Prep
                        </span>
                        <span className="font-headline font-bold text-on-surface text-base block mt-1">
                          {currentDuration.name}
                        </span>
                        <span className="font-label text-[11px] text-secondary font-semibold block mt-0.5">
                          {subscription.dietaryPreference}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 flex flex-col-reverse sm:flex-row justify-between items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setActiveStep(3)}
                      className="font-label text-xs uppercase tracking-wider text-on-surface-variant hover:text-on-surface py-2 cursor-pointer"
                    >
                      ← Back to Duration
                    </button>
                    <button
                      type="button"
                      onClick={onSubscribe}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 text-on-primary font-body text-sm font-bold hover:bg-obsidian hover:text-on-obsidian transition-colors active:scale-95 cursor-pointer"
                    >
                      <span>Proceed to Delivery Details</span>
                      <span className="material-symbols-outlined text-base" aria-hidden="true">
                        arrow_forward
                      </span>
                    </button>
                  </div>
                </motion.section>
              )}
            </AnimatePresence>
          </div>

          {/* Sticky Obsidian Summary Sidebar (Desktop) */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24">
            <div className="rounded-3xl bg-obsidian text-on-obsidian border border-obsidian-border p-6 md:p-8 space-y-6">
              <div className="border-b border-obsidian-border pb-5">
                <span className="font-label text-xs uppercase tracking-wider text-primary block mb-1.5">
                  Live Plan Summary
                </span>
                <h2 className="font-headline text-2xl font-bold text-on-obsidian">
                  {currentGoal.name} Plan
                </h2>
                <p className="font-label text-xs text-on-obsidian-muted mt-1">{currentDuration.name}</p>
              </div>

              <div className="space-y-3 text-xs">
                <div className="flex justify-between items-center gap-3">
                  <span className="text-on-obsidian-muted">Selected Meals</span>
                  <span className="font-bold text-on-obsidian text-right">
                    {subscription.mealsPerDay.join(' + ')}
                  </span>
                </div>
                <div className="flex justify-between items-center gap-3">
                  <span className="text-on-obsidian-muted">Delivery Schedule</span>
                  <span className="font-bold text-on-obsidian tabular-nums">{days} delivery days</span>
                </div>
                <div className="flex justify-between items-center gap-3">
                  <span className="text-on-obsidian-muted">Total Meals</span>
                  <span className="font-bold text-on-obsidian tabular-nums">
                    {mealCount * days} meals
                  </span>
                </div>
                <div className="flex justify-between items-center gap-3">
                  <span className="text-on-obsidian-muted">Preference</span>
                  <span className="font-bold text-on-obsidian">{subscription.dietaryPreference}</span>
                </div>
                <div className="flex justify-between items-center gap-3">
                  <span className="text-on-obsidian-muted">Doorstep Delivery</span>
                  <span className="font-label text-[11px] font-semibold uppercase text-primary">
                    Included Free
                  </span>
                </div>
              </div>

              <div className="border-t border-obsidian-border pt-5">
                <div className="flex justify-between items-baseline mb-1.5">
                  <span className="font-label text-xs uppercase tracking-wider text-on-obsidian-muted">
                    Total Investment
                  </span>
                  <span className="font-display text-4xl font-extrabold text-primary tabular-nums">
                    ₹{subscription.totalInvestment}
                  </span>
                </div>
                <p className="font-label text-[11px] text-on-obsidian-muted tabular-nums">
                  ≈ ₹{perDayCost}/day · ₹{Math.round(perMealRate)}/meal
                </p>
              </div>

              <button
                type="button"
                onClick={onSubscribe}
                className="w-full rounded-full bg-primary text-on-primary py-4 px-6 font-body text-sm font-bold hover:bg-surface hover:text-on-surface transition-colors active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Continue to Checkout</span>
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  arrow_forward
                </span>
              </button>

              <p className="font-label text-[11px] text-center text-on-obsidian-muted leading-5">
                No upfront card required · Verified via WhatsApp
              </p>
            </div>
          </aside>
        </div>
      </main>

      {/* Compact Sticky Mobile Price Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-obsidian border-t border-obsidian-border px-4 py-3 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <span className="font-label text-[10px] text-on-obsidian-muted uppercase tracking-wider block truncate">
            {currentGoal.name} · {currentDuration.name}
          </span>
          <span className="font-display text-lg font-extrabold text-primary tabular-nums block leading-tight">
            ₹{subscription.totalInvestment}
          </span>
        </div>

        <button
          type="button"
          onClick={onSubscribe}
          className="rounded-full bg-primary text-on-primary py-2.5 px-5 font-body text-xs font-bold hover:bg-surface hover:text-on-surface transition-colors active:scale-95 whitespace-nowrap shrink-0 cursor-pointer"
        >
          Continue →
        </button>
      </div>
    </div>
  );
}
