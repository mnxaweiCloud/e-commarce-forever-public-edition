---
name: "FOREVER. Editorial Atelier"
description: "High-fashion light-mode editorial e-commerce design system anchored by charcoal ink typography, dusty mauve accents, and generous gallery whitespace."
---

## Overview

FOREVER. is a contemporary high-fashion e-commerce atelier built on quiet luxury, crisp editorial hierarchy, and tactile restraint. The interface behaves like a sunlit lookbook: generous gallery whitespace lets garment silhouettes, fabric texture, and studio photography lead, while charcoal ink typography and a singular dusty mauve accent dot provide unmistakable brand signature.

The design style pairs **Minimalism** with **Modern Editorial** structure—sharp hairline dividers, subtle tonal surface stepping, and zero decorative clutter. Every page balances aspirational fashion storytelling with effortless shopping utility across Desktop (`1440px`), Tablet (`768px`), and Mobile (`390px`) viewports.

## Colors

The palette centers on crisp gallery white (`#FFFFFF`), warm off-white editorial cards (`#FAF8F9`), and cool stone-tinted product frames (`#F3F2F4`), grounded by deep charcoal ink (`#3A383A`) and muted slate captions (`#6E6A6F`). The signature dusty mauve (`#C288A4`, hover `#A66A87`) marks primary calls to action, active states, and the brand wordmark's accent dot, while forest sage (`#2F6F4E`) signals order fulfillment and success states.

```yaml
colors:
  dusty-mauve: "#C288A4"
  dusty-mauve-hover: "#A66A87"
  dusty-mauve-soft: "#FFECF2"
  charcoal-ink: "#3A383A"
  slate-muted: "#6E6A6F"
  success: "#2F6F4E"
  on-success: "#FFFFFF"
  error: "#BA1A1A"
  on-error: "#FFFFFF"
  light:
    primary: "#3A383A"
    on-primary: "#FFFFFF"
    secondary: "#6E6A6F"
    on-secondary: "#FFFFFF"
    surface: "#FFFFFF"
    on-surface: "#3A383A"
    on-surface-variant: "#6E6A6F"
    surface-container-low: "#FAF8F9"
    surface-container: "#F3F2F4"
    surface-container-high: "#E5E1E6"
    outline: "#6E6A6F"
    outline-variant: "#E5E1E6"
```

## Typography

**Playfair Display** anchors editorial headlines, hero statements, and section titles with refined Didone contrast, paired with **Raleway** for clean geometric UI labels, navigation, product metadata, and body copy. **Source Code Pro** handles order IDs, SKU codes, and tabular pricing figures where technical precision matters.

```yaml
typography:
  display-lg:
    fontFamily: "Playfair Display"
    fontSize: 52px
    fontWeight: 600
    lineHeight: 58px
    letterSpacing: -0.75px
  display-lg-mobile:
    fontFamily: "Playfair Display"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 38px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Playfair Display"
    fontSize: 36px
    fontWeight: 500
    lineHeight: 44px
    letterSpacing: -0.25px
  headline-lg-mobile:
    fontFamily: "Playfair Display"
    fontSize: 26px
    fontWeight: 500
    lineHeight: 32px
    letterSpacing: 0px
  headline-md:
    fontFamily: "Playfair Display"
    fontSize: 28px
    fontWeight: 500
    lineHeight: 36px
    letterSpacing: 0px
  headline-sm:
    fontFamily: "Raleway"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0.25px
  title-lg:
    fontFamily: "Raleway"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: 0px
  title-md:
    fontFamily: "Raleway"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0.15px
  body-lg:
    fontFamily: "Raleway"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  body-md:
    fontFamily: "Raleway"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0.1px
  body-sm:
    fontFamily: "Raleway"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0.15px
  label-lg:
    fontFamily: "Raleway"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0.75px
  label-md:
    fontFamily: "Raleway"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.5px
  label-sm:
    fontFamily: "Raleway"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 14px
    letterSpacing: 0.5px
  mono-sm:
    fontFamily: "Source Code Pro"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.25px
```

## Layout & Spacing

The storefront uses a **Fixed-Max-Width Grid** (`1360px` inner container within `1440px` desktop viewports) with `48px` horizontal page padding on desktop, `32px` on tablet (`768px`), and `20px` on mobile (`390px`). Product grids scale cleanly from 5 columns (`Latest Collection` / `Best Seller`) or 4 columns (`Collection` with sidebar) on desktop, to 3 columns on tablet, and 2 compact columns on mobile. A strict 4px/8px spacing rhythm separates component-internal padding (`12px`–`20px`) from section breathing room (`64px`–`80px` on desktop, `40px` on mobile).

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-sm: 40px
  section: 64px
  section-lg: 80px
  page-margin: 20px
  page-margin-tablet: 32px
  page-margin-desktop: 48px
```

## Elevation & Depth

Hierarchy is expressed through **Tonal Layers** and **Low-Contrast Outlines** rather than drop shadows. Content sits on `#FFFFFF`, elevated editorial sections and summary cards step to `#FAF8F9`, and product photography frames sit on `#F3F2F4`. Hairline `1px` borders in `#E5E1E6` define inputs, size chips, and table rows without visual heaviness. Sticky mobile bottom CTAs and slide-out navigation drawers use crisp `1px` top/side borders with clean opaque backgrounds.

## Shapes

Corner geometry is architectural and understated—sharp enough for high-fashion editorial authority while remaining approachable in interactive controls. Buttons and inputs use crisp `2px` (`sm`) or `4px` (`DEFAULT`) corners, editorial cards use `6px` (`md`), and status badges or size chips use `2px` or `9999px` (`full`) when pill-shaped.

```yaml
rounded:
  none: 0px
  sm: 2px
  DEFAULT: 4px
  md: 6px
  lg: 12px
  full: 9999px
```

## Motion & Micro-interaction

Motion is poised and editorial: product imagery zooms subtly (`scale(1.03)`) inside overflow-hidden containers on hover, while buttons and size chips transition color in `150ms`. Drawers and mobile filter sheets enter with a smooth deceleration curve and exit crisply. All transitions respect `prefers-reduced-motion` and animate only `transform`, `opacity`, and color.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  image-zoom:
    duration: 400ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-enter:
    duration: 280ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 180ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Poised, editorial, and assured—concise garment descriptions that highlight drape, fabric composition, and tailoring without hype or filler.
- **Capitalisation:** Sentence case for body copy and product descriptions; uppercase tracked `label-md` / `label-lg` for category eyebrows, navigation links, and primary CTAs (`ADD TO CART`, `EXPLORE COLLECTION`).
- **Terminology:** Use `Collection`, `Bag` or `Cart`, `Size`, `Order`, and `Subtotal` consistently across storefront and admin.
- **Numbers & currency:** USD formatted with two decimals or clean whole dollars (`$148.00` or `$148`) using `tabular-nums` on all price and order figures.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
