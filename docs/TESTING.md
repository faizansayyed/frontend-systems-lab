# Testing Strategy

## Scope per Test Type

| Type        | What it tests                | Tool                  |
| ----------- | ---------------------------- | --------------------- |
| Unit        | Single function / hook       | Vitest                |
| Component   | Single component render      | React Testing Library |
| Snapshot    | Visual regression detection  | Vitest snapshots      |
| Integration | Multiple components together | React Testing Library |
| E2E         | Full user journeys           | Playwright (future)   |

_Coverage thresholds and mocking patterns added in PR-15_
