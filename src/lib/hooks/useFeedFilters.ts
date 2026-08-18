import { useCallback, useState } from 'react'
import { FeedItem } from '../api-types'

interface FilterOptions {
  category?: string | null
  tags?: string[]
  search?: string
  sortBy?: 'createdAt' | 'views' | 'likes'
}

interface UseFeedFiltersReturn {
  filters: FilterOptions
  setCategory: (category: string | null) => void
  setTags: (tags: string[]) => void
  setSearch: (search: string) => void
  setSortBy: (sort: 'createdAt' | 'views' | 'likes') => void
  applyFilters: (items: FeedItem[]) => FeedItem[]
  clearFilters: () => void
}

export function useFeedFilters(): UseFeedFiltersReturn {
  const [filters, setFilters] = useState<FilterOptions>({
    category: null,
    tags: [],
    search: '',
    sortBy: 'createdAt',
  })

  const setCategory = useCallback((category: string | null) => {
    setFilters(prev => ({ ...prev, category }))
  }, [])

  const setTags = useCallback((tags: string[]) => {
    setFilters(prev => ({ ...prev, tags }))
  }, [])

  const setSearch = useCallback((search: string) => {
    setFilters(prev => ({ ...prev, search }))
  }, [])

  const setSortBy = useCallback((sort: 'createdAt' | 'views' | 'likes') => {
    setFilters(prev => ({ ...prev, sortBy: sort }))
  }, [])

  // useMemo: only recalculate if items or filters change
  // Filtering and sorting an array is expensive
  const applyFilters = useCallback(
    (items: FeedItem[]): FeedItem[] => {
      let filtered = items

      // 1. Filter by category
      if (filters.category) {
        filtered = filtered.filter(item => item.category === filters.category)
      }

      // 2. Filter by tags (item must have ALL selected tags)
      if (filters.tags && filters.tags.length > 0) {
        filtered = filtered.filter(item => filters.tags!.every(tag => item.tags.includes(tag)))
      }

      // 3. Filter by search (case-insensitive match in title or description)
      if (filters.search) {
        const searchLower = filters.search.toLowerCase()
        filtered = filtered.filter(
          item =>
            item.title.toLowerCase().includes(searchLower) ||
            item.description.toLowerCase().includes(searchLower)
        )
      }

      // 4. Sort the results
      const sorted = [...filtered]
      sorted.sort((a, b) => {
        switch (filters.sortBy) {
          case 'views':
            return b.views - a.views
          case 'likes':
            return b.likes - a.likes
          case 'createdAt':
          default:
            return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        }
      })

      return sorted
    },
    [filters]
  )

  const clearFilters = () => {
    setFilters({
      category: null,
      tags: [],
      search: '',
      sortBy: 'createdAt',
    })
  }

  return {
    filters,
    setCategory,
    setTags,
    setSearch,
    setSortBy,
    applyFilters,
    clearFilters,
  }
}
