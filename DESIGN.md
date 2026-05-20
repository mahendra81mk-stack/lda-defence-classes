# LDA Defence Classes — Winners Institute Redesign

## Overview
Premium defence exam preparation platform inspired by Winners Institute coaching aesthetic. Dark green background (#1a472a) with white/light cream course cards that pop. Gold accents (#d4af37) for pricing, CTAs, and premium elements. Modern, trustworthy Indian edtech with professional card-centric layout. Military authority meets coaching platform polish.

## Design Direction
**Tone**: Professional, trustworthy, result-focused. Card-centric layout mimics Winners Institute coaching platform.  
**Differentiation**: Dark green page background with white/cream cards that create visual pop. Gold pricing accents, dark text on light cards for maximum readability. Filter pills with border style, gold fill when active.  
**Target**: Defence coaching students seeking premium, polished exam prep interface matching top Indian edtech standards.

## Colour Palette

| Token | Light | Dark | Usage |
|-------|-------|------|-------|
| **Primary** | L:0.37 C:0.12 H:139 | L:0.32 C:0.09 H:139 (dark green #1a472a) | Header, navigation, page background |
| **Secondary** | L:0.0 C:0 H:0 (black) | L:0.05 C:0 H:0 (black) | Depth, contrast |
| **Accent** | L:0.74 C:0.16 H:66 (gold) | L:0.82 C:0.18 H:66 (gold #d4af37) | Pricing, CTAs, premium badges, highlights |
| **Destructive** | L:0.55 C:0.22 H:25 (red) | L:0.62 C:0.23 H:25 (red) | Discount badges, alerts |
| **Background** | L:0.98 | L:0.14 (dark green) | Page background (Winners style dark) |
| **Card** | L:0.99 | L:0.96 (white/cream #f5f5f5) | Course cards, test cards, white/light backgrounds that pop |
| **Muted** | L:0.92 | L:0.88 (light cream) | Disabled states, light accents |
| **Border** | L:0.88 | L:0.92 (light/subtle) | Card borders, dividers, light outlines |

## Typography

| Role | Font | Weight | Size | Usage |
|------|------|--------|------|-------|
| **Display** | Bricolage Grotesque | 700 | 32–48px | Page headings (H1), hero titles, section headings |
| **Body** | DM Sans | 400–700 | 14–16px | Body copy, labels, card content, paragraphs |
| **Mono** | Space Grotesk | 500 | 12–13px | Timer display, question numbers, code snippets, scores |

**Hierarchy**: H1 (32px bold), H2 (24px bold), H3 (18px bold), Body (16px regular), Small (14px regular), Label (12px semibold).

## Structural Zones

| Zone | Background | Border | Shadow | Usage |
|------|------------|--------|--------|-------|
| **Header/Nav** | Dark green L:0.32 | None | subtle | Logo, 10 defence exam links, sticky top |
| **Hero Banner** | Dark green gradient | None | None | Main CTA section, "Start Test" action |
| **Page Background** | Dark green L:0.14 | None | None | Main canvas, entire page |
| **Cards** | White/cream L:0.96 | L:0.92 subtle | elevated on hover | Course items, test cards, batch listings |
| **Category Filter** | Transparent | Pill-shaped borders, gold when active | None | Filter pills above course grid |
| **Footer** | Dark green L:0.14 | Top border subtle | None | Links, copyright, contact |

## Component Patterns

| Pattern | Application |
|---------|------------|
| **Primary Button** | Gold accent background, dark text. "View Details", "Buy Course", "Enroll Now" |
| **Secondary Button** | Dark green with white text. "View Demo", "Back", "Learn More" |
| **Category Filter Pill** | Border-style, L:0.92 light border. On active: gold fill (L:0.82 accent) + dark text. Pill-shaped (rounded-full) |
| **Price Display** | Gold bold price (L:0.82 accent), gray strikethrough original price (L:0.45 muted-foreground), red % discount badge |
| **Course Card** | White/cream L:0.96 background, dark text (L:0.15 card-foreground), subtle border L:0.92, elevated shadow on hover |
| **Badge (Premium)** | Gold pill (rounded-full), dark text. "Best Seller", discount % |
| **Badge (New)** | Green/success variant. "New Batch", "Limited Seats" |
| **Card Hover** | Shadow increase from subtle to elevated, no scale. 0.3s smooth transition |

## Elevation & Depth

| Level | Shadow | Purpose |
|-------|--------|---------|
| **Base** | None | Card backgrounds, page canvas |
| **Subtle** | 0 2px 4px rgba(0,0,0,0.08) | Minimal elevation, subtle separation |
| **Elevated** | 0 8px 16px rgba(0,0,0,0.12) | Card hover state, interactive lift |

## Spacing & Rhythm

**Base unit**: 4px. Scales: 2, 4, 8, 12, 16, 24, 32, 48, 64.  
**Padding**: Cards 16–20px. Sections 32px. Page margins 20px mobile, 32px desktop. Premium tier cards 24px.  
**Gap**: 8px (items), 16px (sections), 24px (major zones). Testimonial grid 16px h-gap, 20px v-gap.  
**Feature section divider**: 12–16px border-t border-border/40.

## Motion

| Action | Easing | Duration | Effect |
|--------|--------|----------|--------|
| **Transitions** | cubic-bezier(0.4, 0, 0.2, 1) | 0.3s | Button hover, card lift, state changes |
| **Fade In** | ease-in | 0.2s | Page load, overlay appear, text reveal |
| **Slide In** | ease-out | 0.3s | Sidebar, modal, notification slide-from-top |
| **Pulse Ring** | linear | 2s infinite | Premium badges, active notifications |

## Responsive Design

**Breakpoints**: Mobile-first. `sm:640px`, `md:768px`, `lg:1024px`.  
**Grid**: 3 columns desktop, 2 tablet, 1 mobile (matching Winners Institute card grid).  
**Mobile**: Full-width cards, stacked category filters, bottom sticky CTA.  
**Tablet**: 2-column card grid, horizontal filter pill scroll.  
**Desktop**: 3-column card grid, sticky header with 10 defence exam navigation links.

## Signature Details

1. **Dark Green Page Background**: Winners Institute–inspired dark green (L:0.14 C:0.08 H:139) creates authoritative, professional backdrop.
2. **White Card Pop**: Light cream cards (L:0.96) against dark green background create strong visual contrast and card hierarchy.
3. **Gold Accent Pricing**: All pricing and premium CTAs use gold (L:0.82 C:0.18 H:66) for immediate visual focus and status signaling.
4. **Dark Text on Light Cards**: Card text in dark (L:0.15) ensures maximum readability and matches Winners Institute aesthetic.
5. **Filter Pill System**: Border-style category pills with rounded-full shape; active state fills with gold. Clean, professional filtering UI.
6. **Discount Badge Pattern**: Red (destructive) % badges + strikethrough original price + gold sale price creates clear pricing hierarchy.
7. **Minimal Shadows**: Subtle shadows on cards at rest, elevated on hover. No decorative effects—pure functional elevation.

## Constraints

- Cards always white/cream (L:0.96) on dark green background for pop.
- Primary CTA buttons: gold (accent) background with dark text.
- Page background: consistently dark green (L:0.14) across all pages.
- Category filter pills: border-style by default, gold fill when active.
- Text on cards: always dark (L:0.15) for readability.
- No decorative gradients on cards—solid backgrounds only.
- Shadows: subtle (base), elevated (hover) only. No glow or decorative shadows.
- Border-radius: lg (0.5rem) on cards, md on buttons, full on pills.
- Hover effects: shadow increase only, no scale or color shift.

## Accessibility

- Focus rings visible: 2px dashed ring-primary on all interactive elements.
- Icons paired with text labels (no icon-only buttons without aria-label).
- Timer warnings at 1 min & 5 min mark (visual + optional audio).
- Question palette ARIA-live region updates as student answers.
- Form errors highlighted with colour + text message (not colour-only).

