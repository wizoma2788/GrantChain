# Contributing to GrantChain

Thank you for contributing to GrantChain. Please read this guide fully before opening a PR.

## Getting Assigned

Comment on an issue to request assignment before starting work. Unassigned PRs will not be reviewed.

## Branch Naming
feat/<issue-number>-short-description
fix/<issue-number>-short-description
test/<issue-number>-short-description

## Commit Format
feat(scope): description (#issue-number)
fix(scope): description (#issue-number)
test(scope): description (#issue-number)

## PR Requirements

- PR title must reference the issue: `feat: add GrantCard component (#6)`
- PR body must include `Closes #<issue-number>`
- All CI checks must pass (lint, build, tests)
- No `console.log` statements in production code
- TypeScript — zero `any` types unless explicitly justified

## Architecture Pattern

All features must follow the **Component → Hook → Service** pattern:
Component (UI only, no fetch calls)
└── Hook (useQuery/useMutation, data transformation)
└── Service (raw API calls, returns typed responses)

## Code Standards

- Frontend: ESLint + TypeScript strict mode
- Backend: ESLint + TypeScript strict mode
- Contracts: `cargo fmt` + `cargo clippy` clean

## Testing

- Frontend: Vitest + React Testing Library
- Backend: Jest + Supertest
- Contracts: Soroban test framework

Every PR must include tests for new functionality.