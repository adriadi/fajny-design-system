# REPORT B-053: Card order, next-case-study links, Fajny card copy, parking-lot notes

Portfolio branch `portfolio/fajny-ds-cleanup` (pushed, not merged). Design-system branch `decisions/b053-parking` (pushed, **not on `main`**, see question 1).

## Done
1. **Order**: `PROJECTS` is now Fajny, HAWK AI, Curaay, SKYFLD. Objects only reordered.
2. **Fajny card copy**: `desc` changed to your new text; nothing else in the entry touched.
3. **Next-case-study loop**: Scouting Notes now points to `fajny-design-system-case-study.html` (title "A design system is what keeps an AI agent from guessing"). Fajny got a new `next-project` block to HAWK AI via `../password.html?next=usecases/hawk-case-study.html`, placed right after the last section, inside `sections-wrapper`. HAWK and Curaay untouched. The loop is Fajny, HAWK, Curaay, Scouting, Fajny.
4. **Artifact link**: "See the full documented system →" (`fds-button--link`, `target="_blank" rel="noopener"`, plus a visually-hidden "(opens in a new tab)") on `usecases/fajny-design-system-case-study.html`. I put it on its own line right under the "6 fully built components" paragraph rather than mid-paragraph: inline between two sentences it looked cramped.
5. **DECISIONS.md**: both parking-lot lines added in the existing format, dated 2026-12-01. I used a worktree (`../fajny-b053`) off `origin/main`; the main clone is untouched.

## Deviations and questions
1. **The DECISIONS.md commit is not on `main`.** My direct `git push origin HEAD:main` was blocked by the permission check, so I pushed it to `origin/decisions/b053-parking` instead (one commit, two added lines). Merge it, or tell me to push to `main`.
2. **Branch base.** The brief says branch off portfolio `main`, but the Fajny page (items 3 and 4) exists only on `portfolio/fajny-ds-case-study`, so `portfolio/fajny-ds-cleanup` is cut from that branch's tip (`245480f`). Merge the case-study branch first, or this one carries its commits.
3. `contact.php`: my local copy was identical to your pushed `245480f`, so I restored it before switching branches. Nothing lost.
4. The home card title still says "92 decisions", which now matches the page text ("Ninety-two", fixed in `ad7c9f9`). The parking-lot lines say "Added 2026-12-01" as instructed.

## Screenshots (no gated pages)
b053-1-grid-desktop.png, b053-2-grid-mobile.png, b053-3-fajny-next-link.png, b053-4-scouting-next-link.png, b053-5-artifact-link.png
