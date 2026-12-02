import { motion } from 'motion/react';
import { UserProfile, Subscription, PrimaryGoal, PlanDuration } from '../types';
import { PRIMARY_GOALS, PLAN_DURATIONS } from '../constants';

interface SuccessScreenProps {
  userProfile: UserProfile | null;
  subscription: Subscription;
  onBackHome: () => void;
}

export default function SuccessScreen({
  userProfile,
  subscription,
  onBackHome,
}: SuccessScreenProps) {
  const currentGoal: PrimaryGoal =
    PRIMARY_GOALS.find((g) => g.id === subscription.primaryGoalId) || PRIMARY_GOALS[0];
  const currentDuration: PlanDuration =
    PLAN_DURATIONS.find((d) => d.id === subscription.durationId) || PLAN_DURATIONS[1];

  return (
    <div className="bg-surface text-on-surface font-body min-h-screen flex flex-col antialiased selection:bg-primary selection:text-on-primary">
      {/* Dark Architectural Top Header */}
      <header className="sticky top-0 z-50 border-b border-obsidian-border bg-obsidian/95 text-on-obsidian backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 py-4">
          <button
            type="button"
            onClick={onBackHome}
            className="font-display text-2xl font-bold tracking-tight text-on-obsidian flex items-center gap-2 cursor-pointer"
          >
            <span className="inline-block h-3 w-3 rounded-full bg-primary" />
            <span>Fitopus</span>
          </button>
          <button
            type="button"
            onClick={onBackHome}
            className="font-label text-xs uppercase tracking-wider text-on-obsidian-muted hover:text-primary transition-colors cursor-pointer"
          >
            ← Back to Home
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center py-12 md:py-16 px-5 sm:px-8">
        <div className="max-w-5xl w-full grid md:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Confirmation Message */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="md:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-secondary text-on-secondary px-4 py-1.5">
              <span className="material-symbols-outlined text-sm text-primary" aria-hidden="true">
                check_circle
              </span>
              <span className="font-label text-xs font-semibold uppercase tracking-wider">
                Order Registered Successfully
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl md:text-[56px] md:leading-[60px] tracking-tight font-extrabold text-on-surface">
              You&apos;re all set, <br />
              <span className="underline decoration-primary decoration-4 underline-offset-4">
                {userProfile?.fullName || 'Health Seeker'}.
              </span>
            </h1>

            <p className="font-body text-base text-on-surface-variant leading-7 max-w-xl">
              Your {currentGoal.name} subscription ({currentDuration.name}) has been received. Our culinary team will contact you via WhatsApp to finalize your delivery slot and kick off your first morning drop.
            </p>

            {/* Next Steps Timeline */}
            <div className="rounded-3xl bg-surface-container-lowest p-6 sm:p-7 border border-outline-variant space-y-5">
              <h2 className="font-label text-xs font-semibold uppercase tracking-wider text-secondary">
                What Happens Next
              </h2>
              <div className="space-y-4 text-sm">
                {[
                  {
                    num: '01',
                    title: 'Kitchen Queue Confirmation',
                    desc: `We verify your delivery address (${userProfile?.pincode || 'Bengaluru'}) and dietary preferences.`,
                  },
                  {
                    num: '02',
                    title: 'WhatsApp Dispatch Update',
                    desc: "You'll receive an instant confirmation message with meal timing and payment details.",
                  },
                  {
                    num: '03',
                    title: 'First Morning Delivery',
                    desc: 'Fresh meals arrive thermal-sealed at your doorstep before 8:30 AM.',
                  },
                ].map((item) => (
                  <div key={item.num} className="flex items-start gap-3.5">
                    <span className="inline-flex h-7 w-7 rounded-full bg-primary text-on-primary items-center justify-center font-label text-xs font-semibold shrink-0 mt-0.5 tabular-nums">
                      {item.num}
                    </span>
                    <div>
                      <strong className="font-headline font-bold block text-on-surface">
                        {item.title}
                      </strong>
                      <span className="font-body text-xs sm:text-sm text-on-surface-variant">
                        {item.desc}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2 flex justify-center sm:justify-start">
              <button
                type="button"
                onClick={onBackHome}
                className="w-full sm:w-auto rounded-full bg-obsidian text-on-obsidian py-4 px-8 font-body text-sm font-bold hover:bg-primary hover:text-on-primary transition-colors active:scale-95 text-center cursor-pointer"
              >
                Return to Fitopus Home
              </button>
            </div>
          </motion.div>

          {/* Obsidian Receipt Card */}
          <motion.aside
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.15, duration: 0.4 }}
            className="md:col-span-5 rounded-3xl bg-obsidian text-on-obsidian p-6 sm:p-8 border border-obsidian-border space-y-5 text-xs"
          >
            <div className="border-b border-obsidian-border pb-4 flex justify-between items-center gap-2">
              <span className="font-label text-xs uppercase tracking-wider text-on-obsidian-muted">
                Order Summary
              </span>
              <span className="rounded-full bg-primary px-3 py-0.5 font-label text-[10px] font-semibold uppercase tracking-wider text-on-primary">
                Confirmed
              </span>
            </div>

            <div className="space-y-3 text-on-obsidian-muted">
              <div className="flex justify-between gap-3">
                <span>Goal</span>
                <strong className="text-on-obsidian text-right">{currentGoal.name}</strong>
              </div>
              <div className="flex justify-between gap-3">
                <span>Plan</span>
                <strong className="text-on-obsidian text-right">{currentDuration.name}</strong>
              </div>
              <div className="flex justify-between gap-3">
                <span>Meals / Day</span>
                <strong className="text-on-obsidian text-right">
                  {subscription.mealsPerDay.join(', ')}
                </strong>
              </div>
              <div className="flex justify-between gap-3">
                <span>Preference</span>
                <strong className="text-on-obsidian text-right">
                  {subscription.dietaryPreference}
                </strong>
              </div>
              <div className="flex justify-between gap-3">
                <span>Contact</span>
                <strong className="text-on-obsidian tabular-nums">
                  {userProfile?.phoneNumber || '—'}
                </strong>
              </div>
              <div className="flex justify-between gap-3">
                <span>Pincode</span>
                <strong className="text-on-obsidian tabular-nums">
                  {userProfile?.pincode || '—'}
                </strong>
              </div>
            </div>

            <div className="border-t border-obsidian-border pt-4">
              <div className="flex justify-between items-baseline">
                <span className="font-label text-xs uppercase tracking-wider text-on-obsidian-muted">
                  Total Investment
                </span>
                <span className="font-display text-3xl font-extrabold text-primary tabular-nums">
                  ₹{subscription.totalInvestment}
                </span>
              </div>
              <span className="font-label text-[11px] text-on-obsidian-muted block mt-1">
                All inclusive · Free doorstep delivery
              </span>
            </div>
          </motion.aside>
        </div>
      </main>
    </div>
  );
}
