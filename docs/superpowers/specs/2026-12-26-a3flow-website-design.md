# A3Flow® Creative Technology Studio — Website Design Specification

**Date:** 2026-12-26  
**Direction:** Arah 3 — Hybrid Editorial + Interactive Lab  
**Source Identity Reference:** `a3flow_modular_pattern_system.html`

## 1. Brand Foundation & Intent
- **Brand:** A3Flow® — Creative Technology Studio
- **Tagline:** *Ideas in Motion.*
- **Brand Statement:** *Built by Three. Shipped as One.*
- **Audience:** International founders, product teams, and creative directors discovering A3Flow via **Fiverr** and **Instagram** (both mobile and desktop).
- **Goal:** Establish immediate creative-tech credibility in the first 5 seconds through Swiss monochrome restraint, native-level editorial English, and live proof of engineering craft via A3Flow's own triple-line modular geometry.

## 2. Visual World & Design Tokens
Strict monochrome anchored directly to the A3Flow Modular Pattern System with WCAG AA (`>= 4.5:1`) contrast compliance:

| Token | Dark (Default) | Light (Toggle) | Role |
| :--- | :--- | :--- | :--- |
| `--a3-bg` | `#111111` | `#F2F1EC` | Primary page canvas |
| `--a3-surface` | `#171717` | `#FFFFFF` | Elevated flat surfaces & drawers |
| `--a3-subtle` | `#1E1E1E` | `#EAE9E3` | Secondary tint / filter controls |
| `--a3-ink` | `#F2F1EC` | `#111111` | Primary text, strokes, active pills |
| `--a3-soft` | `#C2C1BB` | `#3B3A37` | Body prose & secondary copy |
| `--a3-mute` | `#94938D` | `#5E5D58` | Tabular indices & meta text (AA+) |
| `--a3-line` | `rgba(242,241,236,0.14)` | `rgba(17,17,17,0.14)` | Hairline structural rules |
| `--a3-grid` | `rgba(242,241,236,0.12)` | `rgba(17,17,17,0.12)` | 100u construction grid overlay |

- **Typography:**
  - **Primary (`--font-display`):** `Outfit` (`300`, `400`, `500`, `600`) — Headlines, manifesto, wordmark, giant cropped footer mark.
  - **Secondary (`--font-body`):** `Space Grotesk` (`300`, `400`, `500`, `600`) — Body prose, navigation, buttons, tabular indices (`01`–`04`), capabilities, form fields.
- **Craft Floor & Anti-Template Constraints:**
  - Zero gradient text, zero emoji icons, zero soft drop-shadow SaaS card kits.
  - Structural Swiss left-rail section indices instead of floating ALL-CAPS eyebrow spam.
  - Browser surfaces themed from palette (`::selection`, `caret-color`, scrollbars, `focus-visible`, `text-underline-offset`).
  - Full `prefers-reduced-motion` support and `>= 44px` mobile touch targets.

## 3. Architecture (8 Editorial Sections + 2 Signature Interactions)
1. **Header (`#home`)** — Minimal 3-stroke `A3FlowMark`, 6 anchor links, Dark/Light toggle, `Start a Conversation` CTA, accessible mobile drawer.
2. **Hero (`#home`)** — *Signature Moment 1*: Monumental `Ideas in Motion.`, `Built by Three. Shipped as One.`, dual CTAs, availability indicator, paired with a **Live 5×5 Triple-Line Modular Flow Matrix** (`M-01`–`M-06`) responding to hover/click with subtle GPU-friendly luminous pulses.
3. **Studio Introduction (`#studio`)** — Sticky Swiss left rail, `Where design clarity meets technical ambition.`, scroll-linked word clarity manifesto, and `8×1` horizontal A3Flow triple-line divider ribbon.
4. **Expertise (`#expertise`)** — Hairline-separated architectural rows (`01 Design`, `02 Technology`, `03 Product`) with interactive 100u construction grid reveal on each discipline's geometric glyph (`M-03`, `M-01`, `M-05`).
5. **Selected Works (`#works`)** — Filterable showcase (`All`, `Design`, `Technology`, `Product`, `Interactive`) with 4 structured placeholder case studies (`[Project Title 01–04]`), modular supergraphic covers (`WORK_MATRICES`), and an accessible slide-over **Case Study Drawer**.
6. **Experimental Lab (`#lab`)** — *Signature Moment 2*: High-contrast inverted monochrome band featuring 6 interactive R&D tracks (AI, 3D, WebGL, Interactive, Emerging Tech, R&D) and a **Live 4×3 Interactive A3Flow Matrix Playground** (click/keyboard cycle `M-01`–`M-06`, presets, `100u` construction grid toggle, live signal pulse, reset).
7. **Our Approach (`#approach`)** — 4-stage transparent ledger (`01 Discover`, `02 Define`, `03 Develop`, `04 Deliver`).
8. **The People (`#people`)** — `Three Perspectives. One Direction.` with 3 structured founder slots (`[Founder Name 01–03]`), each anchored by one highlighted stroke of the A3Flow triple-line mark.
9. **Contact (`#contact`)** — `Have an idea? Let's move it.` with 1-click Copy Email, elevated **Commission via Fiverr ↗** row, Instagram/LinkedIn links, and accessible inquiry form (scope chips, inline blur/submit validation, zero pre-disabled submit button).
10. **Footer** — Editorial closing, structured links (including Fiverr), location placeholder, copyright, and monumental cropped `A3Flow®` display lockup.

## 4. Truth & Placeholder Contract
- Zero fabricated clients, business metrics, testimonials, or founder biographies.
- All editable content, project case studies, founder slots, email, Fiverr URL, and social URLs live in `src/data/a3flowContent.ts`.
