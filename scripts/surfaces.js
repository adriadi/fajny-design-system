// Surfaces and the roles they switch (decision 33).
// The CSS build writes DARK_SURFACE as the .fds-surface-dark block, and the contrast check
// reads the same tables, so the two can never disagree. Names are token names without the
// fds- prefix.

// Base role -> the token it takes inside .fds-surface-dark.
export const DARK_SURFACE = {
  'color-text': 'color-text-on-dark',
  'color-text-muted': 'color-text-muted-on-dark',
  'color-border': 'color-border-on-dark',
  'color-border-rule': 'color-border-rule-on-dark',
  'color-focus': 'color-focus-on-dark',
  'color-action': 'color-action-on-dark',
  'color-action-hover': 'color-action-hover-on-dark',
  'color-accent': 'color-action-on-dark',
  'color-text-on-action': 'color-text-on-accent-on-dark',
  'color-text-on-accent': 'color-text-on-accent-on-dark',
};

// Elements that are a surface of their own (decisions 62, 76). The default card is always light, so inside
// a dark surface it brings back the light value of every switched role; the dark card always takes the
// dark values. color-focus is set on their children only: the card's own focus ring is drawn outside
// it, so it keeps the focus colour of the surface around the card.
// The Highlight (decision 76) is the same: the light variant is always light, the dark variant always dark.
export const LIGHT_ELEMENTS = ['.fds-card:not(.fds-card--dark)', '.fds-highlight:not(.fds-highlight--dark)'];
export const DARK_ELEMENTS = ['.fds-card--dark', '.fds-highlight--dark'];
export const OUTER_ROLES = ['color-focus'];

// Roles that must never appear on a dark surface: forms and status messages are light-only.
export const LIGHT_ONLY = ['color-error', 'color-success', 'color-text-placeholder', 'color-border-input', 'color-border-strong'];

// Roles that look the same on every surface: the secondary button keeps its light fill and navy label
// inside a dark surface, so none of them may get a dark-surface value.
export const SAME_ON_EVERY_SURFACE = ['color-secondary', 'color-secondary-hover', 'color-text-on-secondary'];

// Roles with no contrast minimum (WCAG exempts pure decoration).
export const DECORATIVE = ['color-border', 'color-border-highlight'];

const LIGHT = ['color-background', 'color-surface', 'color-surface-subtle'];
const ALL_LIGHT = [...LIGHT, 'color-surface-highlight'];
const DARK = ['color-surface-dark'];

// Every pair the system allows: [foreground role, backgrounds, minimum ratio].
// 4.5 = body text, 3 = large text (24px+) and non-text (borders, focus rings).
// On a dark background the foreground is looked up through DARK_SURFACE.
export const PAIRS = [
  ['color-text', [...ALL_LIGHT, ...DARK], 4.5],
  ['color-text-muted', [...ALL_LIGHT, ...DARK], 4.5],
  ['color-text-placeholder', LIGHT, 4.5],
  // The accent Tag's text on its own dark fill (decision 70): linen inside a dark surface. On light surfaces
  // the accent is a fill, checked below as the background of color-text-on-accent.
  ['color-accent', DARK, 4.5],
  ['color-error', LIGHT, 4.5],
  ['color-success', LIGHT, 4.5],
  ['color-border-input', LIGHT, 3],
  ['color-border-strong', LIGHT, 3],
  // Decorative lines, and the current link of the Navigation (text and underline): 4.5 covers the text.
  ['color-border-rule', [...ALL_LIGHT, ...DARK], 4.5],
  ['color-focus', [...ALL_LIGHT, ...DARK], 3],
  // Text on fills, on light and dark surfaces alike.
  ['color-text-on-action', ['color-action', 'color-action-hover'], 4.5],
  ['color-text-on-accent', ['color-accent'], 4.5],
  // Inside a dark surface the accent and the action are the linen and white fills, and their text is navy.
  ['color-text-on-accent-on-dark', ['color-action-on-dark', 'color-action-hover-on-dark'], 4.5],
  // The secondary button: the same on light and dark surfaces (SAME_ON_EVERY_SURFACE).
  ['color-text-on-secondary', ['color-secondary', 'color-secondary-hover'], 4.5],
];

export const DARK_BACKGROUNDS = DARK;
