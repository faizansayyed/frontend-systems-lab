// ─── Request/Response Types ───────────────────────────────────

// Generic wrapper for all successful API responses
export interface ApiSuccessResponse<T> {
  success: true
  data: T
  timestamp: string
}

// API error response
export interface ApiErrorResponse {
  success: false
  error: string
  code?: string
  timestamp: string
}

// Union type — response is one or the other
export type ApiResponse<T> = ApiSuccessResponse<T> | ApiErrorResponse

// ─── Feed Item Types ─────────────────────────────────────────

export interface FeedItemAuthor {
  id: string
  name: string
  avatar: string
}

export interface FeedItem {
  id: string
  title: string
  description: string
  author: FeedItemAuthor
  image: string
  imageAlt: string
  category: string
  tags: string[]
  views: number
  likes: number
  comments: number
  createdAt: string
  updatedAt: string
}

// Paginated feed response
export interface FeedListResponse {
  items: FeedItem[]
  total: number
  page: number
  pageSize: number
  hasNextPage: boolean
}

// ─── User Types ──────────────────────────────────────────────

export interface User {
  id: string
  name: string
  email: string
  avatar: string
  bio: string
  role: string
  followers: number
  following: number
  joinedAt: string
}

// ─── Comment Types ───────────────────────────────────────────

export interface Comment {
  id: string
  itemId: string
  authorId: string
  author: FeedItemAuthor
  text: string
  likes: number
  createdAt: string
  updatedAt: string
}

export interface CommentListResponse {
  comments: Comment[]
  total: number
  itemId: string
}

// ─── Metrics Types ───────────────────────────────────────────

export interface WebVitals {
  lcp: number // Largest Contentful Paint in seconds
  fid: number // First Input Delay in ms
  cls: number // Cumulative Layout Shift (unitless)
  ttfb: number // Time To First Byte in ms
  fcp: number // First Contentful Paint in seconds
}

export interface TopItem {
  name?: string
  tag?: string
  count: number
}

export interface Metrics {
  totalItems: number
  totalUsers: number
  totalComments: number
  activeUsers: number
  avgEngagement: number
  performanceScore: number
  webVitals: WebVitals
  topCategories: TopItem[]
  topTags: TopItem[]
  lastUpdated: string
}

// ─── Create/Update Request Bodies ────────────────────────────

export interface CreateItemRequest {
  title: string
  description: string
  category: string
  tags: string[]
  image: string
  imageAlt: string
}

export interface UpdateItemRequest {
  title?: string
  description?: string
  category?: string
  tags?: string[]
}

export interface CreateCommentRequest {
  itemId: string
  text: string
}

export interface SearchRequest {
  query: string
  page?: number
  pageSize?: number
}

export interface FilterOptions {
  category?: string | null
  tags?: string[]
  search?: string
  sortBy?: 'createdAt' | 'views' | 'likes'
}

export type ReducerAction =
  | { type: 'FETCH_START' }
  | { type: 'FETCH_SUCCESS'; payload: { items: FeedItem[]; total: number } }
  | { type: 'FETCH_ERROR'; payload: string }
  | { type: 'SET_CATEGORY'; payload: string | null }
  | { type: 'SET_TAGS'; payload: string[] }
  | { type: 'SET_SEARCH'; payload: string }
  | { type: 'SET_SORT'; payload: 'createdAt' | 'views' | 'likes' }
  | { type: 'CLEAR_FILTERS' }
