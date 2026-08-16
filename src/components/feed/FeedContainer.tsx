'use client'

import { useState, useEffect } from 'react'
import { apiClient } from '@/lib/api-client'
import type { FeedItem, FeedListResponse } from '@/lib/api-types'
import { FeedFilters } from './FeedFilters'
import { FeedSortControl } from './FeedSortControl'
import { FeedCardList } from './FeedCardList'
import { FeedLoadingState } from './FeedLoadingState'
import { FeedErrorState } from './FeedErrorState'

export function FeedContainer() {
  const [items, setItems] = useState<FeedItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [category, setCategory] = useState<string | null>(null)
  const [tag, setTag] = useState<string | null>(null)
  const [sort, setSort] = useState<'createdAt' | 'views' | 'likes'>('createdAt')
  const [total, setTotal] = useState(0)

  useEffect(() => {
    setLoading(true)
    setError(null)

    const fetchFeed = async () => {
      try {
        const data = await apiClient.get<FeedListResponse>('/api/feed', {
          category: category || undefined,
          tag: tag || undefined,
          sort,
          page: 1,
          pageSize: 10,
        })

        setItems(data.items)
        setTotal(data.total)
        setError(null)
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Failed to load feed'
        setError(errorMessage)
        setItems([])
      } finally {
        setLoading(false)
      }
    }

    fetchFeed()
  }, [category, tag, sort])

  const handleCategoryChange = (newCategory: string | null) => {
    setCategory(newCategory)
  }

  const handleTagChange = (newTag: string | null) => {
    setTag(newTag)
  }

  const handleSortChange = (newSort: 'createdAt' | 'views' | 'likes') => {
    setSort(newSort)
  }

  const handleRetry = () => {
    setError(null)
    setLoading(true)
  }

  return (
    <div style={{ padding: 'var(--space-6)' }}>
      <section style={{ marginBottom: 'var(--space-8)' }}>
        <h1 style={{ fontSize: 'var(--font-size-3xl)', marginBottom: 'var(--space-4)' }}>
          Discovery Feed
        </h1>
        <p style={{ color: 'var(--color-text-secondary)', marginBottom: 'var(--space-6)' }}>
          Explore articles on React, performance, state management, and more.
        </p>
      </section>

      <section
        style={{
          display: 'flex',
          gap: 'var(--space-6)',
          marginBottom: 'var(--space-8)',
          flexWrap: 'wrap',
          alignItems: 'flex-start',
        }}
      >
        <FeedFilters
          selectedCategory={category}
          selectedTag={tag}
          onCategoryChange={handleCategoryChange}
          onTagChange={handleTagChange}
        />
        <FeedSortControl selectedSort={sort} onSortChange={handleSortChange} />
      </section>

      <section style={{ marginBottom: 'var(--space-4)', color: 'var(--color-text-secondary)' }}>
        Showing {items.length} of {total} items
      </section>

      {loading ? (
        <FeedLoadingState />
      ) : error ? (
        <FeedErrorState error={error} onRetry={handleRetry} />
      ) : items.length === 0 ? (
        <div
          style={{
            textAlign: 'center',
            padding: 'var(--space-12)',
            color: 'var(--color-text-muted)',
          }}
        >
          <p>No items found. Try adjusting your filters.</p>
        </div>
      ) : (
        <FeedCardList items={items} />
      )}
    </div>
  )
}
