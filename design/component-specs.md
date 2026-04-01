# Tiny Beauty & Wellness — Component Specifications

Tech stack: **Next.js 16.2 · React 19 · Tailwind CSS v4 · TypeScript**

---

## Architecture Notes

- All tokens live in `design/tokens.css` — import after `@import "tailwindcss"` in `globals.css`
- Fonts load via `next/font/google` in `app/layout.tsx` (see Font Loading section)
- Use Tailwind utility classes where possible; fall back to `var(--*)` tokens for one-off values
- Tailwind v4 uses `@theme inline {}` in CSS — no `tailwind.config.js` needed
- Refer to `node_modules/next/dist/docs/` for v16 API specifics before writing components

---

## Font Loading

Add to `app/layout.tsx`:

```tsx
import { Cormorant_Garamond, Lato, Great_Vibes } from 'next/font/google'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
})

const lato = Lato({
  subsets: ['latin'],
  weight: ['300', '400', '700'],
  variable: '--font-body',
  display: 'swap',
})

const greatVibes = Great_Vibes({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-script',
  display: 'swap',
})

// Apply to <html>:
// className={`${cormorant.variable} ${lato.variable} ${greatVibes.variable}`}
```

---

## Design Tokens Quick Reference

| Token | Value | Tailwind Class |
|---|---|---|
| `--color-bg-base` | `#FDFAF5` | `bg-parchment-50` |
| `--color-bg-subtle` | `#F7F3EC` | `bg-parchment-100` |
| `--color-surface-1` | `#FFFFFF` | `bg-white` |
| `--color-bg-inverse` | `#1A1712` | `bg-parchment-950` |
| `--color-accent-default` | `#B05A38` | `bg-terracotta-500` |
| `--color-text-primary` | `#1A1712` | `text-parchment-950` |
| `--color-text-secondary` | `#7A6A58` | `text-parchment-700` |
| `--color-text-tertiary` | `#B8A48E` | `text-parchment-500` |
| `--color-text-accent` | `#B05A38` | `text-terracotta-500` |
| `--color-text-inverse` | `#FDFAF5` | `text-parchment-50` |
| `--color-border-subtle` | `#EDE6DA` | `border-parchment-200` |
| `--color-border-base` | `#E1D4C2` | `border-parchment-300` |

---

## Components

---

### `<Button>`

**File:** `app/components/ui/Button.tsx`

**Props:**
```tsx
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'accent-outline' | 'icon'
  size?: 'sm' | 'md' | 'lg'
  shape?: 'sharp' | 'pill'
  loading?: boolean
  as?: 'button' | 'a'
  href?: string
}
```

**Variants:**
| Variant | Background | Text | Border | Usage |
|---|---|---|---|---|
| `primary` | `terracotta-500` | white | none | Primary CTA: "Book Now", "Reserve" |
| `secondary` | transparent | `parchment-950` | `parchment-300` | Secondary actions |
| `ghost` | transparent | `parchment-100` | white/30% | On dark backgrounds |
| `accent-outline` | transparent | `terracotta-500` | `terracotta-500` | Soft accent |
| `icon` | white | — | `parchment-300` | Circular icon actions |

**Shape:**
- `sharp` (default): `border-radius: 0` — editorial, premium feel
- `pill`: `border-radius: 9999px` — for soft secondary actions

**Typography:** `font-body`, 11px, `font-weight: 700`, `letter-spacing: 0.18em`, `text-transform: uppercase`

**Sizes:**
| Size | Padding | Font size |
|---|---|---|
| `sm` | `8px 24px` | `10px` |
| `md` (default) | `14px 40px` | `11px` |
| `lg` | `18px 48px` | `12px` |

**States:** default → hover → focus (2px outline offset, terracotta) → active → disabled (opacity 0.6)

**Hover transition:** `200ms var(--ease-luxury)`

---

### `<Nav>`

**File:** `app/components/layout/Nav.tsx`

**Spec:**
- Full-width, sticky, `position: sticky; top: 0; z-index: var(--z-sticky)`
- Height: `80px` desktop / `64px` mobile
- Background: `var(--color-bg-inverse)` (#1A1712)
- Contains: `<Logo>` · `<NavLinks>` · `<NavCTA>`
- Logo: `font-script`, `2rem`, `parchment-100`
- Links: `font-body`, `11px`, bold, `letter-spacing: 0.15em`, uppercase, `parchment-400`
  - Active: `terracotta-300`
  - Hover: `parchment-100`
- CTA Button: `btn-accent-outline` variant
- Mobile: hamburger menu, full-screen overlay with staggered link reveals

**Accessibility:** `role="navigation"`, `aria-label="Main navigation"`, keyboard nav required

---

### `<HeroSection>`

**File:** `app/components/sections/HeroSection.tsx`

**Layout:**
- Min height: `100vh` (desktop) / `80vh` (mobile)
- Background: `var(--color-bg-inverse)` with image overlay (`bg-blend-overlay`, opacity 0.55)
- Atmospheric radial glow: terracotta at top-right, sage at bottom-left
- Content: left-aligned, max-width `520px`

**Content Stack (top to bottom):**
1. `<Eyebrow>` — label style, `terracotta-300`
2. `<h1>` — display-lg type, `parchment-100`, italic on last word
3. `<ScriptTagline>` — script-lg type, `parchment-400`
4. `<p>` — body-lg type, `parchment-500`, max `44ch`
5. `<ButtonGroup>` — primary + ghost

**Animation (page load):**
- Eyebrow: `fadeUp` 0ms delay
- h1: `fadeUp` 100ms delay
- Script: `fadeUp` 200ms delay
- Body: `fadeUp` 300ms delay
- Buttons: `fadeUp` 400ms delay

---

### `<MarqueeStrip>`

**File:** `app/components/ui/MarqueeStrip.tsx`

**Spec:**
- Background: `parchment-950`
- Height: `48px`
- Infinite horizontal scroll via CSS animation
- Items: uppercase, `11px`, bold, `letter-spacing: 0.2em`, `parchment-500`
- Separator: `✦` glyph in `terracotta-400`
- Speed: `20s linear infinite`
- Duplicate inner content for seamless loop (`translateX(-50%)`)
- `aria-hidden="true"` (decorative)

---

### `<ServiceCircleRow>`

**File:** `app/components/sections/ServiceCircleRow.tsx`

**Layout:** Horizontal scroll row on mobile, flex row on desktop

**Item Spec:**
- Image container: `120px` circle, `border: 3px solid parchment-300`
- Hover: `border-color: terracotta-500`, `scale(1.05)`, `ease-spring 300ms`
- Label: `font-display`, `1rem`, `font-weight: 500`, centered below

**Image Treatment:** `object-fit: cover`, `aspect-ratio: 1`

---

### `<ServiceCard>`

**File:** `app/components/ui/ServiceCard.tsx`

**Props:**
```tsx
interface ServiceCardProps {
  category: string
  title: string
  description: string
  price: string
  image?: string
  href: string
  imageRatio?: '3/2' | '4/3' | '1/1'
}
```

**Layout:**
- Background: `surface-1` (white)
- Border radius: `radius-xl` (16px)
- Shadow: `shadow-sm`, hover → `shadow-lg`
- Hover: `translateY(-4px)`, `300ms ease-luxury`
- Image: fills top, `aspect-ratio: 3/2`, `object-fit: cover`
  - Gradient overlay bottom half: `transparent → parchment-950/40`
- Body padding: `24px`
- Eyebrow: `10px`, bold, `terracotta-500`, `letter-spacing: 0.2em`
- Title: `font-display`, `22px`, `font-weight: 500`
- Description: `14px`, `parchment-700`, `1.6 line-height`
- Footer: flex row, space-between → Price (`font-display`, `18px`, accent) + Link

---

### `<TestimonialCard>`

**File:** `app/components/ui/TestimonialCard.tsx`

**Layout:**
- Background: `surface-2` (`parchment-100`)
- Border: `1px solid parchment-200`
- Border radius: `radius-xl`
- Padding: `32px`

**Content:**
- Large `"` in `font-display`, `48px`, `terracotta-200`
- Quote: `font-display italic`, `18px`, `parchment-950`, `1.6 line-height`
- Author row: 40px avatar circle + name/role stack

---

### `<TeamCard>`

**File:** `app/components/ui/TeamCard.tsx`

**Layout:**
- Background: `surface-1`
- Border radius: `radius-xl`
- Centered text
- Avatar: 96px, `border-radius: 50% 50% 40% 40%` (arch bottom)
  - Script initial letter in `font-script`, `terracotta-500`

---

### `<PricingCard>`

**File:** `app/components/ui/PricingCard.tsx`

**Props:**
```tsx
interface PricingCardProps {
  tier: 'silver' | 'gold' | 'diamond'
  name: string
  price: number
  period?: string
  features: string[]
  featured?: boolean
  onReserve: () => void
}
```

**Featured variant:**
- Background: `parchment-950`
- Text: `parchment-100`
- Transform: `translateY(-8px)`
- Shadow: `shadow-xl`
- Button: `btn-primary`

**Non-featured:** white background, `btn-secondary`

**Price display:** `font-display`, `48px`, `font-weight: 300` with `<sup>$</sup>`

---

### `<FormInput>`

**File:** `app/components/ui/FormInput.tsx`

**Props:**
```tsx
interface FormInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string
  hint?: string
  error?: string
}
```

**Label:** `11px`, bold, `letter-spacing: 0.15em`, uppercase, `parchment-700`

**Input:**
- Background: white
- Border: `1px solid parchment-300`
- Border radius: `radius-md` (8px)
- Padding: `13px 16px`
- Font: `font-body`, `15px`
- Placeholder: `parchment-500`
- Focus: `border-color: terracotta-500`, `box-shadow: 0 0 0 3px terracotta-100`
- Error: `border-color: #C04040`, `box-shadow: 0 0 0 3px rgba(192,64,64,0.12)`

---

### `<Badge>`

**File:** `app/components/ui/Badge.tsx`

**Props:**
```tsx
type BadgeVariant = 'default' | 'accent' | 'blush' | 'sage' | 'gold' | 'dark'
interface BadgeProps {
  variant?: BadgeVariant
  dot?: boolean
  children: React.ReactNode
}
```

**Style:** `10px`, bold, `letter-spacing: 0.12em`, uppercase, `border-radius: pill`, `padding: 5px 12px`

---

### `<Tabs>`

**File:** `app/components/ui/Tabs.tsx`

**Pattern:** Controlled component with `activeTab` state

**Active state:** `color: terracotta-500`, `border-bottom: 2px solid terracotta-500`

**Inactive:** `parchment-500`, no border

**Animation:** `200ms ease` color transition

---

### `<Accordion>`

**File:** `app/components/ui/Accordion.tsx`

**Props:**
```tsx
interface AccordionItem {
  question: string
  answer: string
}
interface AccordionProps {
  items: AccordionItem[]
  allowMultiple?: boolean
}
```

**Animation:** `max-height` transition, `400ms ease-in-out`

**Question:** `font-display`, `18px`, `font-weight: 500`

**Answer:** `font-body`, `15px`, `parchment-700`

**Chevron:** rotates `0° → 45°` (+ to ×) on open

---

### `<Alert>`

**File:** `app/components/ui/Alert.tsx`

**Variants:** `info` (blush) | `success` (sage) | `warning` (gold) | `error` (red)

**Layout:** flex row, `16px` padding, icon + message

---

### `<Toast>` / Toast System

**File:** `app/components/ui/Toast.tsx` + `app/hooks/useToast.ts`

**Positioning:** fixed `bottom-right`, `24px` from edges, `z-index: var(--z-toast)`

**Animation:** slide-in from right + fade, auto-dismiss after `4000ms`

**Style:** `parchment-950` background, `3px` left border in variant color, `shadow-xl`

---

## Page Sections (Composition)

### Home Page Layout
```
<Nav />
<HeroSection />         {/* full-bleed dark, image bg */}
<MarqueeStrip />        {/* services ticker */}
<WelcomeSection />      {/* centered text, warm bg */}
<TeamSection />         {/* split: image left, text right */}
<ServiceCircleRow />    {/* circular service thumbnails */}
<TestimonialsSection /> {/* 3-col grid, parchment-100 bg */}
<PricingSection />      {/* 3-col pricing cards */}
<BookingCTA />          {/* dark full-bleed, large headline + btn */}
<Footer />              {/* dark, logo + links + social */}
```

---

## Accessibility Checklist

- [ ] All interactive elements have visible focus rings (`outline: 2px solid terracotta-500; outline-offset: 2px`)
- [ ] Color contrast: text on `parchment-50` → minimum 4.5:1 for body, 3:1 for large text
- [ ] `parchment-950` on `terracotta-300`: verify ≥ 4.5:1
- [ ] Images have descriptive `alt` text; decorative images `alt=""`
- [ ] Marquee: `aria-hidden="true"`, never contains keyboard-focusable elements
- [ ] Forms: every input has associated `<label>`, error messages use `role="alert"`
- [ ] Navigation: skip-to-main-content link, `aria-current="page"` on active link
- [ ] Modals: focus trap, `aria-modal="true"`, `Escape` closes
- [ ] Motion: respect `prefers-reduced-motion` — disable marquee, disable entrance animations

```css
@media (prefers-reduced-motion: reduce) {
  .marquee-inner { animation: none; }
  * { transition-duration: 0.01ms !important; animation-duration: 0.01ms !important; }
}
```

---

## Responsive Breakpoints

| Name | Min Width | Usage |
|---|---|---|
| `sm` | 640px | Single-column → 2-col transitions |
| `md` | 768px | Nav collapses from hamburger |
| `lg` | 1024px | 2-col → 3-col grids |
| `xl` | 1280px | Container max-width activates |
| `2xl` | 1440px | Wide layout spacing |

**Mobile-first.** Start with single-column, add grid at `md`/`lg`.

---

## Image Guidelines

| Context | Aspect Ratio | Object Fit | Notes |
|---|---|---|---|
| Hero background | 16:9 or full-bleed | cover | Use `priority` prop in Next.js Image |
| Service card | 3:2 | cover | Gradient overlay bottom 50% |
| Service circle | 1:1 | cover | Circular crop via `border-radius: 50%` |
| Team arch portrait | 3:4 | cover | Arch `border-radius` on container |
| About split | 4:3 | cover | — |
| Blog thumbnail | 16:9 | cover | — |

Always use Next.js `<Image>` component. Set `sizes` prop for responsive performance.

---

## Animation Patterns

### Entrance (Section Reveal)
Use `IntersectionObserver` to trigger:
```css
.reveal {
  opacity: 0;
  transform: translateY(24px);
  transition: opacity 800ms var(--ease-luxury), transform 800ms var(--ease-luxury);
}
.reveal.visible {
  opacity: 1;
  transform: translateY(0);
}
```
Stagger child items with `transition-delay: calc(var(--index) * 80ms)`

### Hover: Card Lift
```css
transition: transform 300ms var(--ease-luxury), box-shadow 300ms var(--ease-luxury);
```
Hover: `translateY(-4px)` + upgrade shadow level

### Hover: Button Shimmer
Primary buttons: subtle `::after` overlay fades in on hover (`opacity: 0 → 1`)

### Marquee
```css
@keyframes marquee {
  from { transform: translateX(0); }
  to   { transform: translateX(-50%); }
}
animation: marquee 20s linear infinite;
```
Duplicate content once in markup to create seamless loop.
