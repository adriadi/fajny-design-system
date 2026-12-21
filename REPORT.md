# REPORT B-056: Accent and muted text on dark

Branch `tokens/colors`, commit `d09b7dd` (on top of `a14e53d`), pushed. Not merged.

## Result
`npm run build` passes. The contrast check has **43 pairs**, the same as before, and I did not change it.

## 1. `color-accent` switches with the surface
- `color-accent`: cobalt.700 on light surfaces; inside `.fds-surface-dark` it takes `color-action-on-dark` (linen.50). 
- `color-text-on-accent`: linen.50 (7.50:1) on light; navy.900 inside a dark surface (10.02:1).
- **One new token was needed:** `color-text-on-accent-on-dark` (navy.900). The old `color-text-on-accent` was navy and served as the dark-surface value of `color-text-on-action`; it is linen now, so the navy value needed a home. It follows the existing `-on-dark` pattern and no component references it. No new role. If you prefer another name, say so.
- `color-text-on-action` and `color-text-on-accent` both switch to `color-text-on-accent-on-dark` inside a dark surface.
- Pairs in `scripts/surfaces.js`: `color-text-on-accent` on `color-accent` (light); `color-text-on-accent-on-dark` on `color-action-on-dark` and `color-action-hover-on-dark`; `color-accent` (linen) on `color-surface-dark` 7.50:1.
- Card hover badge: cobalt circle, linen arrow. The default card is always light, so it stays cobalt inside a dark surface too (screenshot). A secondary card with a badge would be linen with a navy arrow (10.02:1); none exists today.
- `fds-tag--filled`: cobalt pill with linen text on light; linen pill with navy text inside a dark surface.
- `fds-tag--accent` on dark: linen text and border, 7.50:1.
- `docs/navigation-preview.html`: the gradient stop is now `color-action` (cobalt.700; the build script uses the role, not the primitive).
- `gold.500` removed.

## 2. Muted text on dark
- `color-text-muted-on-dark`: sand.400 → cobalt.100: **6.06:1** on cobalt.700, **4.76:1** at the sheen peak (computed from 10.5% white over cobalt).
- `docs/card.md`, `docs/tag.md`, `docs/highlight.md`, `docs/button.md` updated (the card.md 3.68:1 row is now 4.76:1).
- `sand.400` removed; it had no other use. `cobalt.100` description now also names this use.

## Gold: what is left
Searched everything except `DECISIONS.md`. Left on purpose, for you to decide:
- "Never gold" in the typography descriptions (`subheading`, `card-title`, `quote`; decisions 28 and 76) in `tokens/typography.tokens.json`, and so in `tokens/css/tokens.css`, `tokens/figma/typography-collection.js` and every preview. That is the typography branch; the rule is now empty but harmless. Say if you want it dropped there.
- `README.md:160` and `docs/navigation.md:34` mention gold as history (the retired gold emphasis; gold underline at 1.64:1 as the reason for `color-border-rule`).
- The photo illustration in `docs/tag-preview.html` had a gold circle; it is cobalt now.

## Could the check cover the sheen?
Yes. The sheen is white at 10.5% over `color-surface-dark`, strongest at the top left corner. A pair would need a computed background: blend white over `color-surface-dark` at the card's peak alpha and test `color-text-muted` (dark value) against that, 4.5 minimum. `check-contrast.js` takes background role names only, so it would need one extra table entry, e.g. `SHEEN_PEAK = 0.105` read from the same place as `card.css`, plus a blend helper. Today it gives 4.76:1. The peak alpha lives in `components/card.css`; to avoid two copies, it would be a token or the script would parse the CSS. Your call; I did not add it.

## Not done
- Figma colour page not rebuilt in the Figma file (script output regenerated only).
- The portfolio site is untouched (P-018 not started).

## Screenshots (`b056/`)
- `b056-tag.png`: tag preview, all variants on page, subtle, dark and over a photo.
- `b056-card.png`: card preview: default cards on three surfaces, hover badge (linked image card states, light and inside the dark surface), and secondary cards on the dark surface.

## Ready-to-paste entry for `DECISIONS.md` (replaces the B-055 one)
> **106. Cobalt and linen palette.** The colour tokens changed; the roles did not, apart from one value token. Navy stays as the text colour. Cobalt (`#0047AB`) is the colour of actions, focus, decorative rules and every dark surface; linen (`#FAF0E6`) is the quiet surface and the text and action on dark. White pages stay. Gold is removed. `color-accent` switches with the surface like the other roles: cobalt on light surfaces, linen inside a dark surface, with `color-text-on-accent` linen and navy to match (`color-text-on-accent-on-dark` holds the navy). Muted text on dark is cobalt.100 (6.06:1 on cobalt, 4.76:1 at the peak of the secondary card sheen). Light Highlight and secondary button use light cobalt. Contrast: linen on cobalt 7.50:1; cobalt on white 8.44:1; navy on linen 10.02:1; muted on linen 5.25:1. The check has 43 pairs and passes. Reasons: linen is invisible on white, so the accent cannot be linen everywhere; sand muted text failed AA on the card sheen. Rejected: navy + gold, sand + coral, and walnut + linen + cobalt with walnut as the text colour. (Add your reasons for the rejected palettes: none were given.)
