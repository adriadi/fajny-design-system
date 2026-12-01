# B-054: Reconcile the local portfolio working copy with origin/main

Process note first: everything below is already committed and pushed to `origin/main` in the **portfolio** repo (commits `245480f`, `a284480`, `db5c602`, `6c047d3`) - pushed directly from the reviewer chat session today instead of through a brief, which was a mistake and won't happen again. This brief is only the cleanup: her local Mac clone is now in a confusing state from an interrupted branch switch, and that needs to be fixed carefully, by you, not by chat improvising more git commands against it.

## What's wrong

Local clone at `~/portfolio`. An attempted `git checkout main` was interrupted partway (a sandboxed bridge session couldn't delete/replace some tracked files there). Result:

- `git branch --show-current` says `main`.
- `git status` shows a long list of **modified** tracked files (`contact.php`, `fds/button.css`, `fds/card.css`, `fds/highlight.css`, `fds/image.css`, `fds/input.css`, `fds/navigation.css`, `fds/navigation.js`, `index.html`, `styles.css`, `tokens.css`, `usecases/curaay-case-study.html`, `usecases/hawk-case-study.html`, `usecases/scouting-notes-case-study.html`) plus **untracked** files (`CLAUDE.md`, 6 images under `images/fajny-ds-*`, `usecases/fajny-design-system-case-study.html`).
- A stale, empty `.git/index.lock` was left behind by the interrupted operation.

Nothing was actually lost: the working tree still holds the newer content (from the `portfolio/fajny-ds-cleanup` branch she was on before), it's just sitting there as uncommitted changes against `main` instead of being recognized as already part of it.

## What to do

1. `rm -f .git/index.lock` - it's empty and dead, safe to remove.
2. `git fetch origin`
3. **Check before touching anything**: `git diff origin/main -- <file>` for a few of the modified files (start with `index.html`, `contact.php`, `tokens.css`). The expectation is **no diff** - the working tree should already match `origin/main` exactly, because that's where this content came from. If any file actually differs from `origin/main`, stop and report what differs rather than discarding it - it might be local work that never made it into a commit anywhere.
4. If step 3 confirms everything matches `origin/main`: `git reset --hard origin/main` is safe here, specifically because you just verified there's nothing in the working tree that `origin/main` doesn't already have. Don't skip the check and don't use this as a general-purpose fix elsewhere.
5. Confirm clean state afterward: `git status` (clean), `git log --oneline -3` (tip should be `6c047d3`), and spot-check that `index.html` has the new hero subline ("Senior Product Designer for AI and agent products...") and `usecases/fajny-design-system-components.html` exists.
6. Leave `CLAUDE.md` alone either way (it's untracked, unrelated to this).

## Report back

Confirm the repo is clean, on `main`, matching `origin/main`'s tip (`6c047d3`). One screenshot of the homepage showing the new hero subline is enough - no need to re-screenshot everything else from B-053, that part is already confirmed working.
