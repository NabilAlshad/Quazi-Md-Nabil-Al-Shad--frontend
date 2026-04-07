/**
 * Hero background gradients are isolated here for readability and reuse.
 * Keep values in sync with the design tweaks applied in HeroBanner.
 */
export const HERO_SCANLINES_GRADIENT_DARK = `repeating-linear-gradient(
  180deg,
  rgba(31, 115, 255, 0.18) 0px,
  rgba(31, 115, 255, 0.18) 4px,
  transparent 4px,
  transparent 20px
)`;

export const HERO_SCANLINES_GRADIENT_LIGHT = `repeating-linear-gradient(
  180deg,
  rgba(66, 127, 233, 0.08) 0px,
  rgba(66, 127, 233, 0.08) 4px,
  transparent 4px,
  transparent 20px
)`;

export const HERO_BLACK_OVERLAY_GRADIENT_DARK = `linear-gradient(
  180deg,
  rgba(2, 5, 16, 22) 20%,
  rgba(2, 5, 16, .16) 75%,
  transparent 24%,
  transparent 100%
)`;

export const HERO_BLACK_OVERLAY_GRADIENT_LIGHT = `linear-gradient(
  180deg,
  rgba(255, 255, 255, 0.82) 0%,
  rgba(244, 249, 255, 0.62) 30%,
  rgba(235, 244, 255, 0.28) 58%,
  transparent 100%
)`;

export const HERO_LEFT_GLOW_GRADIENT = `radial-gradient(ellipse 52% 62% at 0% 88%, rgba(31,115,255,0.72) 0%, rgba(31,115,255,0.35) 42%, transparent 78%)`;

export const HERO_RIGHT_GLOW_GRADIENT = `radial-gradient(ellipse 52% 62% at 100% 88%, rgba(31,115,255,0.72) 0%, rgba(31,115,255,0.35) 42%, transparent 78%)`;

export const HERO_CENTER_GLOW_GRADIENT = `radial-gradient(ellipse 62% 68% at 50% 92%, rgba(31,115,255,0.42) 0%, rgba(31,115,255,0.24) 48%, rgba(31,115,255,0.08) 70%, transparent 86%)`;
