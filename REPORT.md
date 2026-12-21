# REPORT B-055: Cobalt and linen palette

Branch `tokens/colors` from `origin/main` (`1b58655`), commit `a14e53d`, pushed. **Not merged.** (My local `main` is behind origin; I did not touch it and branched from `origin/main`.)

## Result
- `npm run build` passes. **43 pairs** checked (was 43). The check was not changed.
- Primitives added: `cobalt.50/100/300/700/800`, `linen.50`. Roles changed as in the table, all 20 except `color-accent` (see below). `color-text` and `color-text-muted-on-dark` unchanged.
- Every changed token description has its new value and contrast numbers. The numbers in your table match what I computed.
- Also updated: the descriptions of `error`, `success`, `border-input`, `text-on-accent`, `text-muted-on-dark`, the comments in `components/button.css` and `navigation.css`, and the contrast numbers and colour words in `docs/button.md`, `card.md`, `highlight.md`, `input.md`, `navigation.md`, `tag.md`. The previews, `tokens/css/tokens.css`, `tokens/figma/tokens-studio.json` and `tokens/figma/color-collection.js` are rebuilt.

## Removed primitives
`navy.100`, `navy.200`, `navy.300`, `navy.700`, `navy.800`, `gold.800`, `sand.50`, `sand.100`. Kept: `navy.900`, `gold.500` (still used by `color-accent`), `sand.300`, `sand.400`, `stone.400`, `stone.600`, `red.700`, `green.700`, `white`.

## `color-accent`: stopped at this role (needs your decision)
`color-accent` is still `gold.500`. It appears on light surfaces, so linen would be invisible there:

| Where | Surface | Use |
| --- | --- | --- |
| `components/card.css:79`, the hover badge of a linked card with an image | light surfaces (background, surface-subtle, and a default card inside a dark surface) | gold circle, navy arrow on it (`color-text-on-accent`, 6.11:1) |
| `components/tag.css:50-52`, `fds-tag--filled` | any surface | gold pill, navy text (6.11:1) |
| `components/tag.css:44-47`, `fds-tag--accent` | dark surfaces only | gold text and border on a dark fill: **4.58:1** on cobalt (was 6.11:1). Still passes 4.5:1 |
| `docs/navigation-preview.html` (preview only) | a gradient | gold as a stop in the "behind" frame |

Options: keep gold as the one accent colour (the site then still has gold), or a new switching role (as you suggested), or pick another accent. I did not invent one. Note that "no gold" on the site is not possible while `color-accent` stays gold.

## A pair the check does not cover, and it fails
The secondary card (`fds-card--dark`) draws a sheen of `color-surface` over the dark surface at 10.5% (1.5 × `opacity-tint` 0.07). On cobalt, at the peak: title (linen) 5.89:1, but muted text (`color-text-muted-on-dark`, 4.68:1 on plain cobalt) falls to **3.68:1**, under 4.5:1. Before, the doc said 4.58:1. I wrote the real number in `docs/card.md` and changed nothing else. Options for you: a lighter muted-on-dark value, a smaller tint, or no muted text in the corner.

## Not done
- **The Figma colour page** is not rebuilt in the file: `tokens/figma/color-collection.js` is regenerated, but I did not run it in Figma. Screenshots below are from the HTML previews.
- Button focus ring on the dark preview is linen (white-ish) on cobalt, 7.50:1.

## Screenshots (`b055/`)
`b055-1-button.png` (primary, secondary, link, navigation; hover and focus; light and dark), `b055-2-highlight.png`, `b055-3-card.png` (dark surface at the bottom, with the secondary cards), `b055-4-tag.png` (accent tag on dark).

## Ready-to-paste entry for `DECISIONS.md`
> **106. Cobalt and linen palette.** The colour tokens changed; the roles did not. Navy stays as the text colour. Cobalt (`#0047AB`) is the colour of actions, focus, decorative rules and every dark surface; linen (`#FAF0E6`) is the quiet surface and the text and action on dark. White pages stay. Gold leaves actions, focus, rules and the dark surface; `color-accent` stays gold until a decision on a switching accent (it is also used on light surfaces). Light Highlight and secondary button use light cobalt. Contrast: linen on cobalt 7.50:1; cobalt on white 8.44:1; navy on linen 10.02:1; muted on linen 5.25:1. The check still has 43 pairs and passes. Rejected: navy + gold (low contrast on dark with navy as the dark surface and a gold action), sand + coral, and walnut + linen + cobalt with walnut as the text colour.
