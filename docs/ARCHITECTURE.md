# Architecture Notes

> This document grows with each PR. Each section is added when the relevant PR is implemented.

## Rendering Model

- **Server Components (RSC):** Default for all `page.tsx` and `layout.tsx`. Run only on server. Zero JS bundle cost.
- **Client Components:** Opt-in via `'use client'` directive. Required for interactivity, hooks, browser APIs.
- **Boundary rule:** Server Components can import Client Components, but NOT vice versa.

_Added in PR-06: Streaming, Server Actions, async component patterns_

## Data Flow

_Added in PR-02: Mock API layer and fetch utilities_

## State Management Decisions

_Added in PR-08: Context API, PR-09: Redux Toolkit, PR-10: TanStack Query_

## Component Architecture

_Added in PR-03: Full component hierarchy_

## Security Boundaries

_Added in PR-18: CSP, XSS prevention, input sanitization_
