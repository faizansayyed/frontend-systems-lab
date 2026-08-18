'use client'

import { ReactNode, useEffect } from 'react'
import {
  FeedProvider as ContextProvider,
  useFeedContext,
} from '@/context/FeedContext'
import { FeedListResponse } from '@/lib/api-types'
import { apiClient } from '@/lib/api-client'

/**
 * FeedProvider — Wrapper component that:
 * 1. Provides FeedContext to all children
 * 2. Fetches initial data when mounted
 * 3. Refetches data when filters change
 *
 * Usage in your app:
 * <FeedProvider>
 *   <App />
 * </FeedProvider>
 *
 * Inside any child component:
 * const { state, dispatch } = useFeedContext()
 */

interface FeedProviderProps {
  children: ReactNode
}

export function FeedProvider({ children }: FeedProviderProps) {
  return (
    <ContextProvider>
      <FeedDataFetcher>{children}</FeedDataFetcher>
    </ContextProvider>
  )
}

function FeedDataFetcher({ children }: { children: ReactNode }) {
  const { state, dispatch } = useFeedContext();

  // Fetch data when filters change
  useEffect(() => {
    const fetchFeed = async () => {
      dispatch({ type: 'FETCH_START' })

      try {
        const data = await apiClient.get<FeedListResponse>('/api/feed', {
          category: state.category || undefined,
          tag: state.tags.length > 0 ? state.tags[0] : undefined,
          sort: state.sortBy,
          page: 1,
          pageSize: 20,
        })

        dispatch({
          type: 'FETCH_SUCCESS',
          payload: { items: data.items, total: data.total },
        })
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Failed to load feed'
        dispatch({ type: 'FETCH_ERROR', payload: errorMessage })
      }
    }

    fetchFeed()
  }, [state.category, state.tags, state.sortBy, dispatch])

  return children
}
