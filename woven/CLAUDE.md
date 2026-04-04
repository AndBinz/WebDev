# Woven — Project Guide

A Next.js 14 fashion landing page where users hide secret messages inside QR codes printed on shirts.

---

## Running locally

```bash
cd woven
npm install
npm run dev
```

Then open **http://localhost:3000**.

---

## Project structure

```
woven/
├── app/
│   ├── globals.css              # CSS variables, animations, scrolling strip
│   ├── layout.tsx               # Fonts, metadata, root HTML
│   ├── page.tsx                 # Assembles all sections
│   ├── api/checkout/route.ts    # Stripe Checkout API
│   └── success/page.tsx         # Post-payment thank-you page
├── components/
│   ├── Nav.tsx                  # Fixed top navigation
│   ├── Hero.tsx                 # Two-column hero + person photo cards
│   ├── SecretComposer.tsx       # QR generator, colour picker, shirt preview
│   ├── ProofStrip.tsx           # Scrolling blue ticker
│   ├── SecretSection.tsx        # Dark "only scanners know" section
│   ├── Gallery.tsx              # Photo grid
│   ├── HowItWorks.tsx           # Three-step cards
│   ├── Reviews.tsx              # Customer review cards
│   ├── CtaBanner.tsx            # Bottom call-to-action
│   └── Footer.tsx
├── lib/
│   └── stripe.ts                # Stripe client singleton
└── .env.example                 # Required environment variables
```

---

## Changing photos

Photos come from Unsplash. To swap one out, find the `src:` line in the relevant component and replace the URL.

**Hero person cards** — `components/Hero.tsx`
```ts
src: 'https://images.unsplash.com/photo-XXXXXXXXXX?w=600&h=900&fit=crop&q=80'
```

**Gallery grid** — `components/Gallery.tsx`
```ts
src: 'https://images.unsplash.com/photo-XXXXXXXXXX?w=720&q=80'
```

To find a photo ID go to [unsplash.com](https://unsplash.com), click a photo, and copy the ID from the URL (the part after `photo-`).

---

## Changing text

| What to change | File |
|---|---|
| Main headline ("Hide a secret inside your shirt") | `components/Hero.tsx` |
| Scrolling ticker items | `components/ProofStrip.tsx` |
| "Only scanners know" section | `components/SecretSection.tsx` |
| How it works steps | `components/HowItWorks.tsx` |
| Review quotes | `components/Reviews.tsx` |
| Bottom CTA banner | `components/CtaBanner.tsx` |
| Footer links | `components/Footer.tsx` |

---

## Changing colours

All colours are defined in `tailwind.config.ts`:

```ts
colors: {
  bg:       '#C8E6C9',   // pastel green background
  forest:   '#2B82C9',   // blue — main accent & buttons
  sun:      '#F9E03B',   // yellow highlights
  ink:      '#0D2A4A',   // dark navy text
  skyblue:  '#81D4FA',   // baby blue
}
```

Change any hex value and the whole site updates automatically.

---

## Stripe setup

1. Create a free account at [stripe.com](https://stripe.com)
2. Go to **Developers → API keys**
3. Copy your keys into a `.env.local` file:

```
STRIPE_SECRET_KEY=sk_test_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

The checkout flow:
- User types secret → picks shirt colour → clicks "Order this shirt"
- App calls `/api/checkout` → creates a Stripe Checkout Session
- User is redirected to Stripe's hosted checkout page (handles payment + shipping)
- On success → redirected to `/success`

The secret message and shirt colour are stored in the Stripe session metadata so you can see them in the Stripe dashboard against each order.

---

## Deploying to Vercel

1. Push to GitHub
2. Go to [vercel.com](https://vercel.com) → **New Project** → import your repo
3. Set the **Root Directory** to `woven`
4. Add these environment variables in Vercel's dashboard:

| Variable | Value |
|---|---|
| `STRIPE_SECRET_KEY` | `sk_live_...` |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | `pk_live_...` |
| `NEXT_PUBLIC_APP_URL` | `https://your-site.vercel.app` |

5. Click **Deploy**

---

## Saving changes to GitHub

After editing any file:

```bash
git add .
git commit -m "describe what you changed"
git push
```
