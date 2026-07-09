# Finance System

Monorepo for a simple finance system with a Next.js frontend, a backend API workspace,
shared contracts, shared types, and shared UI foundations.

## Structure

```text
apps/
  web/      Next.js frontend owned by Codex
  api/      Backend API workspace owned by Claude
packages/
  shared/   Shared constants, resource paths, and error codes
  types/    Shared contract descriptors for API models
  ui/       Shared UI tokens/classes and future reusable UI primitives
docs/       Architecture, API contract, and roadmap
```

## Development

Install dependencies:

```sh
npm install
```

Run the frontend:

```sh
npm run dev
```

Run the API placeholder:

```sh
npm run dev:api
```

Build workspaces that define a build script:

```sh
npm run build
```

## Ownership

- Codex implements `apps/web` and frontend-facing packages.
- Claude implements `apps/api` and backend persistence/business rules.
- Shared contracts live in `packages/` and `docs/`.

## Contract

The frontend/backend contract is documented in [docs/api-contract.md](docs/api-contract.md).
