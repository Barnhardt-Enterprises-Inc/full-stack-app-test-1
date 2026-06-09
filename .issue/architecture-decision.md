# Architecture Decision: Define TypeScript Types and Kanban Column Constants

## Complexity Classification
**trivial** — Greenfield type definitions on an empty repo; single workstream, no existing modules to coordinate, no business logic, no security surface.

## Technical Approach
Create a single TypeScript module at `src/types/kanban.ts` containing:

- `Task` interface: `{ id: string; title: string; description: string; status: ColumnStatus; createdAt: Date }`
- `ColumnStatus` union type: `'backlog' | 'in-process' | 'complete'`
- `COLUMN_METADATA` constant: a typed `Record<ColumnStatus, { label: string; style: { backgroundColor: string; color: string } }>` (or equivalent structure) providing labels and styling for each column.

Use **named exports** for all public symbols so downstream components and hooks can import them cleanly.

A barrel file at `src/types/index.ts` is optional; if the implementer prefers a single entry point for types, it may be added, but `src/types/kanban.ts` is the canonical source of truth.

## Rationale
- The repository is greenfield; no existing type system or directory conventions exist.
- Co-locating Task, ColumnStatus, and column metadata in one kanban-specific module maximizes discoverability and keeps the domain model together.
- Named exports allow explicit, tree-shakeable imports in future components and hooks.
- `createdAt` is typed as `Date` (typical for TS interfaces); serialization concerns (ISO strings) can be handled at the API boundary in future workstreams.

## File Ownership Map

| Workstream | Files | Description |
|---|---|---|
| kanban-types | `src/types/kanban.ts` | Task interface, ColumnStatus union, COLUMN_METADATA constant, all named exports |

> No test files are required: TypeScript compilation (`tsc --noEmit`) is the primary verification mechanism for type-only work. If the implementer wishes to add a compilation smoke-test, it must reside in a file owned exclusively by this workstream (e.g., `src/types/kanban.types.test.ts`).

## Dependency Order
No dependencies. Single workstream; no other files or modules are touched.

## Acceptance Criteria
- [ ] `Task` interface is defined with the five specified fields and correct types.
- [ ] `ColumnStatus` is a union of the three exact literal values.
- [ ] `status` on `Task` uses the `ColumnStatus` type (not `string`).
- [ ] Column metadata constant is exported with `label` and styling properties for every `ColumnStatus` value.
- [ ] All public symbols are named exports (no default export required).
- [ ] File passes TypeScript compilation without errors under standard `tsc --noEmit`.
- [ ] Downstream-style import paths are clean (e.g., `import { Task, ColumnStatus, COLUMN_METADATA } from '@/types/kanban'` or similar).

## Designer Required
**false** — Pure type definitions and constants; no UI/UX design input needed.
