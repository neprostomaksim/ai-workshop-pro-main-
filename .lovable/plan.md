# Landing Page: AI Workshop (890 ₽)

High-converting Russian landing for a 1-day AI workshop. Dark premium theme, electric purple + gold accents, Framer Motion animations throughout.

## Stack & setup

- TanStack Start (existing) + Tailwind v4 + Framer Motion (`motion/react`)
- Google Fonts: Unbounded (headings), Onest (body) — loaded via `<link>` in `__root.tsx` head
- Install: `motion` (Framer Motion for React)

## Design tokens (add to `src/styles.css`)

Add semantic tokens in oklch (converted from spec hex):
- `--background` → #0A0A0F
- `--surface` → #111118 (pain section)
- `--accent-electric` → #6C63FF
- `--accent-gold` → #F5C542
- `--foreground` → #FFFFFF
- `--muted-foreground` → #8B8B9E
- Gradients: `--gradient-cta` (purple→blue), `--gradient-hero-mesh` (dark + purple/gold mesh)
- Shadows: `--shadow-glow-purple`, `--shadow-glow-gold`
- Font families: `--font-display: "Unbounded"`, `--font-body: "Onest"`

## File structure

```
src/routes/index.tsx              → renders <Landing />
src/components/landing/
  Landing.tsx                     → page composition, section order
  Hero.tsx                        → headline, badges, CTA, particles, countdown
  CountdownTimer.tsx              → live JS countdown to target date (today + 14d)
  FloatingOrbs.tsx                → animated background orbs
  PainSection.tsx                 → 4-card pain grid
  ValueCalculator.tsx             → price reveal rows + 890 ₽ big number
  WhatYoullBuild.tsx              → 3 horizontal cards
  ProgramTimeline.tsx             → vertical timeline, 6 items
  BeforeAfter.tsx                 → 2-col comparison
  SpeedValue.tsx                  → 90h → 10h animated counters
  Testimonials.tsx                → 3 testimonial cards with abstract avatars
  FinalCta.tsx                    → scarcity + progress bar + CTA
  Footer.tsx
  ui/
    GradientButton.tsx            → reusable CTA with glow hover pulse
    GlassCard.tsx                 → glass-morphism card wrapper
    CountUp.tsx                   → number count-up on viewport enter
    SectionHeading.tsx
```

## Section-by-section

1. **Hero** — full-screen, mesh gradient bg, floating orbs (Framer Motion `animate` loops), top-left logo "AI WORKSHOP", top-right countdown. H1 Unbounded 56/36px. Two gold-border pill badges. Gradient CTA with glow. "Осталось мест: 12 из 30". 890 ₽ scale-pulse every 4s.
2. **Pain** — `#111118` bg, 2×2 grid of glass cards with emoji, gold tagline below.
3. **Value Calculator** — staggered fade-in rows (strikethrough → "ВКЛЮЧЕНО" gold), divider, summary, massive 890 ₽ count-up in electric purple with glow, savings line, CTA.
4. **What You'll Build** — 3 cards, large faded gold numerals 01/02/03, horizontal scroll on mobile (`overflow-x-auto snap-x`).
5. **Program Timeline** — vertical line with colored dots, alternating left/right on desktop, "ГЛАВНОЕ СОБЫТИЕ" badge on 16:00 block. Dots stagger in on scroll.
6. **Before/After** — two columns, red-tint vs green-tint glass cards, 5 items each.
7. **Speed Value** — centered, big 90 → arrow → 10 count-up numbers.
8. **Social Proof** — 3 testimonial cards, abstract gradient circle avatars (CSS), 5-star rating.
9. **Final CTA** — darker gradient bg, scarcity line, progress bar at 60%, big headline, CTA, checkmark trio, date small-print.
10. **Footer** — logo, email/telegram placeholder, copyright.

## Animations (Framer Motion)

- `whileInView` + `viewport={{ once: true }}` for fade-up section entrances (stagger children via `variants`)
- Orbs: infinite `animate` with random translate/scale loops
- CountUp: `useInView` triggers `animate(motionValue, target, { duration: 2 })`
- CTA hover: `whileHover={{ scale: 1.03 }}` + Tailwind glow pulse
- 890 ₽ hero: `animate={{ scale: [1, 1.05, 1] }}` repeat every 4s
- Timeline dots: stagger reveal with `delayChildren`

## Copy & language

All Russian, verbatim from spec. No English UI strings except "AI WORKSHOP" logo.

## SEO

- `head()` on `/` route: title "AI Workshop — Внедри ИИ в бизнес за 1 день · 890 ₽", meta description (<160 chars), og:title, og:description, og:type=website, lang="ru" on `<html>` in `__root.tsx`.

## Out of scope

- No real backend / signup form (CTA is visual only; can scroll to final CTA or be a placeholder anchor)
- No payment integration
- No real testimonial data / avatars (abstract CSS gradients)
- No admin dashboard

Ready to build on approval.