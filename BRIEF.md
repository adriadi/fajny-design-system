# B-052: Fajny Design System case study page - real text, real screenshots, built by the agent as a test

Decision 93 (the "Coming soon" 4th project card from B-051 points at this page once it exists). Own branch in the **portfolio** repo, already started: `portfolio/fajny-ds-case-study` (branched from current `main`, `d27a997`). I've already pushed one commit to it adding 5 screenshots to `images/` - pull it before you start, don't branch fresh. This brief itself lives on `fajny-design-system`'s `handoff` branch as usual; the actual build happens in `portfolio`.

## 0. Read this part first - what this brief actually is

This one is different from the usual brief. The owner wrote the case-study text herself (in the Claude Docs artifact, now final) and picked real screenshots from the project. She wants to see what you do with them once you have the design system components available - a test of the system, not just a page to ship. So:

- The text below is organized by narrative beat (Hook, Problem, Setup, Decision, Audit, Result, Reflection), not by literal on-page heading. Don't put "1. Hook" or "4. Decyzja #1" on the page as a heading - write a real section headline the way the other three case studies do (short, specific, no numbering). Use your judgment.
- Same for layout choices inside a section - which `fds-*` components to reach for, how to break up a long paragraph, whether something becomes a pull-quote. The only hard constraints are in section 4 (page conventions) and section 6 (the images and the closing note, verbatim).
- If something in the text reads like it wants a visual (the "Work with Me" test results, the four next-steps items) and a card grid or similar would fit, use one - but don't force it. Plain paragraphs are a fine answer too.

## 1. The text (final, hers, don't rewrite it)

**Hook**
A design system used to be a "nice to have" - something that kept a product consistent while designers did the real work of noticing when it wasn't. That job doesn't belong only to designers anymore. Hand an AI agent a vague brief and it will happily invent a new shade of red or a slightly different border-radius every time, not because it's careless, but because nothing told it not to. A design system is what tells it. That's the actual shift: not "AI makes design systems easier to build," but "without one, an agent ends up guessing just as much as a person would."

**Problem**
Even a basic design system is a relief when designing with AI. Tools like Claude Code or Claude Design base their output on design documentation and stick to the rules with every task. Keeping an eye on proper sizes and hex colors is one less thing to think about - like not having to guess whether a button should be a pill or a rectangle - so there's more room to focus on what's really important.

When I built my website I didn't bother creating a design system. I chose the colors, fonts and kept an eye on spacing and sizes - what could go wrong with such a small website?

Claude Code had access to every file, so we started the audit. It showed duplicates in colors (`--accent` meant 3 different colors on main page and subpages) or duplicated aliases for the same hex value. Some later fixes seemed only to be patches, not fully fixing the problem.

The scale was missing: I had 36 (!!!) sizes for fonts, different border-radiuses and spacings. For the eye everything might seem okay, but it definitely wasn't. Thirty-six font sizes for a one-person portfolio made me stop and reread that number twice.

When the smallest atoms were so unorganised, the components were no better. There were many separate classes instead of defined variants, each with a slightly different shape. Some of them had same roles, but different numbers. Contact forms had too low a contrast, and its error states missed the point as well.

`CLAUDE.md` didn't exist. This file was supposed to be the project's main memory and onboarding for whoever - or whatever - picked up the work. As a result, the agent had to play a guessing game every time we started work on the project. That might be the main reason all these inconsistencies kept happening: there was no single source of truth. Somewhere in that mess was the first real decision to make - not which color was correct, but which inconsistencies were accidents, and which ones I'd actually chosen on purpose.

**Setup and roles**
We started work from the smallest atoms, to the components: I made a plan of action and what the design system's setup should look like. Claude Code became the builder - it was given specific tasks and had to build the code, commits, and files. It did not make decisions; all decisions had to be made by me first, as the decision-maker, and afterwards the result was also reviewed by me, before moving to the next part of the project. An important part of this was Claude - who acted as my assistant. Claude reviewed Claude Code's work and wrote the briefs - a core communication point. In practice that meant two files on a shared "handoff" branch - BRIEF.md going in with my instructions, REPORT.md coming back with the results - plus a separate DECISIONS.md log where every real decision got written down. I know all of this could have been done with just Claude Code alone, but I used Claude chat as a middleware - for code review, brainstorming and smooth handoff between me and Claude Code. A key element that set it apart from a simple "I used AI" was that, before anything was merged, I added an extra verification. There were moments when Claude Code said one thing but did another, like trimming images for cards. That was caught thanks to the extra verification step, before it got pushed further. Merging was never automatic either - that step stayed mine, by hand, only after I'd signed off, never straight to main. That structure would hold up just as well with more than one person on the other side of the handoff - the files carry the context, not anyone's memory of a conversation - though nobody but me has actually used it yet, so that's a claim the structure is built for, not one I've proven.

We started the system from tokens, not components. I pulled the colors straight off the live site and went through them myself - deciding what stayed, what didn't, and what needed an actual function instead of just existing. The gold accent is a good example: once it got checked for contrast, it came out calmer and less saturated than the original - a deliberate step down for accessibility, not a stylistic whim.

Once those colors sat in one simple JSON file, Tokens Studio took over the rest: functions got assigned to each token automatically, in the time it used to take me a week of manual checking.

Figma MCP handled the component side - saving components back automatically, while I still decided how the library itself was organized and presented, same as if I'd built it by hand, just considerably faster.

At the end I built an interactive artifact documenting every component - a working reference instead of a static PDF - and pushed the whole thing, documentation included, to GitHub. Starting from tokens instead of individual screens means it's also something I could hand to another designer, or a whole dev team, without walking them through every decision by hand - the system carries that context on its own.

**Decision #1 - a concrete trade-off** (that Polish heading in the doc, "Decyzja #1," is just my own working label - translate it, don't transliterate it)
This trade-off shows it well: buttons. The existing design already had several variants - just not on purpose. Buttons were the messier of the two: we had two different shapes, icon variants, and different sizes. The question was: keep them as separate variants with small tweaks to unify them, or build one global button with defined variants: `.btn-primary` had a pill shape with a border-radius of 100px, while `.form-submit` was more like a rectangle with a radius of only 4px - different paddings, different hover designs. The rule we landed on: buttons are always a pill, with a defined border radius and a defined `.hover`, while `.form-submit` is the only intentional exception.

**But first: let's make the audit**
After the audit of the page, I have made a quick test: on a separate branch I asked Claude Code to create a new page called "Work with Me" - a test screen with title, contact form with checkboxes, select dropdowns and optional fields (so different from the main page) and a case study card. Why? The agent could simply copy the existing contact form and case study card, and maybe make it a little better than before. A new form, with different fields, pushes the agent to apply the current styles instead of just copying them.

I got a few interesting results. [This is where the doc has an inline diagram - 3 results, each with a status dot: contrast checked and passing in most places, sizes still written as fixed pixels rather than tokens in a couple of spots, and a couple of accessibility wins nobody asked for. It's not a file you can pull in - see section 3 below for what to do with it.]

For example: an invented error red measured 5.4-6.5:1 against white (passing WCAG), while the site's own error token, `#e05252`, comes in at only 3.13:1 (failing it). It uses variables for colors, but writes sizes and spacing as fixed pixel values.

On the positive side, the agent did things right that no one asked for: `visually-hidden`, `aria-current`, correctly assigned labels, and it flagged mistakes on its own. Accessibility is a conscious design step, since the agent cannot know things that were never written down anywhere.

**The result**
Time-to-prototype tells part of it: this kind of design system used to take weeks to put together, and this one came together in a few days, wired directly into Claude Code and Claude Design - built not as a one-off for myself, but as something a whole team could drop into and start prototyping from on day one. That's the part that scales past a single designer: less time rebuilding the same foundations, more time on actual product decisions. The audit itself turned up a concrete accessibility gap too: the site's real error token sits at a 3.13:1 contrast ratio, below the WCAG minimum - something the process made visible and fixable, instead of invisible.

Two years of freelancing for small startups taught me something about timing: a design system is most useful once a product is actually being built, not before. Components still get built step by step, as the product's design comes together - that work never goes away. What an AI agent changes is the cost: the system's foundation gets built faster and cheaper. And a good handoff keeps whatever developers build in line with the main design, instead of drifting away from it.

None of this replaces the designer. There's always been a need for a bit of design sense in smaller engineering tasks, or for a color scheme to get implemented as a shortcut that helped developers, designers and stakeholders alike. That hasn't changed - it's just easier now, closer to simply growing a component library, which frees everyone up for the decisions that actually matter.

The system settled into 6 fully built components - Button, Input, Card (with Image nested inside it), Tag, Navigation and Highlight - each with every state done, contrast checked, and documented in both Figma and code. Ninety-four decisions got logged along the way, and about 92% of them held: only seven needed a later revision or correction. One thing from the graveyard is worth keeping here - the first version of the component layer was built in React, until it became clear my case studies are static HTML and couldn't use React components without a build step. A good reminder to check where a system will actually be used before picking the technology for it.

Already after the first token rollout, the site visibly picked up a rhythm and calm it didn't have before - before any component even changed, just from consistent color and spacing. Everything, documentation included, is live on GitHub now, so every new page I build from here inherits the same system by default.

**What I would do different and next steps**
If I did this again, `CLAUDE.md` would exist before the first component, not after an audit caught its absence - the file meant to keep every agent consistent only showed up because the inconsistency it should have prevented had already happened.

The "Work with Me" test became a standing practice almost by accident. Next time I'd write the checklist before building, not after, and score design intent separately from pass/fail - so a component that technically passes but still looks wrong doesn't slip through.

Accessibility rules - visually-hidden text, aria-current, focus order - came out one failure at a time, from whatever the test agent happened to get wrong on a given component. I'd rather they'd been written into the system before the first component existed.

What's next didn't need inventing for this case study either - it's already sitting in the project's own parking lot, the list of things logged as "later" while building. [Second inline diagram here - 4 items: Dark mode, Motion rules, Checkbox component, Real docs page. Same note as above - see section 3.]

None of these are hypothetical roadmap filler - each one is a real, dated entry in the decision log, waiting for its own brief.

## 2. The two diagrams in the doc aren't files

The case study (a Claude Docs artifact) has two small inline diagrams built as widgets there - a 3-card "Work with Me test results" grid and a 4-card "next steps" grid. Those only exist inside that doc, there's no SVG or image file to pull into the portfolio. Don't try to recreate them pixel-for-pixel. Two reasonable options, your call: (a) build a small `fds-card` grid of your own for one or both (3 cards / 4 cards, short label + one line each, using whatever's already in `fds/card.css`), or (b) just let the surrounding paragraphs carry that content as prose and skip a visual there. Either is fine - this is exactly the kind of layout call this brief is testing.

## 3. The 5 images - already on your branch, in `images/`

Use the real `.img-block`/`.img-caption` pattern from the other case studies (`<div class="img-block fade-up"><img src="../images/<file>" alt="..."><p class="img-caption">Caption</p></div>`). Rough placement and suggested captions below - reword the captions if you find a better way to say it, keep the hyphen-not-em-dash style the other captions use:

1. `images/fajny-ds-handoff-report.png` - near "Setup and roles," where the BRIEF.md/REPORT.md handoff is described.
   Caption: *A real handoff report - measurements, and a hero-blob contrast finding the agent flagged on its own.*
2. `images/fajny-ds-tokens-palette.png` - near the tokens paragraphs ("We started the system from tokens, not components").
   Caption: *The palette in Tokens Studio, every set checked before it reached Figma or code.*
3. `images/fajny-ds-contrast-check.png` - near the audit or the "Work with Me" results, whichever reads better once it's laid out.
   Caption: *The contrast-check script, re-run after a fix - 44 token pairs, all passing WCAG AA.*
4. `images/fajny-ds-measurement-table.png` - near the audit paragraph about hardcoded sizes vs. variables.
   Caption: *What actually used a variable, and what was still a hardcoded number, flagged side by side.*
5. `images/fajny-ds-live-preview.png` - good as a closing image, near the end of "The result."
   Caption: *The live site next to the terminal that built it.*

## 4. Page conventions - match the other three case studies exactly

Build `usecases/fajny-design-system-case-study.html`. Copy the real boilerplate from `usecases/curaay-case-study.html` and `usecases/scouting-notes-case-study.html`: password-gate redirect script at the top of `<head>` (see point below on whether this one needs it), Syne + Inter Google Fonts, stylesheet order `../tokens.css` → per-component `../fds/*.css` → `../styles.css` → a page-specific `<style>` block using only `var(--fds-*)` tokens, `<body class="cs">`, `#page-loader`/`#progress-bar`, `<nav class="fds-nav fds-nav--minimal" aria-label="Case study">` with the brand + `← All work` link back to `../index.html`, `.hero-text` (`.hero-tag`, `.hero-title` with an `<em>` somewhere in it, `.hero-meta` for Role/Status/Focus), `.hero-image-zone`/`.hero-image-wrap`/`.hero-image`.

**Password gate - my call, flag it if you disagree:** Curaay and Hawk are gated (real client work) and Scouting Notes isn't (her own project). This case study is also her own project, not confidential client work, so skip the gate and link to it directly, same as Scouting Notes.

Headline, hero copy, section headlines: write your own, from the text in section 1. Nothing here is final-draft copy waiting to be pasted verbatim into a hero - it's the source material.

## 5. The closing note - has to be on the page, verbatim in spirit

At the very bottom of the page, after everything else, add a short, clearly-separated note (small text, maybe a horizontal rule above it, something quieter than the rest of the page so it doesn't read as another case-study paragraph) saying:

> A note on how this page came to be: after writing the text above, this case-study page was built automatically by an agent, using the new design system - a test of what the design, components and cards would look like once my own text and photos were simply handed over.

Keep the spirit exact, reword only if the English needs smoothing - this is a deliberate, honest disclosure she asked for, not boilerplate, so don't bury it in fine print or style it like a legal disclaimer.

## 6. Link it up once the page exists

In `index.html`, on the 4th `PROJECTS` entry (decision 93):
- add `link: 'usecases/fajny-design-system-case-study.html'` (no `password.html?next=` wrapper, per the no-gate call above)
- change `label: 'Fajny Design System · Coming soon'` to `label: 'Fajny Design System · 2026'`, matching the other three entries' `· <year>` pattern now that it's not "coming soon" anymore

`ProjectCard` already knows how to render a card with a `link` (that's the whole point of B-051) - this should just work once both fields change, no component code to touch.

## When done

Report as usual. Screenshots: the full case-study page at desktop and mobile width, the closing note specifically (zoomed in enough to read it), and the now-linked project card on the home page showing the "Read case study" badge instead of "Coming soon."

---

Co-Authored-By: Claude Sonnet 5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01VcdJYZRK7jwZBFEf2dQXcM
