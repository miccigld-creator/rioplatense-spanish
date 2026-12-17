# Contributing and development workflow

This is a single-maintainer project with one maintained branch: `main`.

## Start a session

```bash
git status --short --branch
git pull --ff-only origin main
npm install
```

On first setup, `npm install` creates `package-lock.json`; commit it. After the lockfile exists, prefer `npm ci` for clean installs.

## Validate changes

```bash
npm test
npm run build
```

For changes to the PWA/offline behavior, also run a production preview, install the app in a browser, reload once online, then use DevTools Network > Offline and reload again. Confirm that lessons open and progress remains available.

## Commit policy

- Commit directly to `main`.
- Use clear, imperative commit subjects, for example `Add lesson on tener expressions`.
- Keep each commit focused; do not bundle unrelated refactors.
- Never force-push `main`.
- Update `docs/PROJECT_STATE.md` before ending a substantial work session.

## Curriculum changes

Follow `docs/CURRICULUM.md`. A new exercise must use grammar already introduced and vocabulary taught earlier in that lesson or a previous lesson. Add accepted variants only when they are genuinely correct in Rioplatense Spanish. Every exercise needs an explanation.
