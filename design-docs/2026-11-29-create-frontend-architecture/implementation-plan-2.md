# Implementation Plan 2: Update the Repository README

## Description

Update the root `README.md` after the architecture standard and example application are defined,
removing obsolete forthcoming/unavailable language and documenting the optional demo.

## Progress Tracking

- Status: In progress
- Progress: 10%

## Acceptance Criteria

- Refer to the root `frontend-architecture.md` as available and link to it accurately.
- Keep the submodule and AI-assistant instructions correct and consistent with the standard.
- Describe the example as optional demonstration code, not as a production starter kit.
- Explain the example's separate Node.js/npm requirements and how to run it.
- Keep all lines within the 120-character limit.

## Testing Requirements

- Check all links, paths, setup commands, and prerequisites against the final repository contents.
- Run `git diff --check` and verify the README line-length limit.
- No application test suite applies to this documentation-only step.
