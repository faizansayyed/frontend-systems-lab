import { FeedItem } from '@/lib/api-types'
import { createContext, useContext, useReducer, useMemo } from 'react'

/**
 * FeedContext — Share feed state across components
 *
 * Instead of passing state through many prop levels:
 *
 * <FeedContainer>
 *   <FeedFilters filters={filters} onFilterChange={onFilterChange} />
 *   <FeedSortControl sort={sort} onSortChange={onSortChange} />
 *   <FeedCardList items={items} />
 * </FeedContainer>
 *
 * We use Context to make state available throughout the component tree:
 *
 * <FeedProvider>
 *   <FeedContainer>
//  *     <FeedFilters /> {/* Can access context directly */
//
// }
//  *     <FeedSortControl /> {/* Can access context directly */}
//  *     <FeedCardList /> {/* Can access context directly */}
//  *   </FeedContainer>
//  * </FeedProvider>
//  */

export interface FeedState {
  items: FeedItem[]
  loading: boolean
  error: string | null
  category: string | null
  tags: string[]
  search: string
  sortBy: 'createdAt' | 'views' | 'likes'
  total: number
}

export type FeedAction =
  | { type: 'FETCH_START' }
  | { type: 'FETCH_SUCCESS'; payload: { items: FeedItem[]; total: number } }
  | { type: 'FETCH_ERROR'; payload: string }
  | { type: 'SET_CATEGORY'; payload: string | null }
  | { type: 'SET_TAGS'; payload: string[] }
  | { type: 'SET_SEARCH'; payload: string }
  | { type: 'SET_SORT'; payload: 'createdAt' | 'views' | 'likes' }
  | { type: 'CLEAR_FILTERS' }

interface FeedContextValue {
  state: FeedState
  dispatch: React.Dispatch<FeedAction>
}

interface FeedProviderProps {
  children: React.ReactNode
}


const FeedContext = createContext<FeedContextValue | null>(null)

// Reducer function — all state update logic in one place
export function feedReducer(state: FeedState, action: FeedAction): FeedState {
  switch (action.type) {
    case 'FETCH_START':
      return { ...state, loading: true, error: null }

    case 'FETCH_SUCCESS':
      return {
        ...state,
        items: action.payload.items,
        total: action.payload.total,
        loading: false,
        error: null,
      }

    case 'FETCH_ERROR':
      return { ...state, loading: false, error: action.payload }

    case 'SET_CATEGORY':
      return { ...state, category: action.payload }

    case 'SET_TAGS':
      return { ...state, tags: action.payload }

    case 'SET_SEARCH':
      return { ...state, search: action.payload }

    case 'SET_SORT':
      return { ...state, sortBy: action.payload }

    case 'CLEAR_FILTERS':
      return {
        ...state,
        category: null,
        tags: [],
        search: '',
        sortBy: 'createdAt',
      }

    default:
      return state
  }
}

export const initialFeedState: FeedState = {
  items: [],
  loading: true,
  error: null,
  category: null,
  tags: [],
  search: '',
  sortBy: 'createdAt',
  total: 0,
}


export function FeedProvider({ children }: FeedProviderProps) {
  const [state, dispatch] = useReducer(feedReducer, initialFeedState)

  // Memoize context value so consumers only re-render when `state` changes
  const value = useMemo(() => ({ state, dispatch }), [state])

  return <FeedContext.Provider value={value}>{children}</FeedContext.Provider>
}

export function useFeedContext(): FeedContextValue {
  const context = useContext(FeedContext)
  if (!context) {
    throw new Error('useFeedContext must be used inside FeedProvider')
  }
  return context
}
