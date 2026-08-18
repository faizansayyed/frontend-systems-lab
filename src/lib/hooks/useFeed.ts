import { useCallback, useState, useMemo } from 'react'
import { FeedItem, FeedListResponse } from '../api-types'
import { useFetch } from './useFetch'
import { useSearch } from './useSearch'
import { useFeedFilters } from './useFeedFilters'

interface UseFeedReturn {
  items: FeedItem[]
  filteredItems: FeedItem[]
  loading: boolean
  error: Error | null
  total: number
  // Search
  searchQuery: string
  setSearchQuery: (query: string) => void
  clearSearch: () => void
  // Filters
  selectedCategory: string | null
  setCategory: (category: string | null) => void
  selectedTags: string[]
  setTags: (tags: string[]) => void
  sortBy: 'createdAt' | 'views' | 'likes'
  setSortBy: (sort: 'createdAt' | 'views' | 'likes') => void
  clearFilters: () => void
  // Actions
  retry: () => void
}

export function useFeed(): UseFeedReturn {
  const [retryCount, setRetryCount] = useState(0)

  // 1. Fetch items from API
  // Memoize fetch options so `useFetch` doesn't refetch on every render
  const fetchOptions = useMemo(() => ({ page: 1, pageSize: 10 }), [])

  const {
    data: feedData,
    loading,
    error,
  } = useFetch<FeedListResponse>('/api/feed', fetchOptions, false)

  // 2. Set up search with debouncing
  const {
    query: searchQuery,
    setQuery: setSearchQuery,
    clearSearch,
  } = useSearch({
    debounceMs: 300,
  })

  // 3. Set up filtering and sorting
  const {
    filters,
    setCategory,
    setTags,
    setSortBy,
    applyFilters,
    clearFilters: clearAllFilters,
  } = useFeedFilters()

  // 4. Apply filters to the raw items
  // Memoize filtered results to avoid returning new array identities
  const filteredItems = useMemo(() => {
    return feedData ? applyFilters(feedData.items) : []
  }, [feedData, applyFilters])

  // 5. Apply search to filtered items
  const searchFiltered = useMemo(() => {
    if (!filteredItems || filteredItems.length === 0) return []
    if (!searchQuery) return filteredItems

    const searchLower = searchQuery.toLowerCase()
    return filteredItems.filter(item => {
      return (
        item.title.toLowerCase().includes(searchLower) ||
        item.description.toLowerCase().includes(searchLower)
      )
    })
  }, [filteredItems, searchQuery])

  const retry = useCallback(() => {
    setRetryCount(prev => prev + 1)
  }, [])

  const clearFilters = useCallback(() => {
    clearAllFilters()
    clearSearch()
  }, [clearAllFilters, clearSearch])

  return {
    items: feedData?.items ?? [],
    filteredItems: searchFiltered,
    loading,
    error: error ?? null,
    total: feedData?.total ?? 0,
    searchQuery,
    setSearchQuery,
    clearSearch,
    selectedCategory: filters.category ?? null,
    setCategory,
    selectedTags: filters.tags ?? [],
    setTags,
    sortBy: filters.sortBy ?? 'createdAt',
    setSortBy,
    clearFilters,
    retry,
  }
}
