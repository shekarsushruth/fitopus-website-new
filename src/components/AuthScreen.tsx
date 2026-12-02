import React, { useState } from 'react';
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

export default function AuthScreen({
  subscription,
  onProfileSubmit,
  onBack,
  onViewMenu,
}: AuthScreenProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [pincode, setPincode] = useState('560');
  const [deliverySlot, setDeliverySlot] = useState<'morning' | 'lunch'>('morning');
  const [notes, setNotes] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState('');

  const currentGoal: PrimaryGoal =
    PRIMARY_GOALS.find((g) => g.id === subscription.primaryGoalId) || PRIMARY_GOALS[0];
  const currentDuration: PlanDuration =
    PLAN_DURATIONS.find((d) => d.id === subscription.durationId) || PLAN_DURATIONS[1];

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
      console.error('Submission failed, continuing with client state', error);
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
    <div className="bg-surface text-on-surface font-body min-h-screen flex flex-col antialiased selection:bg-primary selection:text-on-primary">
      {/* Dark Architectural Top Header */}
      <header className="sticky top-0 z-50 border-b border-obsidian-border bg-obsidian/95 text-on-obsidian backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 py-4 gap-4">
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onBack}
              className="h-9 w-9 rounded-full border border-obsidian-border bg-obsidian-elevated flex items-center justify-center text-on-obsidian hover:border-primary hover:text-primary transition-colors cursor-pointer"
              title="Back to Plan Customizer"
              aria-label="Back to Plan Customizer"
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

          <div className="flex items-center gap-3 sm:gap-5 shrink-0">
            <button
              type="button"
              onClick={onViewMenu}
              className="hidden sm:inline-block font-label text-xs uppercase tracking-wider text-on-obsidian-muted hover:text-primary transition-colors cursor-pointer"
            >
              Menu Preview
            </button>
            <span className="inline-flex items-center rounded-full bg-primary px-3.5 py-1 font-label text-[11px] font-semibold uppercase tracking-wider text-on-primary whitespace-nowrap">
              Final Step · Checkout
            </span>
          </div>
        </div>
      </header>

      {/* Main Form Content */}
      <main className="flex-1 py-10 md:py-14 px-5 sm:px-8 mx-auto max-w-6xl w-full">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Obsidian Order Summary Column */}
          <aside className="lg:col-span-5 order-2 lg:order-1 rounded-3xl bg-obsidian text-on-obsidian p-6 md:p-8 border border-obsidian-border space-y-6">
            <div>
              <span className="font-label text-xs uppercase tracking-wider text-primary block mb-1.5">
                Order Review
              </span>
              <h2 className="font-headline text-2xl sm:text-3xl font-bold text-on-obsidian">
                {currentGoal.name} Plan
              </h2>
              <p className="font-label text-xs text-on-obsidian-muted mt-1.5">
                {currentDuration.name} ({currentDuration.days} days) · {subscription.dietaryPreference}
              </p>
            </div>

            <div className="space-y-3 text-xs border-y border-obsidian-border py-5">
              <div className="flex justify-between items-center gap-3">
                <span className="text-on-obsidian-muted">Daily Meals</span>
                <span className="font-bold text-on-obsidian text-right">
                  {subscription.mealsPerDay.join(' + ')}
                </span>
              </div>
              <div className="flex justify-between items-center gap-3">
                <span className="text-on-obsidian-muted">Total Meals</span>
                <span className="font-bold text-on-obsidian tabular-nums">
                  {subscription.mealsPerDay.length * currentDuration.days} meals
                </span>
              </div>
              <div className="flex justify-between items-center gap-3">
                <span className="text-on-obsidian-muted">Rate</span>
                <span className="font-bold text-on-obsidian tabular-nums">
                  ₹{Math.round(getPerMealRate(subscription.primaryGoalId, subscription.durationId))} / meal
                </span>
              </div>
              <div className="flex justify-between items-center gap-3">
                <span className="text-on-obsidian-muted">Doorstep Delivery</span>
                <span className="font-label text-[11px] font-semibold uppercase text-primary">
                  Included Free
                </span>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-baseline mb-1.5">
                <span className="font-label text-xs uppercase tracking-wider text-on-obsidian-muted">
                  Total Amount
                </span>
                <span className="font-display text-4xl font-extrabold text-primary tabular-nums">
                  ₹{subscription.totalInvestment}
                </span>
              </div>
              <p className="font-body text-xs text-on-obsidian-muted leading-5">
                Inclusive of taxes, daily morning preparation, and thermal-sealed packaging.
              </p>
            </div>

            <div className="rounded-2xl bg-obsidian-elevated border border-obsidian-border p-4 text-xs text-on-obsidian-muted space-y-2.5">
              <p className="flex items-start gap-2.5">
                <span className="material-symbols-outlined text-sm text-primary mt-0.5 shrink-0" aria-hidden="true">
                  check_circle
                </span>
                <span>Pay via UPI or card upon kitchen confirmation.</span>
              </p>
              <p className="flex items-start gap-2.5">
                <span className="material-symbols-outlined text-sm text-primary mt-0.5 shrink-0" aria-hidden="true">
                  check_circle
                </span>
                <span>WhatsApp support for daily schedule pauses or adjustments.</span>
              </p>
            </div>
          </aside>

          {/* Delivery Details Form Column */}
          <section className="lg:col-span-7 order-1 lg:order-2 rounded-3xl bg-surface-container-lowest p-6 sm:p-8 md:p-10 border border-outline-variant space-y-6">
            <div className="border-b border-outline-variant pb-5">
              <span className="font-label text-xs font-medium uppercase tracking-wider text-secondary block mb-1.5">
                Delivery Dispatch · Bengaluru
              </span>
              <h1 className="font-headline text-3xl sm:text-4xl font-extrabold tracking-tight text-on-surface">
                Delivery Details
              </h1>
              <p className="font-body text-sm text-on-surface-variant mt-1.5">
                Where and when should we deliver your daily meals in Bengaluru?
              </p>
            </div>

            {formError && (
              <div className="p-4 rounded-2xl bg-red-50 text-red-800 text-xs font-semibold border border-red-200 flex items-center gap-2">
                <span className="material-symbols-outlined text-base shrink-0" aria-hidden="true">
                  error
                </span>
                <span>{formError}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="font-label text-[11px] font-semibold uppercase tracking-wider text-on-surface-variant block">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Aditya Verma"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-outline-variant bg-surface font-body text-sm text-on-surface placeholder:text-outline focus:outline-none focus:border-obsidian focus:ring-2 focus:ring-primary transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-label text-[11px] font-semibold uppercase tracking-wider text-on-surface-variant block">
                    Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="9876543210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-outline-variant bg-surface font-body text-sm text-on-surface placeholder:text-outline focus:outline-none focus:border-obsidian focus:ring-2 focus:ring-primary transition-all tabular-nums"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="font-label text-[11px] font-semibold uppercase tracking-wider text-on-surface-variant block">
                  Email Address (For weekly invoice)
                </label>
                <input
                  type="email"
                  placeholder="aditya@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-outline-variant bg-surface font-body text-sm text-on-surface placeholder:text-outline focus:outline-none focus:border-obsidian focus:ring-2 focus:ring-primary transition-all"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-label text-[11px] font-semibold uppercase tracking-wider text-on-surface-variant block">
                  Bengaluru Delivery Address *
                </label>
                <textarea
                  required
                  rows={2}
                  placeholder="Flat No, Wing, Apartment/Tech Park Name, Street / Sector"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-outline-variant bg-surface font-body text-sm text-on-surface placeholder:text-outline focus:outline-none focus:border-obsidian focus:ring-2 focus:ring-primary transition-all resize-none"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="font-label text-[11px] font-semibold uppercase tracking-wider text-on-surface-variant block">
                    Postal Code (Bengaluru 560xxx) *
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={6}
                    placeholder="560102"
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-outline-variant bg-surface font-body text-sm text-on-surface placeholder:text-outline focus:outline-none focus:border-obsidian focus:ring-2 focus:ring-primary transition-all tabular-nums"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-label text-[11px] font-semibold uppercase tracking-wider text-on-surface-variant block">
                    Preferred Delivery Slot
                  </label>
                  <select
                    value={deliverySlot}
                    onChange={(e) => setDeliverySlot(e.target.value as 'morning' | 'lunch')}
                    className="w-full px-4 py-3 rounded-xl border border-outline-variant bg-surface font-body text-sm text-on-surface focus:outline-none focus:border-obsidian focus:ring-2 focus:ring-primary transition-all"
                  >
                    <option value="morning">Morning (7:00 AM – 8:30 AM)</option>
                    <option value="lunch">Lunch (12:00 PM – 1:30 PM)</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="font-label text-[11px] font-semibold uppercase tracking-wider text-on-surface-variant block">
                  Dietary Quirks or Delivery Instructions (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Leave with building security / Low salt preferred"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-outline-variant bg-surface font-body text-sm text-on-surface placeholder:text-outline focus:outline-none focus:border-obsidian focus:ring-2 focus:ring-primary transition-all"
                />
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full rounded-full bg-primary text-on-primary py-4 px-8 font-body text-sm sm:text-base font-bold hover:bg-obsidian hover:text-on-obsidian transition-colors active:scale-95 flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
                >
                  {isSubmitting ? (
                    <span>Confirming Subscription...</span>
                  ) : (
                    <>
                      <span>Start My Fitopus Plan (₹{subscription.totalInvestment})</span>
                      <span className="material-symbols-outlined text-base" aria-hidden="true">
                        arrow_forward
                      </span>
                    </>
                  )}
                </button>
                <p className="font-label text-[11px] text-center text-on-surface-variant mt-3">
                  We will contact you via WhatsApp with delivery confirmation &amp; meal dispatch tracking.
                </p>
              </div>
            </form>
          </section>
        </div>
      </main>
    </div>
  );
}
