# Implementation Plan 3: Build and Review the Example Application

## Description

Create a small runnable React app in `examples/vertical-slice-app/` to demonstrate the architecture
and reveal unclear or impractical requirements. Use the approved example-only stack: Vite, React,
TypeScript, Tailwind CSS, React Router, Vitest, and React Testing Library.

## Progress Tracking

- Status: Complete
- Progress: 100%

## Acceptance Criteria

- Keep the example's package manifest, scripts, lockfile, and dependencies inside its directory.
- Demonstrate a resource slice with `routes.tsx`, `components/`, `data/model.ts`, and `tests/`.
- Demonstrate the stable asynchronous data boundary, canonical snake_case data names, and
  content-independent UI selectors.
- Use controlled data and avoid ordinary copy/image-URL assertions.
- Verify the example's tests, production build, and manual run instructions.
- Compare the example with the architecture; make necessary standard adjustments and record them
  in Plan 1's document before completing this plan.

## Testing Requirements

- Follow red-green: create focused tests before the code they verify.
- Run the example's test script and production build; verify `npm run dev` starts the app.
- Check that root-level dependencies and unrelated files remain unchanged.
- Commit one file at a time before editing the next file.

## Completion

- Added the isolated runnable Tasks example with slice routes, an async model boundary, and
  content-independent UI tests.
- `npm ci` succeeded; all 6 tests passed and the production build passed.
- Manually verified task creation, detail navigation, status update, and deletion in the browser.
- Confirmed `app/router.tsx` explicitly composes `taskRoutes`; no standard adjustment was needed.
