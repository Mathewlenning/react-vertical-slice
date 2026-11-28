# Research Summary: Frontend Architecture

## Scope and Intent

- Address [issue #2](https://github.com/Mathewlenning/react-vertical-slice/issues/2) by creating a
  concise, reusable root-level `frontend-architecture.md`.
- Consolidate the project examples into one React frontend standard covering:
  - Folder and file structure.
  - Naming conventions.
  - Data-layer conventions.
  - Testing conventions.
  - Technical standards and quality gates.
- Keep the guidance reusable across React apps; do not bind it to a frontend framework or API
  protocol.
- New apps follow the standard. Existing apps adopt it incrementally and preserve established
  tooling until deliberate migration.

## Research Decisions

### Application and feature structure

- Use TypeScript by default, with strict compiler settings; avoid `any` except for justified
  exceptions. Use function components and hooks for new UI.
- Recommend a `src/` root with `app/`, `features/`, and `shared/`; adapt the same layout if a host
  app uses a different source root.
- Use resource-based slices. A slice contains all routes for CRUD behavior for one resource, and
  is named with the plural resource noun in PascalCase (for example, `UserProfiles/`).
- A slice may contain `components/`, `hooks/`, `data/`, `tests/`, and `types/` as needed.
- A slice owns its `routes.tsx` route definitions. Route UI belongs in `components/`; the `app/`
  layer composes/registers slice routes. If route complexity suggests a separate `routes/` folder,
  reassess the slice boundary instead of expanding the layout by default.
- Slices must not import one another. Cross-slice reusable code belongs in `shared/`; app-level
  composition wires slices together.
- Use React Context only within a slice. Cross-slice state is communicated through URL parameters
  or other HTTP-standard mechanisms, not shared Context.
- Tailwind CSS is the prescribed styling default. Existing apps can retain their styling approach
  during incremental adoption.

### Data layer

- Each slice has an independent data layer and a strict boundary: consumers use only
  `features/<Resource>/data/model.ts`; concrete static/build-time and runtime API implementations
  remain hidden behind it.
- Keep the feature-facing contract stable across data-source implementations and asynchronous,
  including when data is currently static.
- Every slice needs list/read operations. Include create/update/delete only when the resource
  requires them.
- Treat the originating data contract as the source of truth. If its names differ from the
  standard, normalize them once at the data boundary.
- Data-value identifiers use snake_case and retain the same canonical name wherever the same
  value is used across slices and layers; do not rename or alias it repeatedly.
- Functions and hooks use camelCase. React component symbols and component files use PascalCase.
  Non-component module files use camelCase.

### Testing and quality

- Keep the testing strategy tool-neutral and layered. Place feature tests under the slice's
  `tests/` folder; test names mirror the covered module and use `.test.ts`/`.test.tsx`.
- Tests use controlled fixtures or API responses, not live service data. Use `data-testid` selectors
  to target stable structure and behavior.
- Do not assert ordinary copy or image URLs; tests should remain stable when content or assets
  change.
- Do not set a universal code-coverage percentage. Require meaningful coverage of behavior and
  critical paths.
- Use portable quality gates: formatting, linting, type-checking, tests, and a production build,
  with accessibility and security checks where applicable. Leave exact tools/commands to the host
  app. Accessibility guidance should use practical principles without a fixed conformance level.

## Reference Findings

- The examples share vertical slices, TypeScript, descriptive naming, behavior-oriented tests, and
  pre-production lint/type-check/test/build gates.
- Their exact slice layouts, data-source assumptions, selector policies, styling tools, and
  numerical coverage/performance targets conflict or are project-specific. They are not adopted
  wholesale; user decisions above resolve the reusable defaults.
- All documents in `reference-docs/` were treated as read-only.

## Related Documents

- `README.md` — describes this repository as a React architecture submodule and marks the planned
  architecture document as forthcoming.
- `design-docs/2026-11-28-define-readme/research.md` — records the intended consumers and purpose
  of the future architecture guidance.
- `design-docs/2026-11-28-define-readme/prd.md` — defines the README's description of the planned
  architecture standard.
- `reference-docs/panyaboule/architecture.md` — vertical-slice structure, naming, data, and tests.
- `reference-docs/nishiyama/architecture.md` — slice structure, state/data, naming, and testing.
- `reference-docs/mathewlenning.com/architecture.md` — slice structure, data, naming, and quality.
- `reference-docs/kakureya/architecture-master.md` — high-level architecture and constraints.
- `reference-docs/kakureya/component-patterns.md` — component and naming patterns.
- `reference-docs/kakureya/technical-standards.md` — TypeScript, testing, accessibility, and code
  quality standards.
- `reference-docs/kakureya/styling-guide.md` — styling guidance and tool-specific patterns.
- `reference-docs/kakureya/build-and-deployment.md` — build workflow and quality gates.
- `reference-docs/kakureya/examples-and-templates.md` — example implementations and templates.
- `rpie/rpie.md` — authoritative process requirements for this RPIE cycle.