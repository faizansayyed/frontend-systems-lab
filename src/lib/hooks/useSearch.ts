import { useState, useEffect, useRef, useCallback } from 'react'

interface UseSearchOptions {
  debounceMs?: number
  minChars?: number
  onSearch?: (query: string) => void
}

interface UseSearchReturn {
  query: string
  setQuery: (query: string) => void
  debouncedQuery: string
  inputRef: React.RefObject<HTMLInputElement | null>
  clearSearch: () => void
}

export function useSearch({
  debounceMs = 300,
  minChars = 1,
  onSearch,
}: UseSearchOptions = {}): UseSearchReturn {
  const [query, setQuery] = useState('')
  const [debouncedQuery, setDebouncedQuery] = useState('')
  const inputRef = useRef<HTMLInputElement | null>(null)
  const debounceTimerRef = useRef<NodeJS.Timeout | null>(null)

  // Debounce logic: wait 300ms after user stops typing
  useEffect(() => {
    // Clear previous timer
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current)
    }

    // Set new timer
    debounceTimerRef.current = setTimeout(() => {
      // Only update debouncedQuery if query meets minimum length
      if (query.length >= minChars) {
        setDebouncedQuery(query)
        onSearch?.(query)
      } else if (query.length === 0) {
        // Always allow empty query to clear search
        setDebouncedQuery('')
        onSearch?.('')
      }
    }, debounceMs)

    // Cleanup: cancel pending timer if component unmounts
    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current)
      }
    }
  }, [query, debounceMs, minChars, onSearch])

  // Convenience function to clear search and focus input
  const clearSearch = useCallback(() => {
    setQuery('')
    setDebouncedQuery('')
    inputRef.current?.focus()
  }, [])

  return {
    query,
    setQuery,
    debouncedQuery,
    inputRef,
    clearSearch,
  }
}
