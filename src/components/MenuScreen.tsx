import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { RotateCcw, UtensilsCrossed } from 'lucide-react';
import { MealType } from '../types';
import { SEASON_01_MENU, SeasonMenuDish, getDietLabel } from '../data/menu';
import { WHATSAPP_DISPLAY, WHATSAPP_PHONE } from '../data/microgreens';

interface MenuScreenProps {
  onBack: () => void;
  onSelectPlan: () => void;
}

type MealFilter = 'All' | MealType;
type DietFilter = 'All' | 'Veg' | 'Non-Veg';

function DishImage({ src, alt, number }: { src: string; alt: string; number: string }) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className="w-full h-full bg-surface-container flex flex-col items-center justify-center p-6 text-center select-none">
        <UtensilsCrossed className="w-7 h-7 text-on-surface/40 mb-2" />
        <span className="font-headline text-base font-bold text-on-surface">{alt}</span>
        <span className="font-label text-xs text-on-surface-variant mt-1 tabular-nums">Dish {number}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className="w-full h-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
    />
  );
}

interface MenuDishCardProps {
  dish: SeasonMenuDish;
  index: number;
  onSelectPlan: () => void;
}

const MenuDishCard: React.FC<MenuDishCardProps> = ({ dish, index, onSelectPlan }) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.32, delay: Math.min(index * 0.03, 0.24), ease: [0.16, 1, 0.3, 1] }}
      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-outline-variant bg-surface-container-lowest transition-transform duration-300 hover:-translate-y-1"
    >
      {/* Full-bleed Dish Photograph with Primary Yellow Mono Index Badge */}
      <div
        onClick={onSelectPlan}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelectPlan();
          }
        }}
        className="relative aspect-[16/10] w-full overflow-hidden bg-surface-container cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-obsidian"
      >
        <DishImage src={dish.image} alt={dish.title} number={dish.number} />

        <span className="absolute top-3 left-3 inline-flex items-center justify-center rounded bg-primary px-2.5 py-1 font-label text-xs font-semibold text-on-primary tabular-nums select-none">
          {dish.number}
        </span>
      </div>

      {/* Obsidian Split Macro Readout Bar */}
      <div className="grid grid-cols-2 bg-obsidian text-on-obsidian">
        <div className="py-3 px-4 text-center border-r border-obsidian-border">
          <div className="font-label text-sm font-semibold text-primary leading-tight tabular-nums">
            ≈{dish.kcal}
          </div>
          <div className="font-label text-[10px] tracking-wider text-on-obsidian-muted uppercase mt-0.5">
            KCAL
          </div>
        </div>
        <div className="py-3 px-4 text-center">
          <div className="font-label text-sm font-semibold text-on-obsidian leading-tight tabular-nums">
            ≈{dish.proteinGrams}g
          </div>
          <div className="font-label text-[10px] tracking-wider text-on-obsidian-muted uppercase mt-0.5">
            PROTEIN
          </div>
        </div>
      </div>

      {/* Card Body & Footer */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-headline font-bold text-xl text-on-surface leading-snug tracking-tight">
            {dish.title}
          </h3>
          {dish.subtitle && (
            <p className="font-body text-sm text-on-surface-variant mt-1.5 leading-relaxed">
              {dish.subtitle}
            </p>
          )}
        </div>

        <div className="mt-4 pt-3.5 border-t border-outline-variant/60 flex items-center justify-between gap-3">
          <span className="font-label text-[11px] font-medium tracking-wider text-secondary uppercase">
            {dish.category} · {getDietLabel(dish.diet)}
          </span>
          <button
            type="button"
            onClick={onSelectPlan}
            className="font-body text-xs font-bold text-on-surface hover:text-secondary transition-colors inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Include</span>
            <span className="material-symbols-outlined text-sm transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true">
              arrow_forward
            </span>
          </button>
        </div>
      </div>
    </motion.article>
  );
};

export default function MenuScreen({ onBack, onSelectPlan }: MenuScreenProps) {
  const [mealFilter, setMealFilter] = useState<MealFilter>('All');
  const [dietFilter, setDietFilter] = useState<DietFilter>('All');

  const filteredDishes = SEASON_01_MENU.filter((dish) => {
    const matchesMeal = mealFilter === 'All' || dish.category === mealFilter;
    const matchesDiet =
      dietFilter === 'All'
        ? true
        : dietFilter === 'Veg'
        ? dish.diet === 'veg' || dish.diet === 'both'
        : dish.diet === 'non-veg' || dish.diet === 'both';
    return matchesMeal && matchesDiet;
  });

  const handleNavFilter = (category: MealFilter) => {
    setMealFilter(category);
    const catalogEl = document.getElementById('season-menu-catalog');
    if (catalogEl) {
      catalogEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const resetFilters = () => {
    setMealFilter('All');
    setDietFilter('All');
  };

  const whatsappUrl = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(
    'Hello Fitopus! I just explored the Season 01 Menu and would like to know more about starting a meal plan.'
  )}`;

  const firstNumber = filteredDishes[0]?.number ?? '00';
  const lastNumber = filteredDishes[filteredDishes.length - 1]?.number ?? '00';

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body antialiased selection:bg-primary selection:text-on-primary">
      {/* Dark Architectural Navigation */}
      <header className="sticky top-0 z-50 border-b border-obsidian-border bg-obsidian/95 text-on-obsidian backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 py-4 gap-4">
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onBack}
              aria-label="Back to Home"
              className="h-9 w-9 rounded-full border border-obsidian-border bg-obsidian-elevated flex items-center justify-center text-on-obsidian hover:border-primary hover:text-primary transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-lg" aria-hidden="true">
                arrow_back
              </span>
            </button>
            <button
              type="button"
              onClick={onBack}
              className="font-display text-2xl font-bold tracking-tight text-on-obsidian flex items-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <span className="inline-block h-3 w-3 rounded-full bg-primary" />
              <span>Fitopus</span>
            </button>
          </div>

          <nav className="hidden md:flex items-center gap-8" aria-label="Meal Categories">
            {(['All', 'Breakfast', 'Lunch', 'Dinner'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => handleNavFilter(tab)}
                className={`font-body text-sm font-bold pb-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  mealFilter === tab
                    ? 'text-primary border-primary'
                    : 'text-on-obsidian-muted border-transparent hover:text-on-obsidian'
                }`}
              >
                {tab === 'All' ? 'Full Menu' : tab}
              </button>
            ))}
          </nav>

          <div className="shrink-0">
            <button
              type="button"
              onClick={onSelectPlan}
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-primary px-5 sm:px-6 py-2 text-on-primary transition-colors hover:bg-surface hover:text-on-surface active:scale-95 whitespace-nowrap cursor-pointer"
            >
              <span className="font-body text-sm font-bold">Start a plan</span>
              <span className="material-symbols-outlined text-base" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Bold Obsidian Masthead */}
      <section className="bg-obsidian text-on-obsidian border-b border-obsidian-border py-12 md:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end"
          >
            <div className="md:col-span-8 space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center rounded-full bg-primary px-4 py-1 font-label text-xs font-semibold tracking-wider text-on-primary uppercase">
                  Season 01 · 12 Dishes
                </span>
                <span className="inline-flex items-center rounded-full border border-obsidian-border bg-obsidian-elevated px-4 py-1 font-label text-xs text-on-obsidian-muted uppercase tracking-wider">
                  New Dishes Added Weekly
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl md:text-[64px] md:leading-[68px] md:tracking-[-2px] font-extrabold text-on-obsidian [text-wrap:balance]">
                The Season 01 <span className="text-primary">Menu.</span>
              </h1>

              <p className="font-body text-base sm:text-lg leading-7 text-on-obsidian-muted max-w-2xl">
                Macro-calculated, high-protein meals cooked fresh every morning in Bengaluru. Honest seasoning, weighed portions, and the exact same price for Vegetarian and Non-Vegetarian subscriptions.
              </p>
            </div>

            <div className="md:col-span-4 grid grid-cols-2 gap-4 border-t md:border-t-0 md:border-l border-obsidian-border pt-6 md:pt-0 md:pl-8">
              <div>
                <div className="font-display text-3xl font-extrabold text-primary tabular-nums">12</div>
                <div className="font-label text-xs text-on-obsidian-muted uppercase tracking-wider mt-1">
                  Chef Dishes
                </div>
              </div>
              <div>
                <div className="font-display text-3xl font-extrabold text-on-obsidian tabular-nums">27–40g</div>
                <div className="font-label text-xs text-on-obsidian-muted uppercase tracking-wider mt-1">
                  Protein / Bowl
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Catalog Workspace */}
      <main id="season-menu-catalog" className="flex-1 mx-auto w-full max-w-7xl px-5 sm:px-8 py-12 md:py-16">
        {/* Section Header Rule */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-5 border-b-2 border-obsidian">
          <h2 className="font-headline text-3xl sm:text-4xl font-extrabold text-on-surface tracking-tight">
            All Signature Plates
          </h2>
          <div className="flex items-center gap-3 font-label text-xs font-medium tracking-wider text-on-surface-variant uppercase tabular-nums">
            <span>Fitopus · Season 01</span>
            <span aria-hidden="true">·</span>
            <span className="text-secondary font-semibold">
              {filteredDishes.length} {filteredDishes.length === 1 ? 'Dish' : 'Dishes'}
            </span>
          </div>
        </div>

        {/* Interactive Filter Toolbar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 py-6 mb-8 border-b border-outline-variant">
          {/* Meal-Time Tabs */}
          <div
            role="tablist"
            aria-label="Filter dishes by meal time"
            className="flex items-center gap-1 rounded-full border border-outline-variant bg-surface-container-lowest p-1 overflow-x-auto"
          >
            {(['All', 'Breakfast', 'Lunch', 'Dinner'] as const).map((tab) => {
              const isActive = mealFilter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setMealFilter(tab)}
                  className={`px-4 py-2 rounded-full font-label text-xs font-medium tracking-wider uppercase transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-obsidian text-on-obsidian'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {tab === 'All' ? 'All Meals' : tab}
                </button>
              );
            })}
          </div>

          {/* Dietary Segmented Control */}
          <div className="flex flex-wrap items-center justify-between md:justify-end gap-4">
            <span className="font-label text-xs text-secondary uppercase tracking-wider hidden sm:inline">
              Same price Veg &amp; Non-Veg
            </span>
            <div
              role="group"
              aria-label="Filter dishes by dietary preference"
              className="flex items-center gap-1 rounded-full border border-outline-variant bg-surface-container-lowest p-1"
            >
              {(['All', 'Veg', 'Non-Veg'] as const).map((diet) => {
                const isActive = dietFilter === diet;
                return (
                  <button
                    key={diet}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setDietFilter(diet)}
                    className={`px-4 py-2 rounded-full font-label text-xs font-semibold tracking-wider uppercase transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-primary text-on-primary'
                        : 'text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    {diet === 'All' ? 'All Diets' : diet}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Dish Catalog Grid */}
        <AnimatePresence mode="wait">
          {filteredDishes.length > 0 ? (
            <motion.div
              key={`${mealFilter}-${dietFilter}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch"
            >
              {filteredDishes.map((dish, idx) => (
                <MenuDishCard
                  key={dish.id}
                  dish={dish}
                  index={idx}
                  onSelectPlan={onSelectPlan}
                />
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="py-20 text-center rounded-3xl border border-outline-variant bg-surface-container-lowest px-6"
            >
              <p className="font-headline text-2xl font-bold text-on-surface">
                No dishes match this filter
              </p>
              <p className="font-body text-sm text-on-surface-variant mt-2">
                Try switching meal time or dietary preference to see the full Season 01 lineup.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-6 px-6 py-3 bg-obsidian text-on-obsidian font-body text-sm font-bold rounded-full inline-flex items-center gap-2 hover:bg-primary hover:text-on-primary transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Reset Filters</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom Catalog Rule */}
        <div className="mt-14 pt-5 border-t border-outline-variant flex items-center justify-between font-label text-xs font-medium tracking-wider text-on-surface-variant uppercase tabular-nums">
          <span>Eat Clean · Live Better</span>
          <span>
            {filteredDishes.length > 0 ? `${firstNumber} — ${lastNumber}` : '00'}
          </span>
        </div>
      </main>

      {/* Bold Brand Yellow Statement CTA */}
      <section className="bg-primary text-on-primary py-14 md:py-20">
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-5 px-5 sm:px-8 text-center">
          <span className="font-label text-xs font-semibold tracking-wider uppercase text-on-primary">
            Your Healthiest Habit Starts Today
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-on-primary [text-wrap:balance]">
            Pick your meals and let us handle the kitchen.
          </h2>
          <p className="font-body text-base text-on-primary/85 max-w-lg">
            Life gets busy, but eating well shouldn&apos;t have to. Fresh, wholesome meals delivered right to your doorstep from ₹210/meal.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2 w-full sm:w-auto">
            <button
              type="button"
              onClick={onSelectPlan}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-obsidian px-8 py-4 text-on-obsidian font-body text-sm font-bold hover:bg-secondary hover:text-on-secondary transition-colors active:scale-95 cursor-pointer"
            >
              <span>Customize your plan</span>
              <span className="material-symbols-outlined text-base" aria-hidden="true">
                arrow_forward
              </span>
            </button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-obsidian/30 bg-on-primary/10 px-7 py-4 text-on-primary font-label text-xs font-semibold uppercase tracking-wider hover:bg-obsidian hover:text-on-obsidian transition-colors tabular-nums"
            >
              <span>WhatsApp {WHATSAPP_DISPLAY}</span>
            </a>
          </div>
        </div>
      </section>

      {/* Dark Obsidian Footer */}
      <footer className="border-t border-obsidian-border bg-obsidian py-8 text-on-obsidian">
        <div className="mx-auto flex max-w-7xl flex-col sm:flex-row items-center justify-between gap-4 px-5 sm:px-8">
          <span className="font-display text-xl font-bold text-primary">Fitopus</span>
          <p className="font-label text-xs text-on-obsidian-muted text-center">
            © 2026 Fitopus · Season 01 Menu · Bengaluru
          </p>
        </div>
      </footer>
    </div>
  );
}
