import { useState } from 'react';
import { motion } from 'motion/react';
import { MealType, Subscription } from '../types';
import { LANDING_PREVIEW_DISHES, getDietLabel } from '../data/menu';
import { TESTIMONIALS, getPerMealRate } from '../constants';
import { WHATSAPP_PHONE } from '../data/microgreens';

interface LandingScreenProps {
  subscription?: Subscription;
  onGetStarted: (goalId?: string) => void;
  onStartTrial?: (meals: MealType[], goalId?: string) => void;
  onQuickSubscribe?: (goalId?: string, durationId?: string, meals?: MealType[]) => void;
  onViewMenu: () => void;
  onNavigateToRoots?: () => void;
}

type PreviewMealFilter = 'All' | MealType;

const DISH_DESCRIPTIONS: Record<string, string> = {
  'moong-keema-dosa': 'Crisp lentil crepe with spiced protein keema and roasted tomato chutney',
  'mexican-rice-bowl': 'Grilled chicken & creamy mushrooms over cilantro-lime rice',
  'spinach-corn-rice': 'Served with pepper-tossed veggies and seared paneer or egg thecha',
  'tacos': 'Spiced chicken or paneer with avocado crema and pickled cabbage',
};

function getInitials(name: string): string {
  return name
    .replace(/^Dr\.\s+/i, '')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0]?.toUpperCase() || '')
    .join('');
}

export default function LandingScreen({
  onGetStarted,
  onViewMenu,
  onNavigateToRoots,
}: LandingScreenProps) {
  const [menuFilter, setMenuFilter] = useState<PreviewMealFilter>('All');

  const filteredPreviewDishes =
    menuFilter === 'All'
      ? LANDING_PREVIEW_DISHES
      : LANDING_PREVIEW_DISHES.filter((d) => d.category === menuFilter);

  const whatsappUrl = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(
    'Hello Fitopus! I would like to know more about starting a daily meal subscription.'
  )}`;

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body antialiased selection:bg-primary selection:text-on-primary overflow-x-hidden">
      {/* Dark Architectural Navigation */}
      <header className="sticky top-0 z-50 border-b border-obsidian-border bg-obsidian/95 text-on-obsidian backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 py-4 gap-4">
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="font-display text-2xl font-bold tracking-tight text-on-obsidian flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
          >
            <span className="inline-block h-3 w-3 rounded-full bg-primary" />
            <span>Fitopus</span>
          </button>

          <nav className="hidden md:flex items-center gap-8" aria-label="Primary">
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="font-body text-sm font-bold text-primary border-b-2 border-primary pb-1 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Home
            </button>
            <button
              type="button"
              onClick={onViewMenu}
              className="font-body text-sm font-bold text-on-obsidian-muted hover:text-on-obsidian transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Menu
            </button>
            {onNavigateToRoots && (
              <button
                type="button"
                onClick={onNavigateToRoots}
                className="inline-flex items-center gap-1.5 rounded-full border border-obsidian-border bg-obsidian-elevated px-4 py-1.5 font-body text-xs font-semibold text-primary hover:bg-obsidian-border transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span className="inline-block h-2 w-2 rounded-full bg-primary" />
                <span>Roots Microgreens</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => scrollToSection('community')}
              className="font-body text-sm font-bold text-on-obsidian-muted hover:text-on-obsidian transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Community
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('ritual')}
              className="font-body text-sm font-bold text-on-obsidian-muted hover:text-on-obsidian transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              About
            </button>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onViewMenu}
              className="md:hidden font-body text-xs font-bold text-on-obsidian-muted hover:text-primary transition-colors px-2 py-1.5 whitespace-nowrap cursor-pointer"
            >
              Menu
            </button>
            <button
              type="button"
              onClick={() => onGetStarted()}
              className="inline-flex items-center justify-center rounded-full bg-primary px-5 sm:px-6 py-2 text-on-primary transition-colors hover:bg-surface hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary active:scale-95 whitespace-nowrap cursor-pointer"
            >
              <span className="font-body text-sm font-bold">Get started</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Bold Obsidian Hero */}
        <section className="bg-obsidian text-on-obsidian border-b border-obsidian-border py-14 md:py-20">
          <div className="mx-auto grid max-w-7xl grid-cols-1 md:items-stretch gap-10 md:gap-10 px-5 sm:px-8 md:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-start justify-between gap-6 md:col-span-7"
            >
              <div className="flex flex-col items-start gap-6 w-full">
                <h1 className="font-display text-[38px] leading-[42px] tracking-[-1px] sm:text-5xl md:text-[64px] md:leading-[68px] md:tracking-[-2px] font-extrabold text-on-obsidian [text-wrap:balance]">
                  A healthier you starts with{' '}
                  <span className="text-primary">one good meal.</span>
                </h1>

                <div className="flex flex-col gap-3.5 max-w-prose">
                  <p className="font-body text-base sm:text-lg leading-7 text-on-obsidian-muted">
                    With work, responsibilities, and everything life throws your way, eating well can easily take a backseat. That is where we come in.
                  </p>
                  <p className="font-body text-sm sm:text-[15px] leading-6 text-on-obsidian">
                    With daily meal subscriptions tailored to your goals, we make looking after yourself one less thing to worry about.
                  </p>
                </div>

                {/* Centered on mobile, left-aligned on desktop */}
                <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center md:justify-start gap-3 sm:gap-4 pt-1 w-full md:w-auto">
                  <button
                    type="button"
                    onClick={() => onGetStarted()}
                    className="w-full sm:w-auto inline-flex items-center justify-center rounded-full bg-primary px-8 py-4 text-on-primary transition-colors hover:bg-surface hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary active:scale-95 cursor-pointer"
                  >
                    <span className="font-body text-sm font-bold">Start your subscription</span>
                  </button>

                  <button
                    type="button"
                    onClick={onViewMenu}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 rounded-full border border-obsidian-border bg-obsidian-elevated px-8 py-4 text-on-obsidian transition-colors hover:border-primary hover:text-primary cursor-pointer"
                  >
                    <span className="font-body text-sm font-bold">Explore our menu</span>
                    <span className="material-symbols-outlined text-base" aria-hidden="true">
                      arrow_forward
                    </span>
                  </button>
                </div>
              </div>

              <div className="grid w-full max-w-sm grid-cols-2 gap-8 border-t border-obsidian-border pt-6">
                <div>
                  <div className="font-display text-2xl sm:text-[26px] font-bold text-primary tabular-nums">
                    ₹210
                  </div>
                  <div className="font-label text-[11px] sm:text-xs text-on-obsidian-muted uppercase tracking-wider mt-0.5">
                    From / Meal
                  </div>
                </div>
                <div>
                  <div className="font-display text-2xl sm:text-[26px] font-bold text-on-obsidian tabular-nums">
                    30g+
                  </div>
                  <div className="font-label text-[11px] sm:text-xs text-on-obsidian-muted uppercase tracking-wider mt-0.5">
                    Protein Avg
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="md:col-span-5 flex"
            >
              <figure
                onClick={onViewMenu}
                className="group cursor-pointer flex flex-col w-full h-full overflow-hidden rounded-3xl border border-obsidian-border bg-obsidian-elevated p-2.5"
              >
                <div className="relative aspect-[4/4.2] md:aspect-auto md:flex-1 w-full overflow-hidden rounded-2xl bg-obsidian">
                  <img
                    src="/assets/aistudio/fitopus_hero_bowl_png_33dd6c0b.png"
                    alt="Fitopus chef cooked bowl with grilled herb chicken, quinoa, roasted corn, avocado, and microgreens"
                    className="h-full w-full md:absolute md:inset-0 object-cover object-[50%_58%] transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <figcaption className="flex items-center justify-between px-2.5 pt-4 pb-1.5 gap-3 shrink-0">
                  <span className="font-headline text-lg sm:text-xl font-bold text-on-obsidian leading-tight">
                    Chef Cooked Meals
                  </span>
                  <span className="rounded-full bg-primary px-3.5 py-1 font-label text-[11px] font-semibold text-on-primary uppercase tracking-wider whitespace-nowrap shrink-0">
                    Fresh Daily
                  </span>
                </figcaption>
              </figure>
            </motion.div>
          </div>
        </section>

        {/* How It Works: Bold Architectural Steps */}
        <section id="ritual" className="border-b border-outline-variant bg-surface py-14 md:py-[88px]">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <div className="flex flex-col gap-1.5">
                <span className="font-label text-xs font-medium tracking-wider text-secondary uppercase">
                  The Fitopus Ritual
                </span>
                <h2 className="font-headline text-3xl sm:text-4xl md:text-[50px] md:leading-[54px] md:tracking-[-1.4px] font-extrabold text-on-surface">
                  Simple, deliberate{' '}
                  <span className="underline decoration-primary decoration-4 underline-offset-4">
                    nourishment.
                  </span>
                </h2>
              </div>
              <p className="font-body text-[15px] leading-6 text-on-surface-variant max-w-md">
                Three quiet steps from our kitchen to your morning table, engineered for consistency.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3 items-stretch">
              {[
                {
                  num: '01',
                  icon: 'restaurant_menu',
                  circleClass: 'bg-primary text-on-primary',
                  title: 'Pick Your Plan',
                  desc: 'Choose Weight Loss, Muscle Gain, or Balanced Diet—each calibrated to your daily targets.',
                },
                {
                  num: '02',
                  icon: 'skillet',
                  circleClass: 'bg-secondary text-on-secondary',
                  title: 'We Cook & Pack',
                  desc: 'Our chefs prepare locally sourced ingredients fresh each morning. Zero preservatives, honest flavour.',
                },
                {
                  num: '03',
                  icon: 'local_shipping',
                  circleClass: 'bg-obsidian text-on-obsidian',
                  title: 'Daily Delivery',
                  desc: 'Fresh meals arrive at your doorstep every morning, ready to enjoy whenever your schedule allows.',
                },
              ].map((step, i) => (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.4 }}
                  className="flex flex-col justify-between gap-6 rounded-3xl border border-outline-variant bg-surface-container-lowest p-7 sm:p-8"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-5xl font-extrabold tracking-tight text-outline tabular-nums">
                      {step.num}
                    </span>
                    <span className={`inline-flex h-12 w-12 items-center justify-center rounded-full ${step.circleClass}`}>
                      <span className="material-symbols-outlined text-2xl" aria-hidden="true">
                        {step.icon}
                      </span>
                    </span>
                  </div>
                  <div>
                    <h3 className="font-headline text-2xl font-bold tracking-tight text-on-surface mb-2">
                      {step.title}
                    </h3>
                    <p className="font-body text-[15px] leading-6 text-on-surface-variant">
                      {step.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Categories / Plans: Asymmetric Bold Gallery */}
        <section className="border-b border-outline-variant bg-surface-container-low py-14 md:py-[88px]">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <div className="flex flex-col gap-1.5">
                <span className="font-label text-xs font-medium tracking-wider text-secondary uppercase">
                  Curated Subscriptions
                </span>
                <h2 className="font-headline text-3xl sm:text-4xl md:text-[50px] md:leading-[54px] md:tracking-[-1.4px] font-extrabold text-on-surface">
                  Pick your plan.
                </h2>
              </div>
              <p className="font-body text-[15px] leading-6 text-on-surface-variant max-w-md">
                Every subscription adapts to Vegetarian or Non-Vegetarian preferences at the exact same price.
              </p>
            </div>

            <div className="flex flex-col md:flex-row gap-6 items-stretch">
              {[
                {
                  id: 'loss',
                  title: 'Weight Loss',
                  desc: 'Calorie-conscious, nutrient-dense meals crafted for steady progress.',
                  img: '/assets/aistudio/fitopus_weight_loss_plan_png_7fddb357.png',
                  alt: 'Weight Loss Mediterranean quinoa, roasted vegetables, and poached egg plate',
                  badge: 'Most Popular',
                },
                {
                  id: 'gain',
                  title: 'Muscle Gain',
                  desc: 'Protein-forward fuel crafted for strength and recovery.',
                  img: '/assets/aistudio/fitopus_muscle_gain_plan_png_f25f23ef.png',
                  alt: 'Muscle Gain grilled herb chicken, roasted sweet potato, and charred broccolini plate',
                },
                {
                  id: 'balanced',
                  title: 'Balanced Diet',
                  desc: 'Sustainable eating tailored for everyday vitality.',
                  img: '/assets/aistudio/fitopus_balanced_diet_plan_png_4ece2505.png',
                  alt: 'Balanced Diet spiced paneer, herbed rice, avocado, chickpeas, and greens bowl',
                },
              ].map((plan) => (
                <button
                  key={plan.id}
                  type="button"
                  onClick={() => onGetStarted(plan.id)}
                  className="group relative flex min-h-[380px] sm:min-h-[420px] w-full md:flex-1 md:hover:flex-[2] md:focus-visible:flex-[2] min-w-0 flex-col justify-end overflow-hidden rounded-3xl border border-outline-variant bg-obsidian text-left cursor-pointer transition-[flex] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <img
                    src={plan.img}
                    alt={plan.alt}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian/92 via-obsidian/35 to-transparent" />

                  {plan.badge && (
                    <span className="absolute top-6 left-6 z-10 inline-flex items-center rounded-full bg-primary px-3.5 py-1 font-label text-[11px] font-semibold text-on-primary uppercase tracking-wider">
                      {plan.badge}
                    </span>
                  )}

                  <div className="relative z-10 flex flex-col gap-2 p-7 text-on-obsidian w-full">
                    <span className="font-label text-xs font-semibold text-primary uppercase tracking-wider tabular-nums">
                      From ₹{getPerMealRate(plan.id, '2week')}/meal
                    </span>
                    <h3 className="font-headline text-2xl sm:text-3xl font-bold tracking-tight leading-tight whitespace-nowrap">
                      {plan.title}
                    </h3>
                    <p className="font-body text-sm sm:text-[15px] leading-6 text-on-obsidian-muted max-w-md">
                      {plan.desc}
                    </p>
                    <div className="flex items-center gap-1.5 pt-1 font-label text-xs font-semibold text-primary uppercase tracking-wider opacity-0 max-h-0 overflow-hidden transition-all duration-300 group-hover:opacity-100 group-hover:max-h-8 group-focus-visible:opacity-100 group-focus-visible:max-h-8">
                      <span>Customize plan</span>
                      <span className="material-symbols-outlined text-sm" aria-hidden="true">
                        arrow_forward
                      </span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* On the Menu: Season 01 Preview */}
        <section id="menu" className="border-b border-outline-variant bg-surface-container-lowest py-14 md:py-[88px]">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="mb-10 flex flex-col gap-5 border-b-2 border-obsidian pb-6 md:flex-row md:items-end md:justify-between">
              <div className="flex flex-col gap-1.5">
                <span className="font-label text-xs font-medium tracking-wider text-on-surface-variant uppercase">
                  Season 01 · Macro-Calculated · High Protein
                </span>
                <h2 className="font-headline text-3xl sm:text-4xl md:text-[50px] md:leading-[54px] md:tracking-[-1.4px] font-extrabold text-on-surface">
                  On the Menu.
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div
                  className="flex items-center gap-1 rounded-full border border-outline-variant bg-surface p-1 overflow-x-auto"
                  role="tablist"
                  aria-label="Filter dishes by meal time"
                >
                  {(['All', 'Breakfast', 'Lunch', 'Dinner'] as const).map((tab) => {
                    const active = menuFilter === tab;
                    return (
                      <button
                        key={tab}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setMenuFilter(tab)}
                        className={`rounded-full px-3.5 py-1.5 font-label text-xs font-medium tracking-wider uppercase transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          active
                            ? 'bg-obsidian text-on-obsidian'
                            : 'text-on-surface-variant hover:text-on-surface'
                        }`}
                      >
                        {tab}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={onViewMenu}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-obsidian bg-obsidian px-5 py-2.5 text-on-obsidian transition-colors hover:bg-primary hover:text-on-primary hover:border-primary whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span className="font-body text-sm font-bold">Explore all 12 dishes</span>
                  <span className="material-symbols-outlined text-base" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 items-stretch">
              {filteredPreviewDishes.map((dish, idx) => (
                <motion.article
                  key={dish.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.06, duration: 0.35 }}
                  onClick={onViewMenu}
                  className="group cursor-pointer flex h-full flex-col overflow-hidden rounded-3xl border border-outline-variant bg-surface transition-transform duration-300 hover:-translate-y-1"
                >
                  <div className="relative aspect-video w-full overflow-hidden bg-surface-container">
                    <img
                      src={dish.image}
                      alt={dish.title}
                      loading="lazy"
                      className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-2.5 left-2.5 inline-flex items-center justify-center rounded bg-primary px-2 py-0.5 font-label text-xs font-semibold text-on-primary tabular-nums">
                      {dish.number}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 bg-obsidian text-on-obsidian">
                    <div className="py-2.5 px-4 text-center border-r border-obsidian-border">
                      <div className="font-label text-xs font-semibold text-primary tabular-nums">
                        ≈{dish.kcal}
                      </div>
                      <div className="font-label text-[10px] tracking-wider text-on-obsidian-muted uppercase mt-0.5">
                        KCAL
                      </div>
                    </div>
                    <div className="py-2.5 px-4 text-center">
                      <div className="font-label text-xs font-semibold text-on-obsidian tabular-nums">
                        ≈{dish.proteinGrams}g
                      </div>
                      <div className="font-label text-[10px] tracking-wider text-on-obsidian-muted uppercase mt-0.5">
                        PROTEIN
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <h3 className="font-headline text-xl font-bold tracking-tight text-on-surface group-hover:text-secondary transition-colors">
                        {dish.title}
                      </h3>
                      <p className="font-body text-[13px] leading-5 text-on-surface-variant mt-1.5">
                        {dish.subtitle || DISH_DESCRIPTIONS[dish.id] || 'Macro-calculated chef preparation'}
                      </p>
                    </div>
                    <p className="font-label text-[11px] font-medium tracking-wider text-secondary uppercase mt-4">
                      {dish.category} · {getDietLabel(dish.diet)}
                    </p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* Community: Dark Obsidian Contrast Band */}
        <section id="community" className="bg-obsidian text-on-obsidian border-b border-obsidian-border py-14 md:py-[88px]">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="mb-10 flex flex-col items-center text-center gap-2">
              <span className="font-label text-xs font-medium tracking-wider text-primary uppercase">
                Community Notes
              </span>
              <h2 className="font-headline text-3xl sm:text-4xl md:text-[50px] md:leading-[54px] md:tracking-[-1.4px] font-extrabold text-on-obsidian">
                Built for people who <span className="text-primary">show up daily.</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3 items-stretch">
              {TESTIMONIALS.map((t, i) => (
                <motion.article
                  key={t.name}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.4 }}
                  className="flex h-full flex-col justify-between gap-6 rounded-3xl border border-obsidian-border bg-obsidian-elevated p-7 sm:p-8"
                >
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center gap-1 text-primary" aria-label="5 out of 5 stars">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <span
                          key={s}
                          className="material-symbols-outlined material-symbols-filled text-base"
                          aria-hidden="true"
                        >
                          star
                        </span>
                      ))}
                    </div>
                    <blockquote className="font-headline text-lg sm:text-[20px] font-bold leading-7 text-on-obsidian">
                      “{t.quote}”
                    </blockquote>
                  </div>

                  <div className="flex items-center gap-3.5 border-t border-obsidian-border pt-4">
                    <div className="h-11 w-11 rounded-full bg-primary/15 border border-primary/40 flex items-center justify-center font-label text-xs font-semibold text-primary shrink-0">
                      {getInitials(t.name)}
                    </div>
                    <div className="min-w-0">
                      <p className="font-body text-sm font-bold text-on-obsidian truncate">{t.name}</p>
                      <p className="font-body text-xs text-on-obsidian-muted truncate">{t.role}</p>
                      <p className="font-label text-[10px] text-primary uppercase tracking-wider mt-0.5">
                        {t.goal}
                      </p>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* Roots by Fitopus Labs: Deep Botanical Pine */}
        {onNavigateToRoots && (
          <section id="roots" className="bg-surface py-14 md:py-[88px]">
            <div className="mx-auto max-w-7xl px-5 sm:px-8">
              <div className="grid grid-cols-1 items-center gap-8 rounded-3xl bg-secondary p-7 sm:p-10 md:p-12 text-on-secondary md:grid-cols-12">
                <div className="flex flex-col items-start gap-4 md:col-span-7">
                  <div className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-1 text-on-primary">
                    <span className="inline-block h-2 w-2 rounded-full bg-on-primary" />
                    <span className="font-label text-xs font-semibold tracking-wider uppercase">
                      New from Fitopus Labs
                    </span>
                  </div>

                  <h2 className="font-headline text-3xl sm:text-4xl md:text-[50px] md:leading-[54px] md:tracking-[-1.4px] font-extrabold text-on-secondary">
                    Roots by Fitopus
                  </h2>

                  <p className="font-body text-base sm:text-lg leading-7 text-secondary-container max-w-prose">
                    Urban hydroponic microgreens harvested at the peak cotyledon stage. Up to 40× concentrated phytonutrients, zero pesticides, and delivered same-day across Bengaluru.
                  </p>

                  <div className="w-full max-w-lg border-t border-on-secondary/20 pt-4 mt-1">
                    <p className="font-label text-xs font-medium tracking-wider text-primary uppercase mb-2">
                      Seasonal Harvest Varieties
                    </p>
                    <ul className="divide-y divide-on-secondary/15 font-label text-xs text-secondary-container">
                      <li className="flex items-center justify-between py-2.5">
                        <span className="text-on-secondary font-medium">Sunflower Greens</span>
                        <span>Protein Rich</span>
                      </li>
                      <li className="flex items-center justify-between py-2.5">
                        <span className="text-on-secondary font-medium">Sweet Pea Shoots</span>
                        <span>Vitamins A &amp; C</span>
                      </li>
                      <li className="flex items-center justify-between py-2.5">
                        <span className="text-on-secondary font-medium">Broccoli (Round Green)</span>
                        <span>Sulforaphane</span>
                      </li>
                      <li className="flex items-center justify-between py-2.5">
                        <span className="text-on-secondary font-medium">Roots Signature Mix Box</span>
                        <span className="text-primary font-semibold">Chef Sampler</span>
                      </li>
                    </ul>
                  </div>

                  <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center md:justify-start gap-4 pt-3 w-full md:w-auto">
                    <button
                      type="button"
                      onClick={onNavigateToRoots}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-on-primary transition-colors hover:bg-surface hover:text-on-surface active:scale-95 cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-base" aria-hidden="true">
                        eco
                      </span>
                      <span className="font-body text-sm font-bold">Explore 8 harvest varieties</span>
                    </button>
                    <span className="font-label text-xs text-secondary-container tabular-nums text-center sm:text-left">
                      Fresh harvest boxes from ₹120 · WhatsApp Order
                    </span>
                  </div>
                </div>

                <div className="md:col-span-5">
                  <div
                    onClick={onNavigateToRoots}
                    className="group cursor-pointer aspect-[4/3] w-full overflow-hidden rounded-2xl border border-on-secondary/20 bg-obsidian"
                  >
                    <img
                      src="/assets/aistudio/fitopus_roots_microgreens_png_17b7a441.png"
                      alt="Fresh hydroponic sunflower and pea shoot microgreens in ceramic tray by Roots by Fitopus"
                      className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Bold Brand Yellow Statement CTA */}
        <section className="bg-primary text-on-primary py-16 md:py-[88px]">
          <div className="mx-auto flex max-w-5xl flex-col items-center gap-6 px-5 sm:px-8 text-center">
            <span className="font-label text-xs font-semibold tracking-wider uppercase text-on-primary">
              Fresh Daily in Bengaluru
            </span>
            <h2 className="font-display text-4xl sm:text-5xl md:text-[64px] md:leading-[68px] md:tracking-[-2px] font-extrabold text-on-primary [text-wrap:balance] max-w-3xl">
              Ready to nourish your everyday?
            </h2>
            <p className="font-body text-base sm:text-lg leading-7 text-on-primary/85 max-w-lg">
              Start with a 3-Day Trial or pick a Mon–Fri rhythm. Same transparent pricing for Veg &amp; Non-Veg plans.
            </p>
            <button
              type="button"
              onClick={() => onGetStarted()}
              className="mt-2 w-full sm:w-auto inline-flex items-center justify-center rounded-full bg-obsidian px-9 py-4 text-on-obsidian transition-colors hover:bg-secondary hover:text-on-secondary active:scale-95 cursor-pointer"
            >
              <span className="font-body text-sm font-bold">Start your subscription</span>
            </button>
          </div>
        </section>
      </main>

      {/* Dark Obsidian Footer */}
      <footer className="border-t border-obsidian-border bg-obsidian py-10 text-on-obsidian">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-5 sm:px-8 md:flex-row">
          <div className="flex flex-col items-center gap-1.5 md:items-start">
            <span className="font-display text-2xl font-bold text-primary">Fitopus</span>
            <p className="font-label text-xs text-on-obsidian-muted text-center md:text-left">
              © 2026 Fitopus · Crafted Fresh Daily in Bengaluru.
            </p>
          </div>

          <nav className="flex flex-wrap items-center justify-center gap-6" aria-label="Footer">
            <button
              type="button"
              onClick={onViewMenu}
              className="font-label text-xs text-on-obsidian-muted hover:text-on-obsidian uppercase tracking-wider transition-colors cursor-pointer"
            >
              Menu
            </button>
            <button
              type="button"
              onClick={() => onGetStarted()}
              className="font-label text-xs text-on-obsidian-muted hover:text-on-obsidian uppercase tracking-wider transition-colors cursor-pointer"
            >
              Plans
            </button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-label text-xs text-on-obsidian-muted hover:text-on-obsidian uppercase tracking-wider transition-colors"
            >
              Contact Us
            </a>
            {onNavigateToRoots && (
              <button
                type="button"
                onClick={onNavigateToRoots}
                className="font-label text-xs text-primary hover:text-on-obsidian uppercase tracking-wider transition-colors cursor-pointer"
              >
                Roots Microgreens
              </button>
            )}
          </nav>
        </div>
      </footer>
    </div>
  );
}
