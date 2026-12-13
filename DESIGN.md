---
name: Fredrick Morara — Portfolio
description: A dark sunset wave field with kinetic typography, hairline structure, and restrained sunset light.
colors:
  void: "#050505"
  surface: "#0A0A0A"
  sunset-start: "#FF512F"
  sunset-end: "#DD2476"
  text-primary: "#FFFFFF"
  text-muted: "#A6A6A6"
  hairline: "rgba(255,255,255,0.10)"
typography:
  display:
    fontFamily: "Outfit, sans-serif"
    fontWeight: 600
    fontSize: "clamp(3rem, 10.2vw, 7rem)"
    lineHeight: "0.82"
    letterSpacing: "-0.055em"
  body:
    fontFamily: "Outfit, sans-serif"
    fontWeight: 400
    fontSize: "1.125rem"
    lineHeight: "1.7"
  label:
    fontFamily: "Silkscreen, monospace"
    fontWeight: 400
    fontSize: "0.75rem"
    letterSpacing: "0.2em"
rounded:
  dot: "9999px"
spacing:
  sm: "1rem"
  md: "2rem"
  lg: "4rem"
  section: "5rem"
  section-lg: "7rem"
components:
  text-link:
    backgroundColor: "transparent"
    textColor: "{colors.text-muted}"
    padding: "0.25rem 0"
  hairline-row:
    backgroundColor: "transparent"
    textColor: "{colors.text-primary}"
  nav-bar:
    backgroundColor: "rgba(5,5,5,0.95)"
    textColor: "{colors.text-primary}"
  filter-tab:
    backgroundColor: "transparent"
    textColor: "{colors.text-muted}"
    padding: "0 0 0.5rem 0"
---

# Design System: Fredrick Morara — Portfolio

## Overview

**Creative North Star: "The Sunset Field"**

The site sits on one continuous, darkened sunset field rather than a stack of containers. The hero's raymarched waves (deep red at the horizon, ember at the crests) drift behind every page, held back by a dark veil so type stays legible. Against that field the visitor's name assembles letter by letter, and everything else settles into a disciplined rhythm of one-pixel hairlines, generous whitespace, and tightly tracked display type.

The rejected reference is the earlier "Cyber-Vanguard" world: nested double-bezel cards, white pill buttons, section numbers, and rows of glass badges. Here, structure is drawn with one-pixel rules and depth is created with light, never with stacked rings or drop shadows.

**Key Characteristics:**
- Deep void ground (`#050505`) carrying a fixed, darkened sunset wave field across every route.
- Three motion layers: the drifting field, once-per-session kinetic name assembly, and one shared scroll reveal on section content.
- Hairline-bordered rows and panels; no cards, no pills, no badges, and no section numbers.
- Outfit at tight tracking for display and body copy; Silkscreen reserved strictly for short labels and measurements.
- Sunset gradient (`#FF512F` to `#DD2476`) restricted to at most two accent moments per screen.

## Colors

A near-black ground carrying a single warm accent family.

### Primary
- **Sunset Start** (`#FF512F`): Leading edge of the accent rule, wave crests, active tab underlines, and the hover marker on rows and links.
- **Sunset End** (`#DD2476`): Trailing edge of the accent rule and the emphasis on the closing contact statement.

### Neutral
- **Void** (`#050505`): Page ground beneath the sunset field.
- **Surface** (`#0A0A0A`): Interior of project preview plates and no-image fallback panels.
- **Text Primary** (`#FFFFFF`): Display type, headings, and active navigation or filter states.
- **Text Muted** (`#A6A6A6`): Body copy and resting metadata, rendered as white at reduced opacity over the void.
- **Hairline** (`rgba(255,255,255,0.10)`): Every divider, border, and horizontal rule.

### Named Rules
**The Sparse Light Rule.** The sunset accent appears in at most two places on any screen. Its rarity is what makes it register.

**The Darkened Field Rule.** The ground stays `#050505`, and the wave field stays a dim sunset glow rather than a bright wash. Separation comes from hairlines and light, not from lifting the background toward charcoal.

## Typography

**Display Font:** Outfit
**Body Font:** Outfit
**Label Font:** Silkscreen

**Character:** Outfit is geometric and tightly tracked, giving headings a block-like, engineered voice. Silkscreen appears only where something is being measured, dated, or navigated.

### Hierarchy
- **Display** (600, `clamp(3rem, 10.2vw, 7rem)`, line-height 0.82, tracking -0.055em): Uppercase kinetic hero name, split into animated characters.
- **Headline** (500, 2.25rem to 4.5rem, tracking -0.05em): Section titles (`Selected work`, `Certificates`) and inner-page titles.
- **Title** (500, 1.5rem to 3rem, tracking -0.045em): Project, capability, experience, and education titles.
- **Body** (400, 1rem to 1.25rem, line-height 1.7): Paragraphs set to a 65ch to 75ch measure.
- **Label** (Silkscreen, 12px, tracking 0.2em, uppercase): Dates, categories, navigation links, and scroll cues. Never smaller than 12px.
- **Stack list** (Outfit, 14px, line-height 1.7): Project cards show four primary technologies plus a count of the remainder; stack copy stays in Outfit body text with pretty wrapping, never stretched Silkscreen.

### Named Rules
**The One Voice Rule.** Outfit and Silkscreen carry the entire site. No third typeface, no italic display, and no system display fallback.

**The Legible Label Rule.** Silkscreen is for short measurements and labels only; it never drops below 12px and never carries long technical strings.

## Layout

Every route shares a single `1400px` max-width container with `24px` horizontal padding on phones, `48px` on tablets, and `80px` on wide screens. The hero fills `100svh` between the fixed `72px` navigation bar and a bottom gutter. Sections use `80px` vertical padding on small screens and `112px` on medium and larger screens.

Two-column sections (`About`, `Education`, `Techs`, `Contact`) place a sticky header on the left and hairline rows on the right at large viewports, collapsing to one column below. Project rows alternate the screenshot side on wide screens.

## Elevation & Depth

No shadow vocabulary exists in this system. Depth is conveyed three ways: the sunset field behind the site, a subtle vignette veil that keeps copy legible, and one-pixel borders dividing content.

### Named Rules
**The Drawn Rule.** Structure is drawn, not raised. Use a border, a tint, or a leading marker; never a box shadow or a stacked bezel.

**The Compositor Rule.** Scroll reveals animate `transform` and `opacity`; the kinetic hero may also use blur on capable screens. Hover feedback names the properties it transitions rather than using `transition-all`. Motion blur is disabled below `768px` and on coarse pointers. Press feedback stays subtle, with scale values from `0.95` to `0.99`.

## Shapes

Corners are square on every panel, row, filter tab, and navigation bar. The only round form is the `6px` status dot leading capability, experience, or in-progress education rows. Filled pill buttons do not exist; actions are text links with a drawing underline and shifting arrow.

## Components

### Text link
The primary action vocabulary. A label with a bottom hairline that scales from the left and a Lucide arrow that shifts `(2px, -2px)` on hover (or `-3px` horizontally for left-arrow back links), plus `0.98` active press feedback.

### Sunset field
Rendered by `GlobalBackground` and `GradientWaves` behind every route, held back by a 35% void veil with a bottom fade. Capped at 24fps and 32 raymarch steps at DPR 1, paused when offscreen or hidden, and replaced by a CSS still on inner routes and constrained connections (`save-data` or 2G). Under `prefers-reduced-motion`, the home page's WebGL field renders one still frame without starting its animation loop.

### Navigation
Fixed full-width bar (`72px` tall, `rgba(5,5,5,0.95)` with subtle backdrop blur and bottom hairline). `NavLinks` highlights the active route via `usePathname()` with a persistent sunset underline. Mobile navigation opens a full-screen void dialog with focus trap and Escape handling.

### Page header & Section header
`PageHeader` standardizes every inner route with a left-arrow back link, page title, lead description, metadata slot, action links, and a bottom hairline. `SectionHeader` unifies Home section headings and optional sticky behavior.

### Hairline rows
`ProjectCard`, `CertificationRow`, `EducationList`, and grouped `Techs` rows share a `1px` top or bottom rule, generous vertical padding, square `40px` badge frames where applicable, and subtle border brightening on hover.

### Filter tabs
Underline tabs used on `/work` and `/certificates`, displaying each category label alongside its live item count in Silkscreen, with a sunset bottom border on the active tab and `0.97` press feedback.

### Kinetic name
`FREDRICK / MORARA` splits into characters that rise from `38%` with `-38deg` rotation and `6px` blur, guarded by `sessionStorage` so the full entrance plays once per session and subsequent visits fade in immediately.

## Do's and Don'ts

### Do:
- **Do** keep the ground at `#050505` and the sunset field dim enough that text stays legible on every page.
- **Do** draw structure with `1px rgba(255,255,255,0.10)` rules.
- **Do** keep the sunset accent to two moments per screen.
- **Do** use Silkscreen only for labels, dates, counts, and navigation.

### Don't:
- **Don't** use badges, pill chips, glass tokens, eyebrow kickers, or section numbers anywhere on the site.
- **Don't** build nested cards or double-bezel frames.
- **Don't** invent bespoke per-section entrance animations; sections share one restrained scroll reveal.
- **Don't** introduce a third typeface or drop shadows on resting elements.
