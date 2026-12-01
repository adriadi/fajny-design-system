# REPORT B-052: Fajny Design System case study page

Branch `portfolio/fajny-ds-case-study` (portfolio repo), commit `86aef45`, pushed. Built on top of your screenshots commit `2dddebc`. Nothing merged.

## What I did
- Added `usecases/fajny-design-system-case-study.html`, copied from the Scouting Notes boilerplate: `fds-nav--minimal` bar with `← All work`, hero text (tag, title with an `<em>`, Role/Status/Focus), sticky hero image zone, `sections-wrapper`, progress bar and loader. No password gate, as you decided.
- `index.html`: 4th `PROJECTS` entry now has `link: 'usecases/fajny-design-system-case-study.html'` and `label: 'Fajny Design System · 2026'`. No component code touched. The card now shows "Read case study" and is a link.

## Layout calls (the test)
- 7 sections from the 7 beats, headlines written by me, numbered only by the existing `section-num` decoration: "Without a system, an agent guesses as much as a person" / "Thirty-six font sizes for a one-person portfolio" / "One decision-maker, one builder, one reviewer" / "Buttons are always a pill - with one deliberate exception" / "A new page, to see what the agent does when it can't copy" / "Weeks of foundations in a few days - and a gap made visible" / "What I would do differently, and what comes next". "Decyzja #1" became the label "Decision".
- Your text is unchanged except being split into paragraphs; the "Tokens first, components second" sub-heading in Setup is mine.
- `fds-highlight--dark` for the five lines that are the point of a section (the shift, the first real decision, the button rule, 3.13:1). Used the dark variant only, not the quote variant.
- Diagram 1 (Work with Me results): 3 plain `fds-card`s, each with an `fds-tag` + dot ("Passing", "To fix", "Unasked"), a short title and your one-line text. Diagram 2 (next steps): 4 `fds-card`s with the overline "Later" and a title only. Both are not links, so no hover.
- The 5 images use `.img-block`/`.img-caption` with your suggested captions. Placement: handoff report in Setup, palette after the tokens paragraph, measurement table and contrast check in the audit, live preview closing the result.
- Closing note: last element in the last section, a hairline above and muted small-ish text, bold lead-in "A note on how this page came to be:", your wording unchanged.
- Hero image: `fajny-ds-palette-teaser.png` (cover, 620px, 320px on mobile). Not in your brief, so flagging it.
- Page-specific CSS uses `--fds-*` tokens only (card grids and the note). Loaded `card.css` and `tag.css` in addition to the usual set.

## Checked
Console clean at 1440 and 390 wide; no horizontal overflow at 390; links and image paths resolve on `file://`. Not tested: over http, real touch, widths under 390, keyboard Tab through the page.

## Questions
1. The card title on the home page says "92 decisions", the page text says ninety-four (and 92% held, seven revised). Which is right? I left both as written.
2. The card description says "A short field guide to building a mini design system" while the page is a case study. Leave it?
3. The hero is the palette teaser; do you want a different image there?
4. The page ends with the closing note, with no "Next case study" link like the other pages. Add one (to Scouting Notes)?
5. Meta values in the hero (Role: Designer and decision-maker, Status: Live on GitHub, Focus: Design systems for AI agents) are my wording. OK?
6. `contact.php` has an uncommitted change in the portfolio working tree that isn't mine; I didn't touch or commit it.

## Screenshots (none are gated pages)
b052-1-case-study-desktop.png, b052-2-closing-note.png, b052-3-case-study-mobile.png, b052-5-home-card-linked.png
