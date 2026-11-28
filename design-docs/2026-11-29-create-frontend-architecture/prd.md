# Product Requirements Document: Frontend Architecture

## Description

Create a concise root-level `frontend-architecture.md` that consolidates the project's reference
guides into a reusable React vertical-slice standard. Update the README's now-outdated
"forthcoming" language and add a runnable example app under `examples/` for reviewing the standard.

## Purpose

Give React application teams and AI coding assistants one consistent, binding standard for
organizing feature slices, naming data, implementing data access, testing, and maintaining quality.

## Usage

Host projects consume this repository as a Git submodule and follow the architecture document for
frontend work. New apps use its defaults. Existing apps adopt the standard incrementally while
preserving established conventions until a deliberate migration.

## Build Approach

- Add the standard and related consumer documentation, plus an isolated runnable demonstration app.
- Keep all app dependencies and scripts inside the example; do not add dependencies to the repository
  root or turn this repository into a starter kit/package.
- Write the architecture as a self-contained, prescriptive guide with concise defaults and
  documented adaptation points for existing apps.
- Keep recommendations React-framework agnostic. Tailwind CSS is the prescribed styling default;
  existing apps may retain their current styling during incremental adoption.
- Use Vite, React, TypeScript, Tailwind CSS, React Router, Vitest, and React Testing Library only in
  the example; these are not framework/tool requirements for host apps.
- Use the example to check that the standard is practical and identify any necessary standard
  adjustments.
- Update the directly related README guidance to describe the available standard and optional
  example app.
- Keep document lines within the repository's 120-character limit.

## Feature Requirements

1. Cover folder/file structure, naming conventions, data-layer conventions, testing conventions,
   and technical standards/quality gates.
2. Set TypeScript as the default with strict typing, and require function components/hooks for new
   React UI.
3. Recommend `src/app`, `src/features`, and `src/shared`, adaptable to a host app's source root.
4. Organize feature slices by resource. Name a slice with the plural resource noun in PascalCase;
   keep all routes for that resource's CRUD behavior inside one slice.
5. Give a slice its own `routes.tsx` definitions and keep route UI in `components/`. Put
   registration/composition in `app/`. If route complexity suggests another directory, reassess
   the slice boundary first.
6. Recommend `components/`, `hooks/`, `data/`, `tests/`, and `types/` subfolders as needed, not as
   empty mandatory scaffolding.
7. Prohibit slice-to-slice imports. Place genuine cross-slice reuse in `shared/`; compose slices
   from `app/`.
8. Limit React Context to state within a slice. Communicate cross-slice state through URL parameters
   or other HTTP-standard mechanisms.
9. Give each slice an independent data layer with `data/model.ts` as its sole feature-facing data
   entry point. Hide static/build-time and runtime API implementation details behind it.
10. Require a stable asynchronous model contract across data sources. Every slice exposes list/read
    operations; create/update/delete operations are included only when that resource needs them.
11. Normalize external field names once at the data boundary. Use canonical snake_case identifiers
    for data fields, variables, and props, and preserve each value's name across slices and layers.
    For example, `site_logo` stays `site_logo` wherever that value is used. Do not repeatedly rename
    or alias the same data. Use camelCase for functions/hooks and PascalCase for React
    components/component files; use camelCase for non-component module files.
12. Keep tests tool-neutral and independent of changing content or live services. Use controlled
    fixtures/responses and `data-testid` selectors for rendered UI. Avoid ordinary copy and image
    URL assertions. Put tests in each slice's `tests/` folder and mirror module names with
    `.test.ts`/`.test.tsx`.
13. Require meaningful behavior and critical-path coverage without setting a universal percentage.
14. Define portable quality gates: formatting, linting, type-checking, tests, and production build,
    plus accessibility/security checks where applicable. Leave exact tools and commands to the host
    app; do not impose a fixed accessibility conformance level.
15. Add a runnable, small React example under `examples/` that demonstrates the approved slice
    structure, data boundary, naming, routes, and testing conventions. Use the example to identify
    and resolve any problems in the standard.
16. Update `README.md` so setup and AI guidance describe the architecture as available, remove
    forthcoming/unavailable statements, and describe the example as optional demonstration code,
    not a production starter kit. Explain how to run the example and its separate prerequisites.

## Technical Design

- Add `frontend-architecture.md` at the repository root as the binding source of frontend standards.
- The default source layout is `src/app/`, `src/features/<PluralResource>/`, and `src/shared/`.
- Each resource slice owns its route definitions, route UI, feature logic, data model entry point,
  and tests. The app layer composes features; shared code is not a feature-to-feature channel.
- Data values use one canonical snake_case name. If an external contract uses another name, map it
  once at the `data/model.ts` boundary and preserve the canonical name internally.
- The data model hides source details behind a consistent async interface, with list/read operations
  for each slice and resource-specific write operations as needed.
- UI tests use stable identifiers and controlled data so copy and asset changes do not break them.
- Put the example in `examples/vertical-slice-app/`, with its own package manifest, scripts, and
  dependencies. Its tooling demonstrates the standard but does not constrain host apps.
- `README.md` must link/refer to the now-available root document and optional example, keep its
  existing submodule/AI-assistant instructions accurate, and distinguish Git requirements from the
  example's Node/npm requirements.

## Implementation Steps

1. Add the root `frontend-architecture.md` with the approved reusable React vertical-slice standard.
2. Update the root `README.md` to reflect that the architecture document is available and document
   the example as optional demonstration code.
3. Build and validate the runnable example app in `examples/vertical-slice-app/`; review it against
   the architecture and make any necessary standard adjustments.

## Dependencies

- The architecture document itself adds no runtime dependencies.
- The isolated example requires Node.js/npm and its own app dependencies to run.
- Host apps choose exact frameworks, API protocols, test tools, quality-gate commands, and any
  existing-app migration schedule.

## Acceptance Criteria

- `frontend-architecture.md` covers all five issue areas and expresses the approved defaults
  unambiguously.
- Its layout and slice boundaries match the resource-based, isolated-slice requirements.
- The data layer has one stable async public entry point per slice and preserves canonical
  snake_case data names after at most one external-boundary mapping.
- Tests are resilient to ordinary content, asset, and live-service changes, and use the approved
  stable-selector convention.
- Quality gates are portable and do not impose an unapproved universal coverage or accessibility
  threshold.
- README references and AI examples no longer claim that the architecture is unavailable.
- The example app is runnable and its tests/build pass using dependencies isolated to its own
  directory.
- The example follows the architecture and has been used to check the standard; any necessary
  adjustments are reflected in the final guide.
- Documentation uses accurate paths/references, renders as valid Markdown, and meets the
  120-character line limit.
- No dependencies are added to the repository root and no unrelated files or behavior are changed.