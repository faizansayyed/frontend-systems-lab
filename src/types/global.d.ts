declare module '*.css'

// ─── Shared Domain Types ──────────────────────────────────────
// These represent our core data shapes.
// They'll be used across Server Components, Client Components, and API handlers.

// Status values used on feed cards, section badges, etc.
export type Status = 'active' | 'upcoming' | 'draft' | 'archived'

// Pagination shape returned by all list endpoints
export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  pageSize: number
  hasNextPage: boolean
}

// Generic API response wrapper — all our mock endpoints return this shape
export interface ApiResponse<T> {
  success: boolean
  data: T
  error?: string
  timestamp: string
}

// Every entity with a DB-style id and timestamps
export interface BaseEntity {
  id: string
  createdAt: string // ISO 8601 date string
  updatedAt: string
}
