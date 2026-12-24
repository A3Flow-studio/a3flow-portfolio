import type { StrataTheme } from "../data/strataContent";

export const THEME_TOKENS: Record<StrataTheme, string> = {
  dark: "[--st-bg:#090908] [--st-raised:#131311] [--st-line:#2b2b27] [--st-ink:#f1f0ec] [--st-soft:#c9c8c2] [--st-mute:#979690] [--st-on-ink:#090908] [--st-slab:241_240_236]",
  light:
    "[--st-bg:#f2f1ec] [--st-raised:#e9e8e1] [--st-line:#d2d1c9] [--st-ink:#121210] [--st-soft:#3b3a36] [--st-mute:#66655f] [--st-on-ink:#f2f1ec] [--st-slab:18_18_16]",
};

export const FONT_BODY = "[font-family:Poppins,ui-sans-serif,system-ui,sans-serif]";
export const FONT_DISPLAY =
  "[font-family:Outfit,Poppins,ui-sans-serif,system-ui,sans-serif]";
export const EASE_OUT_EXPO = "ease-[cubic-bezier(0.23,1,0.32,1)]";
export const FOCUS_RING =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[color:var(--st-ink)]";
export const CONTAINER_X = "px-5 sm:px-8 lg:px-12 xl:px-16";
export const SECTION_HEADING =
  "text-[clamp(1.9rem,4.4vw,3.75rem)] font-light leading-[1.1] tracking-[-0.02em] text-[color:var(--st-ink)]";
export const BODY_TEXT =
  "text-[0.95rem] font-light leading-relaxed text-[color:var(--st-soft)] sm:text-base";
export const MUTED_TEXT =
  "text-[0.8125rem] font-light leading-snug text-[color:var(--st-mute)]";
export const ACCENT_TEXT =
  "[background-image:linear-gradient(95deg,var(--st-soft),var(--st-mute))] bg-clip-text text-transparent [-webkit-box-decoration-break:clone] [box-decoration-break:clone]";

export const BTN_BASE = `group inline-flex cursor-pointer items-center justify-center gap-2 rounded-full text-sm font-normal transition-[transform,background-color,border-color,color,opacity] duration-200 ${EASE_OUT_EXPO} active:scale-[0.97] ${FOCUS_RING}`;
export const BTN_SOLID = `${BTN_BASE} bg-[color:var(--st-ink)] text-[color:var(--st-on-ink)] hover:opacity-85`;
export const BTN_PRIMARY = `${BTN_SOLID} px-6 py-3.5`;
export const BTN_SECONDARY = `${BTN_BASE} px-6 py-3.5 border border-solid border-[color:var(--st-line)] text-[color:var(--st-ink)] hover:border-[color:var(--st-mute)]`;
