# B-053: Card order, next-case-study links, Fajny card copy, parking-lot notes

Cleanup brief, bundling the small fixes left over from B-052 plus two new decision-log entries. All in the **portfolio** repo except item 5, which is in **this repo** on `main` (a `git worktree`, never a reset/checkout in this clone - see the standing rule). Own branch off current `portfolio` `main`, e.g. `portfolio/fajny-ds-cleanup`. The case-study page's own text/widget-content mismatch (B-052's actual bug) is already fixed and pushed directly to `portfolio/fajny-ds-case-study` (commit `ad7c9f9`) - not part of this brief.

## 1. Reorder the project grid

In `index.html`'s `PROJECTS` array, reorder the 4 entries to: **Fajny Design System → HAWK AI → Curaay → SKYFLD (Scouting Notes)**. Today's order is Curaay, SKYFLD, HAWK AI, Fajny. Just reorder the existing objects - don't change their contents yet (that's step 2).

## 2. Fajny card copy

Same `PROJECTS` entry, update `desc` only:

- Was: `'A short field guide to building a mini design system with Claude Code and Figma MCP - decisions, trade-offs, and the handoff in between.'`
- New: `'A full design system - tokens, components and a documented handoff - built with Claude Code and Figma MCP in days, not weeks.'`

Leave `tag`, `title`, `label`, `color`, `accent`, `image` and `link` as they are.

## 3. Close the "next case study" loop

The 4 case-study pages link to each other in a loop; today it's Curaay → Scouting Notes → HAWK AI → Curaay, and Fajny has no link at all. With the new order (step 1) the loop should be: **Fajny → HAWK AI → Curaay → Scouting Notes → Fajny**.

- `usecases/hawk-case-study.html` → Curaay: **already correct, no change.**
- `usecases/curaay-case-study.html` → Scouting Notes: **already correct, no change.**
- `usecases/scouting-notes-case-study.html`: change its `next-project` link from HAWK AI to **Fajny**.
- `usecases/fajny-design-system-case-study.html`: **add** a `next-project` block, pointing at **HAWK AI** (it has none today).

Match the exact pattern already used on the other 3 pages:

```html
<a href="HREF" class="next-project">
  <div>
    <div class="next-label">Next case study</div>
    <div class="next-title">TITLE</div>
  </div>
  <div class="next-arrow">→</div>
</a>
```

`next-title` is always the **target page's own `<h1>` text**, with any `<em>` unwrapped (not the home-page card title - check how Curaay's and Hawk's own links already do this if unsure). So:

- Scouting Notes → Fajny: `href="fajny-design-system-case-study.html"` (no password - Fajny isn't gated), title `A design system is what keeps an AI agent from guessing`.
- Fajny → HAWK AI: `href="../password.html?next=usecases/hawk-case-study.html"` (HAWK AI is gated - same prefix the other two gated links already use), title `Hundreds of criminal patterns. None had a paper trail.`

Place Fajny's new block in the same position the other 3 pages use it (right after the last content section, before the closing `</div>` of the page wrapper).

## 4. Link the finished design-system artifact from the case-study page

The "Fajny design system" components artifact is now fully built (all 6: Button, Input, Card, Navigation, Highlight, Tag) at `https://claude.ai/artifact/Edn3F15g33yNgdEDZNNR63`. Add one link to it on `usecases/fajny-design-system-case-study.html`, near the paragraph that says "The system settled into 6 fully built components...documented in both Figma and code" (section numbered "06" / "The result" in the page). A short inline link right after that sentence is enough, e.g. "See the full documented system →" - use your judgment on exact wording and whether it reads better as a plain link or a small `fds-button--link`. Open in a new tab (`target="_blank" rel="noopener"`), since it's off-site.

## 5. Two parking-lot entries in `DECISIONS.md` (this repo, `main`, via worktree)

Append these two lines to the existing `## Parking lot` list, matching its exact format (`- **Title**: description. Added 2026-12-01.`):

- A warning/amber status-color token: Tag's status dot currently only has real tokens for success (green) and error (red); "needs watching"-type amber/warning states (used ad hoc in the Fajny case-study results grid) have no token yet and shouldn't get one invented on the fly.
- A Skill for design-system builds: this project's "Fajny design system" components artifact fell out of sync with the actual build (it documented 1 of 6 components for weeks after all 6 were built) because keeping it current was manual and easy to forget. Worth a Skill that all future design-system work follows, so the components artifact, `DECISIONS.md` and the live components stay in lockstep by default instead of needing a manual catch-up pass like this one.

## What's deliberately NOT in this brief

B-052's `REPORT.md` (question 6) flagged that `contact.php` had an uncommitted change in the working tree it was building in. That edit was the owner's own (a security/deliverability hardening pass: origin-restricted CORS instead of `*`, a honeypot field, control-character stripping instead of HTML-escaping, input-length caps, a dedicated `From`/envelope-sender address). It's already committed and pushed directly to `portfolio/fajny-ds-case-study` (commit `245480f`) - not part of this brief, nothing left to do here.

## Report back

Usual format: screenshots of the reordered grid (desktop + mobile), the new Fajny → HAWK AI link and the updated Scouting Notes → Fajny link (both pages, near the bottom), and confirmation the two `DECISIONS.md` lines landed on `main`.
