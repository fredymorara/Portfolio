---
name: Fredrick Morara — Portfolio
description: A dark sunset wave field with kinetic typography, hairline structure and restrained sunset light.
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
    backgroundColor: "rgba(5,5,5,0.85)"
    textColor: "{colors.text-primary}"
---

# Design System: Fredrick Morara — Portfolio

## Overview

**Creative North Star: "The Sunset Field"**

The site sits on one continuous, darkened sunset field rather than a stack of containers. The original hero's raymarched waves — deep red at the horizon, ember at the crests — now drift behind every page, held back by a single veil so type stays legible. Against that field the visitor's name assembles letter by letter, and everything else recedes into one disciplined rhythm of hairlines, generous space and large, tightly tracked type.

The rejected reference is the earlier "Cyber-Vanguard" world: nested double-bezel cards, white pill buttons, section numbers and rows of glass badges. That world was decorative and generic. Here, structure is drawn with one-pixel rules and depth is made with light, never with stacked rings or drop shadows.

**Key Characteristics:**
- Deep void ground (`#050505`) carrying a fixed, darkened sunset wave field across every page.
- Three motion layers: the drifting field, kinetic name assembly, and one shared, restrained scroll reveal on section content.
- Hairline-bordered rows and panels; no cards, no pills, no badges.
- Outfit at heavy tracking for display, Silkscreen only for labels and measurements.
- Sunset gradient (`#FF512F` → `#DD2476`) used in exactly two accent moments.

## Colors

A near-black ground carrying a single warm accent family.

### Primary
- **Sunset Start** (#FF512F): The leading edge of the accent rule, the wave crests, and the hover marker on rows and links.
- **Sunset End** (#DD2476): The trailing edge of the accent rule and the emphasis on the contact statement.

### Neutral
- **Void** (#050505): The page ground beneath the sunset field.
- **Surface** (#0A0A0A): The interior of work panels and the no-image project plate.
- **Text Primary** (#FFFFFF): Display, titles and active labels.
- **Text Muted** (#A6A6A6): Body copy and resting metadata; always white at reduced opacity over the void, never a mid-tone gray painted onto it.
- **Hairline** (rgba(255,255,255,0.10)): Every divider, border and rule.

### Named Rules
**The Sparse Light Rule.** The sunset accent appears in at most two places on any screen. Its rarity is what makes it register.

**The Darkened Field Rule.** The ground stays `#050505`, and the wave field stays a dim sunset glow — never a bright wash. Separation comes from hairlines and light, not from lifting the background toward charcoal or adding a second hue.

## Typography

**Display Font:** Outfit
**Body Font:** Outfit
**Label Font:** Silkscreen

**Character:** Outfit is geometric and unapologetically tight, giving the page a block-like, engineered voice. Silkscreen appears only where something is being measured or labeled, never as decoration.

### Hierarchy
- **Display** (600, `clamp(3rem, 10.2vw, 7rem)`, 0.82, -0.055em): The kinetic hero name, uppercase, split into animated characters.
- **Headline** (500, 2.25–4.5rem, -0.05em): Section titles such as Selected work and Open to opportunities.
- **Title** (500, 1.5–3rem, -0.045em): Project and capability names.
- **Body** (400, 1–1.25rem, 1.7): Paragraphs, set to a 65–75ch measure and tinted muted.
- **Label** (Silkscreen, 12px, 0.2em, uppercase): Dates, categories, navigation and scroll cues. Never smaller — the pixel face loses word shape below 12px.
- **Stack list** (Outfit, 14px, 1.7): Technical stack strings are prose, not labels. Set them in body Outfit with `text-wrap: pretty`, never as stretched Silkscreen.

### Named Rules
**The One Voice Rule.** Outfit and Silkscreen carry the entire page. No third face, no italic display, no system fallback as a display voice.

**The Legible Label Rule.** Silkscreen is for short measurements and labels only; it never drops below 12px and never carries a long technical string. Body-sized information stays in Outfit.

## Motion

Three layers: the drifting field, the kinetic name and one shared scroll reveal. Motion is a compositor concern, not a paint concern.

### Named Rules
**The Compositor Rule.** Every reveal and hover animates `transform` or `opacity` only. Blur is a small accent on capable screens and is disabled entirely below 768px or on coarse pointers; backdrop blur stays at the smallest useful radius. Hover transitions name their properties rather than using `transition-all`.

**The Budget Rule.** The raymarched field is capped at 24fps and 32 steps at DPR 1, rendered at 0.4 resolution and upscaled by the browser, pauses when offscreen or hidden, and falls back to a still frame on reduced motion or constrained connections.

## Layout

A single `max-w-[1400px]` container with `px-6` on phones, `md:px-12` on tablets and `xl:px-20` on wide screens. The hero fills `100svh` and centers its content between a fixed 72px navigation bar and a generous bottom gutter. Sections use `py-20` on small screens and `py-28` on medium and up; the same rhythm repeats throughout rather than varying per section.

Two-column arrangements (about, tooling, contact) put a sticky statement on the left and the evidence on the right at `lg`, and collapse to one column below it. Work rows alternate the position of the screenshot across two columns. Every list is separated by a single top or bottom hairline, never by a card boundary.

## Elevation & Depth

No shadow vocabulary exists in this system. Depth is made three ways: the sunset field behind the whole site, a subtle vignette that keeps the type legible, and one-pixel borders that divide content. A large blurred sunset pool sits behind the contact statement at very low opacity. Shadows are not used to lift or separate elements.

### Named Rules
**The Drawn Rule.** Structure is drawn, not raised. Use a border, a tint or a leading marker; never a box shadow or a stacked bezel.

## Shapes

Corners are square on every panel, row and navigation bar. The only round form is the 8px marker dot that leads a capability row or sits in the wordmark. Buttons do not exist as filled shapes; actions are text with an underline that draws itself and an arrow that shifts on hover.

## Components

### Text link
The only action vocabulary. A text label with a hairline that scales in from the left and a lucide arrow that shifts `-2px, 2px` on hover. Used for primary and secondary actions, project links and footer navigation. Default text is muted; hover is white. No filled pills, no background.

### Sunset field
The original hero waves, promoted to a fixed layer behind every page. A raymarched plasma surface drifts on a slow current, red at the horizon and ember at the crests, with grain and pointer interaction disabled. Rendered by `GlobalBackground` at low detail and held back by one `bg-background/35` veil (with a bottom fade), so it reads as a dim sunset glow rather than a bright backdrop. The home hero lets the field through unshaded; each section after it carries a `bg-background/30` veil so its copy stays legible. Paused when the tab is hidden and rendered as a single still frame under `prefers-reduced-motion`. The continuous raymarch runs only on the home page and only on unconstrained connections; inner routes and `save-data` / 2G clients get a zero-cost CSS still of the same field.

### Hairline row
The container for projects, certificates, capabilities and contact routes. A 1px top or bottom border, generous `py-7` to `py-16` padding, a small marker or label on the left, and the title and detail set opposite. Hover brightens the border and shifts the marker to sunset.

### Education row
The hairline row used for degrees, nanodegrees, scholarships and certifications. Period and credential type are Silkscreen labels; the name is Outfit and links to a detail page when one exists. Only an in-progress item carries the accent marker, so the section keeps to the Sparse Light Rule. One shared list powers the home section and `/education`.

### Navigation
A fixed full-width bar, 72px tall, `rgba(5,5,5,0.95)` with a light backdrop blur and a bottom hairline. Desktop links are Silkscreen labels with an underline that draws on hover. The mobile menu is a full-screen void overlay with focus trap and Escape handling.

### Kinetic name
The hero signature. `FREDRICK / MORARA` is split into characters that rise from `38%` with a `-38°` rotation and a 6px blur that resolves, staggered by 42ms per character. The rise is kept inside each word's clipping box so large type never reads as sliced on tablets. A rotating role line below it crossfades with a vertical blur every 3.2 seconds. Reduced motion replaces both with a plain fade.

## Do's and Don'ts

### Do:
- **Do** keep the ground at `#050505` and the sunset field dim enough that text stays legible on every page.
- **Do** draw structure with 1px `rgba(255,255,255,0.10)` rules.
- **Do** keep the sunset accent to two moments per screen.
- **Do** use Silkscreen only for labels and measurements.

### Don't:
- **Don't** use badges, pill chips, glass tokens or section numbers anywhere on the site.
- **Don't** build nested cards or bezel frames; there is no double-bezel in this world.
- **Don't** invent bespoke per-section entrance animations; sections share one restrained scroll reveal, alongside the drifting field and the kinetic name.
- **Don't** introduce a third typeface, an italic display face or a system display font.
- **Don't** use drop shadows on resting elements.
