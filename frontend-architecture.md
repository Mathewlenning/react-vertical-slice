# React Frontend Architecture

This document defines the binding frontend architecture for React applications using this
repository. Apply it to new frontend work. If it conflicts with a host-app requirement or lacks
needed guidance, pause and ask rather than silently inventing a convention.

Existing applications may adopt the standard incrementally and retain established tooling until a
deliberate migration. New applications should use the defaults below.

## Architecture Principles

- Organize code around resource-based vertical slices, not only technical layers.
- A slice owns the UI, routes, state, data access, and tests for one resource.
- Keep slices independent. Compose them in the application layer; do not import one slice from
  another.
- Put genuinely cross-slice code in `shared/`. Shared code must not depend on feature slices.
- Keep framework and API-protocol choices host-specific. Tailwind CSS is the styling default.

## Folder and File Structure

Use this source layout by default. If the host app has a different source root, preserve the same
organization there.

```text
src/
  app/
    router.tsx
  features/
    UserProfiles/
      routes.tsx
      components/
      hooks/
      data/
        model.ts
      tests/
      types/
  shared/
    components/
    hooks/
    lib/
    types/
```

Create subfolders only when needed; do not add empty scaffolding. `app/` owns application setup and
route composition. `features/` contains resource slices. `shared/` contains reusable code that is
not owned by one feature.

### Slice Boundaries and Routes

- Name a slice for its plural resource in PascalCase, such as `UserProfiles/`.
- Keep all frontend routes for a resource's create, read, update, and delete behavior within that
  resource's slice.
- Each slice's `routes.tsx` defines its available routes. Route UI belongs in the slice's
  `components/` folder.
- The application router registers/composes slice routes. It may import each slice's route
  definitions; slices must not import one another.
- If a slice becomes complex enough to suggest a separate `routes/` directory, reassess and refine
  the slice boundary instead of adding that directory by default.
- Promote code to `shared/` only when it is genuinely useful across slices. Do not use shared code
  as a way for one slice to access another slice's internals.

## Naming Conventions

- Name resource-slice folders with the plural resource noun in PascalCase: `UserProfiles/`.
- Use PascalCase for React component names and component files, such as `ProfileCard.tsx`.
- Use camelCase for functions, hooks, and non-component module files, such as
  `useUserProfiles.ts` or `formatDate.ts`.
- Use PascalCase for type and interface names.
- Use snake_case for data fields, variables, and props that represent data values. Preserve the
  same canonical name wherever the same value flows across layers or slices. For example, if the
  value is `site_logo`, keep it named `site_logo`; do not rename it to `logo` or `siteLogo` in
  another layer.
- If an external source uses another field name or casing, normalize it once at the data boundary.
  Use the canonical snake_case name throughout the application after that mapping.
- Name tests after the module they cover and use `.test.ts` or `.test.tsx`, for example
  `ProfileCard.test.tsx` or `model.test.ts`.

## Data-Layer Conventions

- Each slice owns an independent data layer under `data/`.
- `data/model.ts` is the slice's sole feature-facing data entry point. Components, hooks, routes,
  and other feature code must not import source-specific implementations directly.
- Keep static/build-time content, runtime API calls, clients, and other source details behind the
  model entry point. The slice-facing contract must remain stable if the implementation changes.
- Expose asynchronous list and read operations for every slice. Add create, update, or delete
  operations only when that resource needs them.
- Normalize external field names once at the model boundary and preserve canonical snake_case
  names throughout the feature.
- Do not turn failed reads into empty successful results or silently ignore failed writes. Surface
  errors so the feature can handle them explicitly.
- For asynchronous UI, distinguish loading, loaded-with-results, loaded-empty, and failure states.
  Show pending and success/failure feedback for writes where appropriate.

## State and Cross-Slice Communication

- Keep state within the slice that owns it. React Context may be used for state shared within one
  slice, not as an application-wide store between slices.
- Do not read or mutate another slice's state directly.
- Share cross-slice state through URL parameters or explicit HTTP-based contracts. Keep each slice
  responsible for its own data model and implementation.

## Testing Conventions

- Keep the strategy independent of a particular test framework. Host apps choose the tools.
- Place feature tests in that slice's `tests/` folder. Mirror the covered module's name with a
  `.test.ts` or `.test.tsx` suffix.
- Use deterministic fixtures or controlled API responses. Routine automated tests must not depend
  on live service data.
- For rendered UI, use stable `data-testid` attributes to locate the structure under test. Do not
  use ordinary page copy, titles, or image URLs as selectors.
- Assert behavior and stable structure rather than ordinary copy or asset URLs, so content and
  asset changes do not break unrelated tests.
- Do not encode changing content or data values in test IDs. Test IDs should identify stable
  structural roles, such as `profile-list` or `profile-save-button`.
- Cover meaningful behavior and critical paths. Do not impose a universal coverage percentage.

## Technical Standards and Quality Gates

- Use TypeScript by default with strict compiler settings. Avoid `any`; if an exception is
  necessary, constrain and justify it.
- Use function components and React hooks for new UI code.
- Use Tailwind CSS for new applications. Existing apps may retain an established styling system
  while adopting the architecture incrementally.
- Build accessible interfaces with semantic elements, labeled controls, keyboard operation, and
  sufficient visual contrast. The host app defines any required formal conformance level.
- Apply security checks appropriate to the host app, especially at data and rendering boundaries.
  Never place secrets in client-side code.
- Before merging frontend changes, pass the host app's formatting, lint, type-check, automated
  test, and production-build checks. Include applicable accessibility and security checks.
- Keep exact commands and tools in the host app. This standard does not prescribe a framework,
  API protocol, test library, or universal numeric threshold.

## Applying the Standard

Use these conventions for new work. When adopting them in an existing application, migrate
incrementally without silently mixing conventions within the same feature. Ask for approval before
deviating from a binding requirement; ask for clarification when guidance is missing or conflicts
with another requirement.
