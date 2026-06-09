## 2026-06-09 — Kanban Type Definitions Location
**Decision**: Place Task interface, ColumnStatus union, and column metadata constants in a single module at `src/types/kanban.ts` with named exports.
**Reason**: The repo is greenfield with no existing type system. A single kanban-specific module maximizes discoverability and keeps the domain model cohesive without premature directory fragmentation.
**Impact**: Downstream components and hooks should import from `src/types/kanban.ts` (or a future barrel file). Future type additions for other domains should follow the `src/types/{domain}.ts` pattern.
