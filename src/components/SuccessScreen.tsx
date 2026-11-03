import { motion } from 'motion/react';
import { UserProfile, Subscription, PrimaryGoal, PlanDuration } from '../types';
import { PRIMARY_GOALS, PLAN_DURATIONS } from '../constants';

interface SuccessScreenProps {
  userProfile: UserProfile | null;
  subscription: Subscription;
  onBackHome: () => void;
}

export default function SuccessScreen({ userProfile, subscription, onBackHome }: SuccessScreenProps) {
  const currentGoal: PrimaryGoal = PRIMARY_GOALS.find(g => g.id === subscription.primaryGoalId) || PRIMARY_GOALS[0];
  const currentDuration: PlanDuration = PLAN_DURATIONS.find(d => d.id === subscription.durationId) || PLAN_DURATIONS[1];

  return (
    <div className="bg-surface text-on-surface font-body min-h-screen relative flex flex-col p-6 overflow-hidden">
      {/* Top Bar */}
      <nav className="w-full top-0 sticky z-50 glass-header border-b border-outline-variant/10 rounded-full mt-2 max-w-7xl mx-auto shadow-xs bg-surface/90 backdrop-blur-md">
        <div className="flex justify-between items-center px-8 py-4">
          <span className="text-2xl font-black text-on-surface tracking-tighter italic font-headline">
            FitOpus
          </span>
          <button 
            onClick={onBackHome}
            className="text-xs font-bold uppercase tracking-wider text-on-surface-variant hover:text-on-surface transition-colors"
          >
            ← Back to Home
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow flex items-center justify-center py-12 px-4 relative">
        <div className="max-w-4xl w-full grid md:grid-cols-12 gap-8 items-center">
          {/* Confirmation Message */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-900 text-xs font-bold px-3 py-1 rounded-full">
              <span className="material-symbols-outlined text-sm">check_circle</span>
              Order Registered Successfully
            </div>

            <h1 className="text-4xl sm:text-6xl font-display font-extrabold text-on-surface tracking-tight leading-tight">
              You're all set, <br />
              <span className="text-secondary italic">{userProfile?.fullName || 'Health Seeker'}.</span>
            </h1>

            <p className="text-base text-on-surface-variant font-medium leading-relaxed">
              Your {currentGoal.name} subscription ({currentDuration.name}) has been received. Our culinary team will contact you via WhatsApp to finalize your delivery slot and kick off your first delivery.
            </p>

            {/* Next Steps Timeline */}
            <div className="bg-surface-container-low rounded-2xl p-6 border border-outline-variant/20 space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">
                What happens next?
              </h3>
              <div className="space-y-3 text-xs">
                <div className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-bold text-[10px] mt-0.5">1</span>
                  <div>
                    <strong className="block text-on-surface">Kitchen Queue Confirmation</strong>
                    <span className="text-on-surface-variant">We verify your delivery address ({userProfile?.pincode || 'Bengaluru'}) and dietary quirks.</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-bold text-[10px] mt-0.5">2</span>
                  <div>
                    <strong className="block text-on-surface">WhatsApp Dispatch Update</strong>
                    <span className="text-on-surface-variant">You'll receive an instant confirmation text with meal timing details.</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-bold text-[10px] mt-0.5">3</span>
                  <div>
                    <strong className="block text-on-surface">First Morning Delivery</strong>
                    <span className="text-on-surface-variant">Fresh meals arrive thermal-sealed at your doorstep before 8:30 AM.</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <button 
                onClick={onBackHome}
                className="bg-on-surface text-surface py-4 px-8 rounded-full font-headline font-bold text-sm hover:scale-105 active:scale-95 transition-all shadow-md text-center"
              >
                Return to FitOpus Home
              </button>
            </div>
          </motion.div>

          {/* Receipt Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="md:col-span-5 bg-[#0f172a] text-white p-6 rounded-3xl border border-white/10 space-y-4 shadow-xl text-xs"
          >
            <div className="border-b border-white/10 pb-3 flex justify-between items-center">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Order Summary</span>
              <span className="text-[10px] bg-white/10 text-emerald-400 px-2 py-0.5 rounded-full font-bold">Confirmed</span>
            </div>

            <div className="space-y-2 text-slate-300">
              <div className="flex justify-between">
                <span>Goal:</span>
                <strong className="text-white">{currentGoal.name}</strong>
              </div>
              <div className="flex justify-between">
                <span>Plan:</span>
                <strong className="text-white">{currentDuration.name}</strong>
              </div>
              <div className="flex justify-between">
                <span>Meals / Day:</span>
                <strong className="text-white">{subscription.mealsPerDay.join(', ')}</strong>
              </div>
              <div className="flex justify-between">
                <span>Preference:</span>
                <strong className="text-white">{subscription.dietaryPreference}</strong>
              </div>
              <div className="flex justify-between">
                <span>Contact:</span>
                <strong className="text-white">{userProfile?.phoneNumber || '—'}</strong>
              </div>
              <div className="flex justify-between">
                <span>Pincode:</span>
                <strong className="text-white">{userProfile?.pincode || '—'}</strong>
              </div>
            </div>

            <div className="border-t border-white/10 pt-3">
              <div className="flex justify-between items-baseline">
                <span className="text-xs uppercase font-bold text-slate-400">Total Investment</span>
                <span className="text-2xl font-headline font-black text-primary-fixed">
                  ₹{subscription.totalInvestment}
                </span>
              </div>
              <span className="text-[10px] text-slate-400 block mt-0.5">
                All inclusive · Free doorstep delivery
              </span>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
