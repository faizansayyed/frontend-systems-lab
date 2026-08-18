import { describe, it, expect } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useFeedFilters } from '../useFeedFilters'

const mockItems = [
  {
    id: '1',
    title: 'React Performance Tips',
    description: 'Learn React performance optimization',
    category: 'Frontend',
    tags: ['react', 'performance'],
    image: '/images/react.jpg',
    imageAlt: 'React Logo',
    views: 1200,
    likes: 245,
    createdAt: '2026-08-18',
    author: {
      id: 'u1',
      name: 'Faizan Sayyed',
      avatar: '/avatars/faizan.jpg',
    },
    comments: 15,
    updatedAt: '2026-08-18',
  },
  {
    id: '2',
    title: 'CSS Grid',
    description: 'Learn CSS',
    category: 'Frontend',
    tags: ['Beginner'],
    image: '/image.jpg',
    imageAlt: 'CSS',
    views: 200,
    likes: 30,
    createdAt: '2026-02-01',
    author: {
      id: 'u1',
      name: 'Faiza Sayyed',
      avatar: '/avatars/faizan.jpg',
    },
    comments: 16,
    updatedAt: '2026-08-18',
  },
]

describe('useFeedFilters', () => {
  it('starts with default filters', () => {
    const { result } = renderHook(() => useFeedFilters())

    expect(result.current.filters.category).toBe(null)
    expect(result.current.filters.tags).toEqual([])
    expect(result.current.filters.sortBy).toBe('createdAt')
  })

  it('filters by category', () => {
    const { result } = renderHook(() => useFeedFilters())

    act(() => {
      result.current.setCategory('React')
    })

    const filtered = result.current.applyFilters(mockItems)

    expect(filtered).toHaveLength(1)
    expect(filtered[0].id).toBe('1')
  })

  it('filters by multiple tags (AND logic)', () => {
    const { result } = renderHook(() => useFeedFilters())

    act(() => {
      result.current.setTags(['Advanced', 'React 19'])
    })

    const filtered = result.current.applyFilters(mockItems)

    expect(filtered).toHaveLength(1)
    expect(filtered[0].id).toBe('1')
  })

  it('sorts by views descending', () => {
    const { result } = renderHook(() => useFeedFilters())

    act(() => {
      result.current.setSortBy('views')
    })

    const filtered = result.current.applyFilters(mockItems)

    expect(filtered[0].views).toBe(200)
    expect(filtered[1].views).toBe(100)
  })

  it('clears all filters', () => {
    const { result } = renderHook(() => useFeedFilters())

    act(() => {
      result.current.setCategory('React')
      result.current.setTags(['Advanced'])
      result.current.setSortBy('likes')
    })

    act(() => {
      result.current.clearFilters()
    })

    expect(result.current.filters.category).toBe(null)
    expect(result.current.filters.tags).toEqual([])
    expect(result.current.filters.sortBy).toBe('createdAt')
  })
})
