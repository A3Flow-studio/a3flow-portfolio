# A3Flow® Responsive Hero & Mobile UI — Approved Design Specification

**Date:** 2027-01-01  
**Approved Direction:** User-supplied 3-Screen Mobile UI (`< 768px`) + Unified Scroll-Through Portal (`>= 768px`)  
**Scope:** Mobile Header & Persistent Floating Bottom Nav Pill (`Header.tsx`, `Footer.tsx`), Hero Section (`#top` — `HeroSection.tsx`, `ArchWindowPortal.tsx`, `a3flowContent.ts`), Mobile Selected Works Accordion (`WorksSection.tsx`, `WorksHoverList.tsx`)

## 1. Intent & Why
Preserve A3Flow®'s cinematic scroll-through Roman arch portal across every screen size while delivering the user's bespoke 3-screen mobile UI (`< 768px`): calm editorial breathing room on Screen 1, full-bleed manifesto & full-width pill CTA on Screen 2, a crisp hairline-indexed accordion showcase on Screen 3, and thumb-first navigation via a persistent obsidian floating bottom pill.

## 2. Mobile 3-Screen Architecture (`< 768px`)
- **Top Chrome (`Header.tsx`):** Left `A3FlowMark` + `A3Flow®`, right circular Theme Toggle (`size-11`). `Menu` and `Let's Talk` top pills are hidden below `md`. Top header reappears cleanly once the panorama settles (`p >= 0.85`).
- **Persistent Floating Bottom Pill (`Header.tsx`):** Fixed obsidian capsule (`max-w-[372px]`, safe-area inset bottom) containing `Works`, `Services`, `About` (`min-h-11`, spring `layoutId` active capsule synced to route or scroll position via `IntersectionObserver`), plus a circular neon lime `ArrowRight` button linking to `#contact`. `Footer.tsx` reserves bottom clearance (`pb-[calc(5.25rem+env(safe-area-inset-bottom))]`).
- **Screen 1 (Hero Landing, `p = 0%`):** Centered `• Open for Commissions · Worldwide` beacon positioned cleanly below the mobile header, centered carved Roman arch portal (`computeArchLayout` with tighter `topSafe`/`botSafe` and `object-[38%_52%]` pavilion focal crop so the recessed opening and concrete grooves frame inside the arch), bold `A3Flow®` wordmark, concise `HERO_CONTENT.mobileSummary`, and underlined `Commission via Fiverr ↗` link (`min-h-11`). `"Ideas in"` and `"Motion."` are intentionally omitted on mobile (`< 768px`) to preserve vertical calm and balance.
- **Screen 2 (Panorama Reveal, `p = 58%–100%`):** Full-bleed curved concrete pavilion over reflection pool, smooth dark bottom scrim (`h-[58%]`), 2-line `"Built by Three. / Shipped as One."` headline, concise subcopy, and full-width pill CTA `"Explore Selected Works"` with circular `ArrowRight` badge (`min-h-14`).
- **Screen 3 (`Selected Works` Accordion Index):** `Selected Works` heading with `04 Featured · 09 Archive` meta (cobalt dot hidden below `md`), hairline-divided rows defaulting to index `0` (`01 PMW Inbis`) expanded with its `aspect-[16/10]` preview visual, smooth `AnimatePresence` accordion expansion, and full-width outlined `"View All 09 Works ↗"` pill (`min-h-12`).

## 3. Responsive Breakpoint & Runway Matrix

| Viewport Class | Breakpoint | Runway | Arch Sizing Logic |
| :--- | :--- | :--- | :--- |
| **Mobile Portrait** | `< 768px`, `H >= 500` | `160svh` | `topSafe: clamp(106, 13.5svh, 126)`, `botSafe: clamp(242, 33.5svh, 286)`, `maxW: clamp(180, 64vw, 276)`, `maxH: 0.88 * availH` |
| **Landscape Phone / Short** | `H < 500` | `160svh` | `maxW: min(210, 26vw)`, `maxH: 0.88 * availH` |
| **Tablet Portrait** | `768px–1023px` | `195svh` | `maxW: clamp(200, 37vw, 316)`, `maxH: 0.84 * availH`; scroll-reveal `"Ideas / Motion."` when `(hover: none)` |
| **Short Laptop** | `1024px–1279px` or `H < 780` | `220svh` | Dual-axis `min(maxArchW, maxArchH * ASPECT)` |
| **Desktop / Ultrawide** | `>= 1280px` | `235svh` | `maxW: clamp(196, min(W, 1680) * 0.205, 340)`, `maxH: 0.88 * availH`, `max-w-[1680px]` container |

## 4. Accessibility & Craft Floor
- Single semantic `<h1 className="sr-only">` inside `#top` so heading hierarchy never duplicates across responsive branches.
- All mobile/tablet controls satisfy `>= 44×44px` touch targets (`min-h-11` / `size-11`).
- Crisp Lucide SVG icons only (`ArrowRight`, `ArrowUpRight`, `Moon`, `Sun`).
- Full `prefers-reduced-motion: reduce` fallback mirroring Mobile Screens 1 & 2 cleanly.
- Hover rules and pointer parallax remain gated to `@media (hover: hover) and (pointer: fine)`.
