# BRIEF B-056: Accent and muted text on dark, finishing the cobalt palette

Adrianna answered the two open points from the B-055 report. Continue on `tokens/colors` (same branch, on top of `a14e53d`). **Don't merge.**

## 1. `color-accent` switches with the surface
No new role. Same pattern as the other roles (decision 33): the dark surface redefines it.

| Role | Light surfaces | Inside `.fds-surface-dark` |
| --- | --- | --- |
| `color-accent` | cobalt.700 | linen.50 |
| `color-text-on-accent` | linen.50 (7.50:1) | navy.900 (10.02:1) |

Results to check:
- card hover badge (`card.css:79`): cobalt circle, linen arrow on light; on a default card inside a dark surface the card itself is light, so it stays cobalt there too. Check it.
- `fds-tag--filled`: cobalt pill, linen text on light; linen pill, navy text on dark.
- `fds-tag--accent` on dark: linen text and border, 7.50:1.
- `docs/navigation-preview.html`: replace the gold gradient stop with cobalt.700.

Then remove `gold.500`. No gold left in tokens, components or docs (except the history in `DECISIONS.md`, which you don't touch).

## 2. `color-text-muted-on-dark`
sand.400 → **cobalt.100 `#CCDCF2`**. 6.06:1 on cobalt.700, 4.76:1 at the peak of the secondary card sheen (10.5% white over cobalt). Update the numbers in `docs/card.md`. If `sand.400` is then unused, remove it.

The contrast check does not cover the sheen. Don't change the check. In the report, say whether a pair for it could be added and how; Adrianna decides.

## 3. Build and report
- `npm run build` passes, number of pairs.
- Screenshots: card (dark surface with secondary cards), tag (all variants, light and dark), the hover badge.
- Update the ready-to-paste `DECISIONS.md` entry from B-055: accent switches cobalt/linen, gold removed, muted on dark is cobalt.100. Reasons from Adrianna: linen is invisible on white; sand muted text failed AA on the card sheen.

Write `REPORT.md` on `handoff`.
