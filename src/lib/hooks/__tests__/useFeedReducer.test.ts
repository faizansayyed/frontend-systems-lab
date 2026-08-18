import { describe, it, expect } from 'vitest'
import { feedReducer, initialFeedState } from '@/context/FeedContext'

describe('feedReducer', () => {
  it('handles FETCH_START', () => {
    const state = feedReducer({ ...initialFeedState, loading: false }, { type: 'FETCH_START' })

    expect(state.loading).toBe(true)
    expect(state.error).toBe(null)
  })

  it('handles FETCH_SUCCESS', () => {
    const items = [
      {
        id: '1',
        title: 'React Hooks',
        description: 'Learn hooks',
        category: 'React',
        tags: ['Advanced'],
        image: '/image.jpg',
        imageAlt: 'React',
        views: 100,
        likes: 10,
        comments: 0,
        author: { id: 'user-1', name: 'Tester', avatar: '/avatar.png' },
        createdAt: '2026-01-01',
        updatedAt: '2026-01-01',
      },
    ]

    const state = feedReducer(initialFeedState, {
      type: 'FETCH_SUCCESS',
      payload: { items, total: 1 },
    })

    expect(state.items).toEqual(items)
    expect(state.total).toBe(1)
    expect(state.loading).toBe(false)
  })

  it('handles SET_CATEGORY', () => {
    const state = feedReducer(initialFeedState, { type: 'SET_CATEGORY', payload: 'React' })

    expect(state.category).toBe('React')
  })

  it('handles SET_TAGS', () => {
    const state = feedReducer(initialFeedState, {
      type: 'SET_TAGS',
      payload: ['Advanced', 'React 19'],
    })

    expect(state.tags).toEqual(['Advanced', 'React 19'])
  })

  it('handles CLEAR_FILTERS', () => {
    const state = feedReducer(
      {
        ...initialFeedState,
        category: 'React',
        tags: ['Advanced'],
        search: 'hooks',
        sortBy: 'likes',
      },
      { type: 'CLEAR_FILTERS' }
    )

    expect(state.category).toBe(null)
    expect(state.tags).toEqual([])
    expect(state.search).toBe('')
    expect(state.sortBy).toBe('createdAt')
  })
})
