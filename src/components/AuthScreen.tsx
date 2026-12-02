import React, { useState } from 'react';
import { motion } from 'motion/react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { UserProfile, Subscription, PrimaryGoal, PlanDuration } from '../types';
import { PRIMARY_GOALS, PLAN_DURATIONS, isBengaluruPincode, getPerMealRate } from '../constants';

interface AuthScreenProps {
  subscription: Subscription;
  onProfileSubmit: (profile: UserProfile) => void;
  onBack: () => void;
  onViewMenu: () => void;
}

export default function AuthScreen({ subscription, onProfileSubmit, onBack, onViewMenu }: AuthScreenProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [pincode, setPincode] = useState('560');
  const [deliverySlot, setDeliverySlot] = useState<'morning' | 'lunch'>('morning');
  const [notes, setNotes] = useState('');
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState('');

  const currentGoal: PrimaryGoal = PRIMARY_GOALS.find(g => g.id === subscription.primaryGoalId) || PRIMARY_GOALS[0];
  const currentDuration: PlanDuration = PLAN_DURATIONS.find(d => d.id === subscription.durationId) || PLAN_DURATIONS[1];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!fullName.trim()) {
      setFormError('Please enter your full name.');
      return;
    }
    const cleanPhone = phone.replace(/\D/g, '');
    if (cleanPhone.length < 10) {
      setFormError('Please enter a valid 10-digit phone number.');
      return;
    }
    if (!address.trim()) {
      setFormError('Please provide your Bengaluru delivery address.');
      return;
    }
    const cleanPincode = pincode.trim();
    if (!isBengaluruPincode(cleanPincode)) {
      setFormError('Delivery is currently restricted to Bengaluru postal codes (560xxx).');
      return;
    }

    setIsSubmitting(true);
    try {
      const userProfile: UserProfile = {
        fullName: fullName.trim(),
        phoneNumber: cleanPhone,
        email: email.trim() || undefined,
        deliveryAddress: address.trim(),
        pincode: cleanPincode,
        deliverySlot,
        dietaryNotes: notes.trim() || undefined,
      };

      // Save lead to Firestore
      await addDoc(collection(db, 'leads'), {
        profile: userProfile,
        subscription: {
          ...subscription,
          status: 'active',
          updatedAt: serverTimestamp(),
        },
        submittedAt: serverTimestamp(),
      });

      onProfileSubmit(userProfile);
    } catch (error) {
      console.error("Submission failed, continuing with client state", error);
      // Fallback: Proceed so customer flow is never blocked by network/rules
      onProfileSubmit({
        fullName: fullName.trim(),
        phoneNumber: cleanPhone,
        email: email.trim() || undefined,
        deliveryAddress: address.trim(),
        pincode: cleanPincode,
        deliverySlot,
        dietaryNotes: notes.trim() || undefined,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-surface text-on-surface font-body min-h-screen flex flex-col">
      {/* Top Header */}
      <header className="w-full top-0 sticky z-50 glass-header border-b border-outline-variant/10 bg-surface/90 backdrop-blur-md">
        <div className="flex justify-between items-center px-6 md:px-12 py-4 max-w-7xl mx-auto">
          <div className="flex items-center gap-3">
            <button
              onClick={onBack}
              className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center hover:bg-surface-container-highest transition-colors"
              title="Back to Plan Customizer"
            >
              <span className="material-symbols-outlined text-lg">arrow_back</span>
            </button>
            <span className="text-2xl font-black text-on-surface italic font-headline tracking-tighter">
              FitOpus
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs font-semibold text-on-surface-variant">
            <button onClick={onViewMenu} className="hover:text-on-surface transition-colors">
              Menu Preview
            </button>
            <span className="bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full font-bold">
              Step 4 of 4: Checkout
            </span>
          </div>
        </div>
      </header>

      {/* Main Form Content */}
      <main className="flex-grow py-12 px-6 max-w-5xl mx-auto w-full">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Order Summary Column */}
          <div className="lg:col-span-5 order-2 lg:order-1 bg-[#0f172a] text-white p-6 md:p-8 rounded-3xl border border-white/10 space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1">
                Order Review
              </span>
              <h2 className="text-2xl font-headline font-bold text-white">
                {currentGoal.name} Plan
              </h2>
              <p className="text-xs text-slate-300 mt-1">
                {currentDuration.name} ({currentDuration.days} days) · {subscription.dietaryPreference}
              </p>
            </div>

            <div className="space-y-3 text-xs border-y border-white/10 py-4">
              <div className="flex justify-between items-center text-slate-300">
                <span>Daily Meals:</span>
                <span className="font-bold text-white">{subscription.mealsPerDay.join(' + ')}</span>
              </div>
              <div className="flex justify-between items-center text-slate-300">
                <span>Total Meals:</span>
                <span className="font-bold text-white">
                  {subscription.mealsPerDay.length * currentDuration.days} meals
                </span>
              </div>
              <div className="flex justify-between items-center text-slate-300">
                <span>Rate:</span>
                <span className="font-bold text-white">₹{Math.round(getPerMealRate(subscription.primaryGoalId, subscription.durationId))} / meal</span>
              </div>
              <div className="flex justify-between items-center text-slate-300">
                <span>Doorstep Delivery:</span>
                <span className="font-bold text-emerald-400">Included Free</span>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-baseline mb-1">
                <span className="text-xs uppercase font-bold text-slate-400">Total Amount</span>
                <span className="text-3xl font-headline font-black text-primary-fixed">
                  ₹{subscription.totalInvestment}
                </span>
              </div>
              <p className="text-[11px] text-slate-400">
                Inclusive of taxes, daily morning preparation, and thermal packaging.
              </p>
            </div>

            <div className="bg-white/5 rounded-xl p-4 text-xs text-slate-300 space-y-2 border border-white/5">
              <p className="flex items-center gap-2">
                <span className="material-symbols-outlined text-sm text-emerald-400">check</span>
                <span>Pay via UPI or card upon kitchen confirmation.</span>
              </p>
              <p className="flex items-center gap-2">
                <span className="material-symbols-outlined text-sm text-emerald-400">check</span>
                <span>WhatsApp support for daily schedule adjustments.</span>
              </p>
            </div>
          </div>

          {/* Form Details Column */}
          <div className="lg:col-span-7 order-1 lg:order-2 bg-surface rounded-3xl p-6 md:p-10 border border-outline-variant/30 shadow-sm space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-secondary block mb-1">
                Final Step
              </span>
              <h1 className="text-2xl sm:text-3xl font-headline font-black text-on-surface">
                Delivery Details
              </h1>
              <p className="text-xs sm:text-sm text-on-surface-variant mt-1 font-medium">
                Where and when should we deliver your daily meals in Bengaluru?
              </p>
            </div>

            {formError && (
              <div className="p-3.5 rounded-xl bg-red-50 text-red-700 text-xs font-semibold border border-red-200">
                {formError}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="font-bold uppercase tracking-wider text-on-surface-variant block">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Aditya Verma"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-outline-variant bg-surface font-medium text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/40"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-bold uppercase tracking-wider text-on-surface-variant block">
                    Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="9876543210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-outline-variant bg-surface font-medium text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/40"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="font-bold uppercase tracking-wider text-on-surface-variant block">
                  Email Address (For weekly invoice)
                </label>
                <input
                  type="email"
                  placeholder="aditya@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-outline-variant bg-surface font-medium text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/40"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-bold uppercase tracking-wider text-on-surface-variant block">
                  Bengaluru Delivery Address *
                </label>
                <textarea
                  required
                  rows={2}
                  placeholder="Flat No, Wing, Apartment/Tech Park Name, Street / Sector"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-outline-variant bg-surface font-medium text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/40 resize-none"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="font-bold uppercase tracking-wider text-on-surface-variant block">
                    Postal Code (Bengaluru 560xxx) *
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={6}
                    placeholder="560102"
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-outline-variant bg-surface font-medium text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/40"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-bold uppercase tracking-wider text-on-surface-variant block">
                    Preferred Delivery Slot
                  </label>
                  <select
                    value={deliverySlot}
                    onChange={(e) => setDeliverySlot(e.target.value as any)}
                    className="w-full px-4 py-3 rounded-xl border border-outline-variant bg-surface font-medium text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/40"
                  >
                    <option value="morning">Morning (7:00 AM – 8:30 AM)</option>
                    <option value="lunch">Lunch (12:00 PM – 1:30 PM)</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="font-bold uppercase tracking-wider text-on-surface-variant block">
                  Dietary Quirks or Delivery Instructions (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Leave with building security / Low salt preferred"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-outline-variant bg-surface font-medium text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/40"
                />
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-primary-container text-on-primary-container py-4 rounded-full font-headline font-bold text-base hover:scale-[1.02] active:scale-95 transition-all shadow-md flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <span>Confirming Subscription...</span>
                  ) : (
                    <>
                      <span>Start My FitOpus Plan (₹{subscription.totalInvestment})</span>
                      <span className="material-symbols-outlined text-base">arrow_forward</span>
                    </>
                  )}
                </button>
                <p className="text-[11px] text-center text-on-surface-variant/70 mt-3 font-medium">
                  We will contact you via WhatsApp with delivery confirmation & meal dispatch tracking.
                </p>
              </div>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}
