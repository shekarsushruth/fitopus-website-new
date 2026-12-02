import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowRight, RotateCcw, UtensilsCrossed } from 'lucide-react';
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
      <div className="w-full h-full bg-[#F5F3EE] flex flex-col items-center justify-center p-6 text-center select-none">
        <UtensilsCrossed className="w-7 h-7 text-[#111111]/40 mb-2" />
        <span className="font-menu-serif text-base font-bold text-[#111111]">{alt}</span>
        <span className="text-[11px] text-[#78736A] mt-1 tabular-nums">Dish {number}</span>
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
      className="w-full h-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
    />
  );
}

interface EditorialDishCardProps {
  dish: SeasonMenuDish;
  index: number;
  onSelectPlan: () => void;
}

const EditorialDishCard: React.FC<EditorialDishCardProps> = ({
  dish,
  index,
  onSelectPlan,
}) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.035, 0.25), ease: [0.16, 1, 0.3, 1] }}
      className="group flex flex-col bg-white"
    >
      {/* Full-bleed Dish Photograph with Signature Gold Index Square */}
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
        className="relative aspect-[16/10] w-full overflow-hidden bg-[#F5F3EE] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
      >
        <DishImage src={dish.image} alt={dish.title} number={dish.number} />

        {/* PDF-Faithful Numbered Gold Index Square */}
        <div className="absolute top-0 left-0 w-10 h-10 bg-[#FFC815] text-[#111111] flex items-center justify-center font-menu-serif font-bold text-sm tabular-nums select-none">
          {dish.number}
        </div>
      </div>

      {/* Signature PDF Split Macro Readout Bar */}
      <div className="grid grid-cols-2 border border-t-0 border-[#E5E2DC] bg-white">
        <div className="py-3 px-4 text-center border-r border-[#E5E2DC]">
          <div className="font-menu-sans font-bold text-base sm:text-lg text-[#111111] leading-tight tabular-nums">
            ≈{dish.kcal}
          </div>
          <div className="font-menu-sans text-[10px] font-semibold tracking-[0.16em] text-[#78736A] uppercase mt-0.5">
            KCAL
          </div>
        </div>
        <div className="py-3 px-4 text-center">
          <div className="font-menu-sans font-bold text-base sm:text-lg text-[#111111] leading-tight tabular-nums">
            ≈{dish.proteinGrams}g
          </div>
          <div className="font-menu-sans text-[10px] font-semibold tracking-[0.16em] text-[#78736A] uppercase mt-0.5">
            PROTEIN
          </div>
        </div>
      </div>

      {/* Editorial Dish Typography & Quiet Unboxed Metadata */}
      <div className="pt-4 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-menu-serif font-bold text-xl sm:text-[1.35rem] text-[#111111] leading-snug tracking-tight">
            {dish.title}
          </h3>
          {dish.subtitle && (
            <p className="font-menu-sans text-sm text-[#5C5852] mt-1 leading-relaxed">
              {dish.subtitle}
            </p>
          )}
        </div>

        <div className="mt-3 pt-3 border-t border-[#F0EDE6] flex items-center justify-between gap-4 text-xs font-menu-sans">
          <div className="flex items-center gap-2 text-[#78736A]">
            <span>{dish.category}</span>
            <span aria-hidden="true">·</span>
            <span>{getDietLabel(dish.diet)}</span>
          </div>
          <button
            onClick={onSelectPlan}
            className="font-semibold text-[#111111] hover:text-[#9A7400] transition-colors inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Include in Plan</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>
    </motion.article>
  );
}

export default function MenuScreen({ onBack, onSelectPlan }: MenuScreenProps) {
  const [mealFilter, setMealFilter] = useState<MealFilter>('All');
  const [dietFilter, setDietFilter] = useState<DietFilter>('All');
  const [logoError, setLogoError] = useState(false);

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
    "Hello FitOpus! I just explored the Season 01 Menu and would like to know more about starting a meal plan."
  )}`;

  const firstNumber = filteredDishes[0]?.number ?? '00';
  const lastNumber = filteredDishes[filteredDishes.length - 1]?.number ?? '00';

  return (
    <div className="min-h-screen bg-white text-[#111111] font-menu-sans">
      {/* Slim 3-Zone Top Navigation Bar */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#E5E2DC]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Back + Wordmark */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={onBack}
              aria-label="Back to Home"
              className="w-10 h-10 -ml-2 flex items-center justify-center rounded-full text-[#111111] hover:bg-[#F5F3EE] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button
              onClick={onBack}
              className="flex items-center cursor-pointer whitespace-nowrap shrink-0"
              aria-label="FitOpus Home"
            >
              {!logoError ? (
                <img
                  src="/assets/menu/fitopus-logo-dark.png"
                  alt="FitOpus"
                  className="h-5 sm:h-6 w-auto object-contain"
                  onError={() => setLogoError(true)}
                />
              ) : (
                <span className="font-menu-serif text-xl font-bold tracking-wider text-[#111111]">
                  FITOPUS
                </span>
              )}
            </button>
          </div>

          {/* Zone 2: Clean Single-Line Nav Links */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5C5852]">
            {(['All', 'Breakfast', 'Lunch', 'Dinner'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => handleNavFilter(tab)}
                className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                  mealFilter === tab
                    ? 'text-[#111111] font-semibold border-[#FFC815]'
                    : 'border-transparent hover:text-[#111111]'
                }`}
              >
                {tab === 'All' ? 'Full Menu' : tab}
              </button>
            ))}
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="shrink-0">
            <button
              onClick={onSelectPlan}
              className="px-5 py-2.5 bg-[#111111] hover:bg-[#FFC815] text-white hover:text-[#111111] text-xs font-bold tracking-wider uppercase rounded-full transition-colors duration-200 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Discover Plans</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Season 01 Editorial Gold Cover Masthead (Faithful to PDF Page 1) */}
      <section className="bg-[#FFC815] text-[#111111]">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-8 py-14 sm:py-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl mx-auto flex flex-col items-center"
          >
            {!logoError ? (
              <img
                src="/assets/menu/fitopus-logo-dark.png"
                alt="FitOpus"
                className="h-9 sm:h-12 w-auto object-contain mb-7"
                onError={() => setLogoError(true)}
              />
            ) : (
              <div className="font-menu-serif text-4xl sm:text-5xl font-bold tracking-[0.18em] mb-7">
                FITOPUS
              </div>
            )}

            <h1 className="font-menu-serif text-4xl sm:text-6xl font-bold tracking-tight text-[#111111] [text-wrap:balance]">
              The Menu
            </h1>

            <p className="mt-5 font-menu-sans text-xs sm:text-sm font-semibold tracking-[0.16em] text-[#111111]/85 uppercase leading-relaxed">
              Macro-Calculated · High Protein · Chef-Cooked · Delivered Fresh
            </p>

            <p className="mt-3 font-menu-serif italic text-base sm:text-lg text-[#111111]/80">
              New dishes added every week
            </p>
          </motion.div>
        </div>

        {/* Obsidian Cover Footer Strip */}
        <div className="bg-[#111111] text-[#FFC815]">
          <div className="max-w-[1280px] mx-auto px-6 sm:px-8 py-3.5 flex items-center justify-between text-[11px] font-semibold tracking-[0.18em] uppercase">
            <span>Eat Clean. Live Better.</span>
            <span className="tabular-nums">Season 01</span>
          </div>
        </div>
      </section>

      {/* Main Catalog Workspace */}
      <main id="season-menu-catalog" className="max-w-[1280px] mx-auto px-5 sm:px-8 pt-12 pb-20">
        {/* PDF Page Header Rule */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 border-b-2 border-[#111111]">
          <h2 className="font-menu-serif text-3xl sm:text-4xl font-bold text-[#111111] tracking-tight">
            The Menu
          </h2>
          <div className="flex items-center gap-3 text-xs font-medium tracking-[0.16em] text-[#78736A] uppercase tabular-nums">
            <span>FitOpus · Season 01</span>
            <span aria-hidden="true">·</span>
            <span>
              {filteredDishes.length} {filteredDishes.length === 1 ? 'Dish' : 'Dishes'}
            </span>
          </div>
        </div>

        {/* Interactive Filter Toolbar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 py-6 mb-6 border-b border-[#E5E2DC]">
          {/* Meal-Time Tabs */}
          <div
            role="tablist"
            aria-label="Filter dishes by meal time"
            className="flex items-center gap-1 p-1 bg-[#F5F3EE] rounded-lg overflow-x-auto"
          >
            {(['All', 'Breakfast', 'Lunch', 'Dinner'] as const).map((tab) => {
              const isActive = mealFilter === tab;
              return (
                <button
                  key={tab}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setMealFilter(tab)}
                  className={`px-4 py-2 text-xs font-semibold rounded-md transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#111111] text-white shadow-xs'
                      : 'text-[#5C5852] hover:text-[#111111]'
                  }`}
                >
                  {tab === 'All' ? 'All Meals' : tab}
                </button>
              );
            })}
          </div>

          {/* Dietary Segmented Control */}
          <div className="flex items-center justify-between md:justify-end gap-4">
            <span className="text-xs text-[#78736A] hidden sm:inline">
              Same price for Veg &amp; Non-Veg
            </span>
            <div
              role="group"
              aria-label="Filter dishes by dietary preference"
              className="flex items-center gap-1 p-1 bg-[#F5F3EE] rounded-lg"
            >
              {(['All', 'Veg', 'Non-Veg'] as const).map((diet) => {
                const isActive = dietFilter === diet;
                return (
                  <button
                    key={diet}
                    aria-pressed={isActive}
                    onClick={() => setDietFilter(diet)}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#FFC815] text-[#111111] shadow-xs'
                        : 'text-[#5C5852] hover:text-[#111111]'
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
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12"
            >
              {filteredDishes.map((dish, idx) => (
                <EditorialDishCard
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
              className="py-20 text-center border border-[#E5E2DC] bg-[#FAF9F6]"
            >
              <p className="font-menu-serif text-2xl font-bold text-[#111111]">
                No dishes match this filter
              </p>
              <p className="text-sm text-[#5C5852] mt-2">
                Try switching meal time or dietary preference to see the full Season 01 lineup.
              </p>
              <button
                onClick={resetFilters}
                className="mt-6 px-6 py-2.5 bg-[#111111] text-white text-xs font-bold tracking-wider uppercase rounded-full inline-flex items-center gap-2 hover:bg-[#FFC815] hover:text-[#111111] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Filters</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* PDF Bottom Catalog Rule */}
        <div className="mt-16 pt-5 border-t border-[#E5E2DC] flex items-center justify-between text-[11px] font-semibold tracking-[0.16em] text-[#78736A] uppercase tabular-nums">
          <span>Eat Clean. Live Better.</span>
          <span>
            {filteredDishes.length > 0 ? `${firstNumber} — ${lastNumber}` : '00'}
          </span>
        </div>
      </main>

      {/* Obsidian Back-Cover Closing CTA (Faithful to PDF Page 4) */}
      <footer className="bg-[#111111] text-white py-20 sm:py-28 px-6">
        <div className="max-w-xl mx-auto text-center flex flex-col items-center">
          <img
            src="/assets/menu/fitopus-logo-light.png"
            alt="FitOpus"
            className="h-9 sm:h-11 w-auto object-contain"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).style.display = 'none';
            }}
          />

          <div className="w-16 h-[2px] bg-[#FFC815] my-8" />

          <p className="text-base sm:text-lg text-white/75 leading-relaxed font-normal max-w-md">
            Life gets busy, but eating well shouldn&apos;t have to. We&apos;ve got you covered with
            fresh, wholesome meals delivered right to your doorstep.
          </p>

          <p className="mt-7 font-menu-serif italic text-xl sm:text-2xl text-white">
            Your healthiest habit starts today.
          </p>

          <button
            onClick={onSelectPlan}
            className="mt-9 px-10 py-4 bg-[#FFC815] hover:bg-[#FFD447] text-[#111111] font-menu-sans font-extrabold text-sm tracking-[0.14em] uppercase rounded-full transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98] inline-flex items-center gap-2.5 cursor-pointer"
          >
            <span>Discover Plans</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <div className="mt-12 pt-8 border-t border-white/10 w-full max-w-xs text-center">
            <p className="text-xs text-white/55">Contact</p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-block text-sm font-bold text-[#FFC815] hover:underline tracking-wide tabular-nums"
            >
              {WHATSAPP_DISPLAY}
            </a>
            <p className="text-xs text-white/45 mt-1">for more info</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
