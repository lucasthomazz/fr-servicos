# Development Roadmap

## Phase 0 - Monorepo Foundation

- Remove starter legacy files and unused demo assets.
- Create `apps/web`, `apps/api`, `packages/shared`, `packages/types`, `packages/ui`, and `docs`.
- Define shared contracts and ownership boundaries.
- Update setup and run scripts for Conductor.

## Phase 1 - Frontend Mock

- Implement the finance dashboard in `apps/web`.
- Implement transactions and categories screens with local/mock data.
- Keep mocks compatible with the shared API contract.
- Validate responsive behavior and basic accessibility.

## Phase 2 - Backend API

- Claude implements `apps/api` according to `docs/api-contract.md`.
- Add persistence, server validation, and error handling.
- Keep endpoint responses aligned with `packages/types`.

## Phase 3 - Integration

- Replace frontend mocks with API calls.
- Add real loading, empty, error, and submission states.
- Align frontend field validation with backend validation errors.

## Phase 4 - Quality Gate

- Add automated checks appropriate to the stack.
- Run build and validation for frontend and backend.
- Review mobile and desktop UX.
- Update documentation for setup, development, and deployment.
