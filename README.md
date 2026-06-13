# MSP Car Detailing Studio — Website

A cinematic, dark-luxury marketing website for **MSP Car Detailing Studio**, built with Next.js 15 (App Router), Tailwind CSS, Framer Motion and GSAP ScrollTrigger.

---

## 1. Folder Structure

```
msp-detailing/
├── app/
│   ├── layout.tsx        # Root layout, fonts, metadata
│   ├── page.tsx          # Assembles all sections
│   └── globals.css       # Tailwind layers + design tokens (glass cards, gradients)
├── components/
│   ├── Navbar.tsx         # Sticky glass navbar + mobile menu
│   ├── Hero.tsx           # Fullscreen cinematic hero + floating stats
│   ├── TrustSection.tsx   # Google rating + animated counters
│   ├── BeforeAfter.tsx    # Drag-to-reveal before/after sliders
│   ├── Services.tsx       # Hover-animated service grid
│   ├── WhyChoose.tsx      # Luxury feature blocks
│   ├── Gallery.tsx         # Masonry-style animated gallery
│   ├── Reviews.tsx          # Filterable glass review cards (horizontal scroll)
│   ├── ReviewsWall.tsx       # Infinite-scrolling Google reviews wall
│   ├── CTA.tsx               # Booking / WhatsApp call-to-action
│   ├── Footer.tsx            # Contact, location, hours, socials
│   ├── Counter.tsx            # Animated number counter
│   ├── MagneticButton.tsx     # Magnetic hover CTA button
│   └── ScrollFX.tsx           # GSAP ScrollTrigger parallax + fade-up setup
├── lib/
│   └── data.ts            # All copy, stats, reviews, services & image data
├── public/
│   └── logo.webp           # MSP Car Detailing Studio logo (uploaded asset)
├── tailwind.config.ts      # Design tokens: colors, fonts, animations
├── postcss.config.js
├── next.config.js
├── tsconfig.json
└── package.json
```

---

## 2. Design System

| Token | Value | Use |
|---|---|---|
| `obsidian` | `#07070A` | Primary background |
| `charcoal` | `#14141B` | Alternate section background |
| `panel` | `#1C1C24` | Cards / tiles |
| `gold` | `#F2B807` (light `#FFD75E`, dim `#B8860B`) | Primary accent, sourced from the MSP logo |
| `steel` | `#9AA0AC` | Secondary / muted text |
| `bone` | `#F4F1EA` | Primary text on dark |
| `crimson` | `#D6332A` | Rare highlight (matches polisher accent in logo) |

**Typography**
- Display: `Oswald` — bold, condensed, industrial (echoes the logo wordmark)
- Body: `Inter`
- Mono/data: `Space Mono` — used for eyebrows, tags, stats

**Signature element:** the *Polish Sweep* — a diagonal gold light streak that animates across the hero, evoking a buffer pad polishing a panel. The same easing/gradient language reappears in the gold text gradient and hover states throughout.

---

## 3. Installation

```bash
# 1. Create project folder & copy files
mkdir msp-detailing && cd msp-detailing
# (copy all generated files into this folder, preserving structure)

# 2. Install dependencies
npm install

# 3. Run the development server
npm run dev
```

Visit `http://localhost:3000`.

### Production build

```bash
npm run build
npm run start
```

---

## 4. Content Configuration

All editable content lives in **`lib/data.ts`**:

- `studio` — phone, WhatsApp number, email, address, hours, social links
- `trustStats` — Google rating, review count, cars detailed, years of experience
- `reviews` — categorized testimonials (Quality / Ceramic Coating / Paint Protection / Customer Service)
- `services` — service cards (title, description, image)
- `whyChoose` — feature blocks
- `beforeAfterSets` — before/after image pairs
- `galleryImages` — masonry gallery images
- `googleReviews` — infinite scroll wall content

> Replace the Unsplash placeholder URLs with real studio photography before launch. Update `studio.whatsapp` (international format, no `+` or spaces) and `studio.phone` with the real business numbers.

---

## 5. Animations Used

- **Framer Motion** — page-load reveals, scroll-triggered fade/scale-ins, magnetic buttons, animated counters, review card transitions.
- **GSAP ScrollTrigger** (`components/ScrollFX.tsx`) — hero background parallax (`data-parallax` attribute) and `.gsap-fade` scroll reveals.
- **CSS keyframes** (Tailwind config) — gold "polish sweep" hero animation, infinite marquee for the Google reviews wall.

---

## 6. Deployment (Vercel)

### Option A — Vercel CLI

```bash
npm install -g vercel
vercel login
vercel        # first deploy, follow prompts
vercel --prod # production deploy
```

### Option B — GitHub + Vercel Dashboard

1. Push this project to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Framework preset: **Next.js** (auto-detected).
4. Build command: `next build` (default) — leave as is.
5. Output directory: leave as default (`.next`).
6. Click **Deploy**.

Every push to `main` will trigger an automatic production deployment; pull requests get preview deployments.

### Environment / Domain

- Add a custom domain under **Project → Settings → Domains**.
- No environment variables are required for the base site. If you later wire up a contact form or CMS, add the relevant keys under **Project → Settings → Environment Variables**.

---

## 7. Accessibility & Performance Notes

- `prefers-reduced-motion` is respected globally (animations collapse to near-instant).
- All interactive elements have visible focus states (`focus-visible` ring in gold).
- Images use `next/image` with responsive `sizes` for optimized delivery.
- Replace Unsplash remote images with locally hosted, compressed assets (WebP/AVIF) for best Lighthouse scores in production.
