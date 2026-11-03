# Roots by Fitopus — Artisanal Microgreens Storefront & Experience

Deliver a dedicated, high-end botanical subpage for **Roots by Fitopus** — an urban hydroponic microgreens brand grown locally in Bengaluru. The page features a grounded, earthy, and organic visual identity contrasting with Fitopus's vibrant fitness meal delivery app, showcasing eight harvest varieties, nutritional deep-dives, culinary pairings, and a seamless consumer-psychology-driven slide-over cart that compiles structured order details for WhatsApp checkout (`+91 8073104291`).

---

## User Review & Critical Decisions

> [!IMPORTANT]
> The following key UX and catalog decisions were confirmed during Phase 1 clarification:
> - **Discovery & Navigation**: Accessible via a dedicated navigation link ("Roots Microgreens") in the top bar and a prominent organic promo badge on the main Fitopus hero.
> - **Checkout Flow**: Slide-over interactive cart drawer with live quantity adjustments, subtotal calculation, delivery preferences, and a single-click formatted WhatsApp order trigger to `+91 8073104291`.
> - **Product Specification**: Standard 30g harvest boxes (as specified on the packaging label) plus a curated "Chef's Mix Box" multi-variety bundle.
> - **Brand Aesthetics**: Deep forest olive (`#1F2E20`), warm artisanal stone parchment (`#F6F3EC`), muted botanical greens, and gold/ochre accents inspired directly by the provided packaging label reference.

---

## 1. Overview & Core Concept

### What It Does
**Roots by Fitopus** introduces an artisanal, pesticide-free, hydroponically grown microgreen storefront. Visitors can learn why microgreens contain up to 40× the nutrient density of mature greens, explore everyday ways to incorporate them into meals (salads, smoothies, warm bowls, artisanal toasts, and wraps), add their favorite varieties to an interactive cart, and place immediate harvest orders via WhatsApp.

### Target Audience & Persona
- Health-conscious urban professionals, fitness enthusiasts, and home chefs in Bengaluru seeking living, enzyme-rich greens harvested on the day of delivery.
- Existing Fitopus meal subscription customers looking to supplement their home cooking with fresh culinary greens.

### Key Value Delivered
- **Living Nutrition**: Freshly harvested in Bengaluru, pesticide-free, clean hydroponic cultivation.
- **Frictionless WhatsApp Commerce**: In India, conversational commerce via WhatsApp offers highest completion rates without tedious multi-step checkouts or mandatory account creation.

---

## 2. User Experience & Visual Design

### Key User Flows
1. **Hero & Brand Immersion**:
   - Visitors land on a calm, premium botanical hero with the official Roots emblem, "Small Greens, Bigger Tomorrows", Bengaluru harvest origin, and a quick "Explore Varieties" CTA.
2. **Product Catalog & Quick-Add**:
   - A grid of all 8 microgreens: Sunflower, Peas, Radish White, Broccoli (Round Green), Red Cabbage, Amaranthus, Pink Radish, and the Signature Mix Box.
   - Each card displays taste notes, nutrient highlights, pack size (30g), price (₹120–₹190, with Mix Box at ₹220), and quick "Add to Cart" button with instant tactile feedback.
3. **Why Microgreens Are Amazing (The Science & Nutrition)**:
   - Visual breakdown of the microgreen advantage: 40× concentrated phytonutrients, living enzymes, pesticide-free indoor climate control, zero wilt guarantee.
4. **How to Enjoy (Culinary Pairings)**:
   - Interactive pairing cards mirroring the product packaging iconography: *Salads, Sandwiches, Wraps, Soups, Smoothies, and Nourish Bowls*.
5. **Slide-Over Cart & WhatsApp Dispatch**:
   - Floating cart button with live item count badge.
   - Slide-over drawer displaying selected varieties, quantity steppers, subtotal, customer delivery area (e.g. Bengaluru pincode/area), and an automated formatted WhatsApp message generator with a direct WhatsApp button.

### Visual Identity & Theme Tokens
- **Background**: `#F7F4EE` (Warm unbleached paper / natural linen) and `#EFEAE0` (structural surfaces).
- **Primary Brand Color**: `#1F2E20` (Deep botanical forest green, matching the logo).
- **Secondary Accent**: `#8C9B7A` (Soft sage sprout) and `#C28B52` (Warm earthy terracotta/ochre).
- **Text & Contrast**: High-contrast `#151E16` on stone canvas for WCAG AA compliance.
- **Card Styling**: Hairline borders (`border border-[#DDD7C9]`), 16px soft radii, zero neon glow, zero pill sandwiches.

```
Roots Palette:
┌─────────────────────────┬─────────────────────────┬─────────────────────────┐
│ Primary: Forest Green   │ Canvas: Linen Stone     │ Accent: Sage / Ochre    │
│ #1F2E20                 │ #F7F4EE                 │ #8C9B7A / #C28B52       │
└─────────────────────────┴─────────────────────────┴─────────────────────────┘
```

---

## 3. Key Product Decisions & Trade-Offs

### Decision 1: Dedicated View Route within Fitopus SPA
- **Chosen Approach**: Integrated subpage route (`state.step === 'roots'`) in `App.tsx` with dedicated navigation headers for both "Fitopus Meals" and "Roots Microgreens", plus browser scroll restoration.
- **Why**: Eliminates page reload latency, allows customers to toggle between weekly meal subscriptions and fresh microgreen harvest boxes effortlessly, and keeps the code unified.
- **Alternative Considered**: External domain or separate bundle. Dismissed because keeping it within Fitopus leverages existing user traffic and unified brand trust.

### Decision 2: WhatsApp Conversational Order Dispatch
- **Chosen Approach**: When the user clicks "Order via WhatsApp" in the cart drawer, the app constructs a pre-formatted, polite message with item breakdown, total quantity, total price, and asks for delivery details, opening `https://wa.me/918073104291?text=...`.
- **Why**: Zero checkout friction, builds high customer trust for fresh local farm produce, and allows real-time harvest scheduling directly with the farm manager.

### Decision 3: Complete 8-Item Botanical Catalog
- **Products included**:
  1. *Sunflower Microgreens* — Nutty, crunchy, rich in Vitamin E & plant protein.
  2. *Pea Shoots* — Sweet, tender, high in Vitamin A, C, and folic acid.
  3. *Radish White* — Spicy, zesty kick, natural digestive booster with Vitamin C.
  4. *Broccoli (Round Green)* — Mild earthy flavor, packed with sulforaphane.
  5. *Red Cabbage* — Vivid purple stems, sweet brassica crunch, high in anthocyanins.
  6. *Amaranthus* — Stunning magenta-red leaves, earthy taste, iron and carotenoid rich.
  7. *Pink Radish* — Peppery and vibrant pink stems, rich in antioxidants and enzymes.
  8. *Roots Signature Mix Box (Bundle)* — Curated balanced blend of 4 seasonal favorites.

---

## 4. Technical Architecture & Component Structure

### Architecture & Component Diagram

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                                   App.tsx                                   │
│                  (Manages state.step: 'landing' | 'roots' | ...)             │
└───────────────────────┬─────────────────────────────┬───────────────────────┘
                        │                             │
                        ▼                             ▼
              ┌──────────────────┐          ┌───────────────────────────┐
              │  LandingScreen   │          │     RootsScreen.tsx       │
              │  (Fitopus Meals) │          │ (Roots by Fitopus Store)  │
              └────────┬─────────┘          └─────────────┬─────────────┘
                       │                                  │
      ┌────────────────┴────────────────┐                 │
      │ TopNav: "Roots Microgreens" link│                 │
      │ Hero Banner: Roots Promo Badge  │                 │
      └─────────────────────────────────┘                 │
                                                          │
          ┌───────────────────────────────────────────────┴───────────────────┐
          │                                                                   │
          ▼                                                                   ▼
┌────────────────────────────┐                                  ┌────────────────────────────┐
│      RootsNavbar.tsx       │                                  │     RootsCartDrawer.tsx    │
│  - Official Roots logo     │                                  │  - Slide-over panel        │
│  - Back to Fitopus Meals   │                                  │  - Line items & steppers   │
│  - Cart Trigger with count │                                  │  - WhatsApp dispatch link  │
└────────────────────────────┘                                  └────────────────────────────┘
          │
          ├───────────────────────────────────────────────────────────────────┐
          ▼                                                                   ▼
┌────────────────────────────┐                                  ┌────────────────────────────┐
│      RootsHero.tsx         │                                  │     RootsCatalog.tsx       │
│  - "Small greens, bigger   │                                  │  - 8 microgreen varieties  │
│     tomorrows" narrative   │                                  │  - Nutritional badges      │
│  - Packaging label seal    │                                  │  - Direct "Add to Cart"    │
└────────────────────────────┘                                  └────────────────────────────┘
          │
          ├───────────────────────────────────────────────────────────────────┐
          ▼                                                                   ▼
┌────────────────────────────┐                                  ┌────────────────────────────┐
│      RootsWhySection.tsx   │                                  │     RootsHowToSection.tsx  │
│  - 40x nutrient density    │                                  │  - 6 culinary ways to use  │
│  - Clean hydroponics       │                                  │  - Salads, bowls, smoothies│
│  - Bengaluru local harvest │                                  │  - Chef storage guidelines │
└────────────────────────────┘                                  └────────────────────────────┘
```

### Data Model & Cart State
```typescript
export interface MicrogreenProduct {
  id: string;
  name: string;
  botanicalName?: string;
  flavor: string;
  keyBenefits: string[];
  netWeight: string; // '30 g'
  price: number; // in INR
  badge?: string;
  colorTheme: {
    leafColor: string;
    stemColor: string;
    bgTint: string;
  };
}

export interface CartItem {
  product: MicrogreenProduct;
  quantity: number;
}
```

### WhatsApp Message Formatter
```typescript
function generateWhatsAppMessage(items: CartItem[], customerArea: string) {
  const lineItems = items
    .map(i => `• ${i.product.name} (30g) x${i.quantity} = ₹${i.product.price * i.quantity}`)
    .join('\n');
  const total = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
  return encodeURIComponent(
    `Hello Roots by Fitopus! 🌱\n\nI would like to order fresh microgreens:\n\n${lineItems}\n\n*Total: ₹${total}*\nDelivery Area: ${customerArea || 'Bengaluru'}\n\nPlease confirm availability and harvest delivery time!`
  );
}
```

---

## 5. Verification & Acceptance Criteria

1. **Navigation Check**: Users can click "Roots Microgreens" from the main header or the hero promo pill to smoothly transition to the Roots subpage, and return to Fitopus anytime.
2. **Catalog Integrity**: All 8 microgreen varieties are displayed with accurate 30g harvest weights, taste descriptions, and prices.
3. **Cart & WhatsApp Linkage**: Adding items dynamically updates the slide-over cart; clicking "Order on WhatsApp" opens WhatsApp with `+91 8073104291` and a clean order manifest.
4. **Educational Sections**: Both "Why Microgreens" and "How to Enjoy" sections are richly populated with authentic botanical information and culinary pairing ideas based on the provided label design.
5. **Aesthetic Consistency**: The UI adheres to the classy, minimalist, earthy packaging label provided by the user, avoiding generic AI slop.
6. **Zero Build Errors**: Clean `lint_applet` and `compile_applet` execution.
