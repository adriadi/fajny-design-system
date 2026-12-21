# BRIEF B-055: Cobalt and linen palette

Adrianna chose a new palette for the portfolio and the system: white pages, navy text, cobalt for actions and dark blocks, linen for quiet surfaces. Gold goes. This brief changes the colour tokens only. Components keep using the same semantic roles.

Branch `tokens/colors` from `main` (decision 32: one branch per topic). **Don't merge.** Adrianna checks the design system page first.

`DECISIONS.md` is hers. Don't edit it. In the report, write a ready-to-paste decision entry for her (what changed, why, rejected: navy + gold, sand + coral, walnut + linen + cobalt with walnut).

## 1. New primitives

| Token | Value |
| --- | --- |
| `cobalt.50` | `#E6EEF9` |
| `cobalt.100` | `#CCDCF2` |
| `cobalt.300` | `#7FA3D9` |
| `cobalt.700` | `#0047AB` |
| `cobalt.800` | `#003A8C` |
| `linen.50` | `#FAF0E6` |

When section 2 is done, remove every primitive no semantic token uses any more (likely `navy.700`, `navy.300`, `navy.200`, `navy.100`, `navy.800`, `gold.500`, `gold.800`). List what you removed. `navy.900` stays: it is the text colour.

## 2. Semantic roles: new values

| Role | Was | Now | Check |
| --- | --- | --- | --- |
| `color-text` | navy.900 | **unchanged** | |
| `color-action` | navy.900 | cobalt.700 | linen.50 on it 7.50:1 |
| `color-action-hover` | navy.700 | cobalt.800 | linen.50 on it 9.41:1 |
| `color-text-on-action` | sand.50 | linen.50 | |
| `color-focus` | navy.900 | cobalt.700 | 8.44:1 on white, 7.50 on linen |
| `color-border-rule` | navy.900 | cobalt.700 | |
| `color-border-strong` | navy.900 | cobalt.700 | input underline when focused |
| `color-border-highlight` | navy.300 | cobalt.300 | decorative, 2.21:1 on cobalt.50 |
| `color-surface-highlight` | navy.100 | cobalt.50 | text 9.64:1, muted 5.05:1 |
| `color-surface-subtle` | sand.100 | linen.50 | text 10.02:1, muted 5.25:1, input border 3.36:1 |
| `color-secondary` | navy.100 | cobalt.50 | label navy 9.64:1 |
| `color-secondary-hover` | navy.200 | cobalt.100 | label navy 8.09:1 |
| `color-surface-dark` | navy.900 | cobalt.700 | |
| `color-text-on-dark` | sand.50 | linen.50 | 7.50:1 on cobalt.700 |
| `color-text-muted-on-dark` | sand.400 | **unchanged** | 4.68:1 on cobalt.700 |
| `color-border-on-dark` | navy.800 | cobalt.800 | decorative |
| `color-border-rule-on-dark` | gold.500 | linen.50 | |
| `color-focus-on-dark` | gold.500 | linen.50 | 7.50:1 |
| `color-action-on-dark` | gold.500 | linen.50 | navy text on it 10.02:1 |
| `color-action-hover-on-dark` | sand.50 | white | navy text on it 11.3:1 |
| `color-accent` | gold.500 | linen.50 | see note |

Note on `color-accent`: today it is the gold fill (experience dots, pressed skill, accent button, secondary-link underline). Linen on a white page is invisible. Before you change it, list every place `color-accent` appears and on which surface. If it appears only inside dark surfaces, set it to linen.50. If it also appears on light surfaces, **stop at this role and write the list in the report**: it needs a decision from Adrianna (a new switching role is one option). Don't invent a role.

Update every token description so it matches the new value and its contrast numbers. No references to this brief or to a chat (CLAUDE.md, "Writing in the repo").

## 3. Build and checks

1. `npm run build` passes. The contrast check stays as it is: if a pair fails, report it, don't change the check.
2. Give the number of pairs checked (it was 43).
3. Rebuild the component previews and the Figma colour page script output, if they build from tokens.
4. Screenshots: design system colour page, button preview (primary, hover, on dark), highlight preview, card preview on a dark surface.

Write `REPORT.md` on `handoff` with the result, the removed primitives, the `color-accent` list and the decision entry for `DECISIONS.md`.
