'use client'

import { useState, useEffect, useMemo } from 'react'
import { apiClient } from '@/lib/api-client'
import type { FeedItem, FeedListResponse } from '@/lib/api-types'
import { FeedFilters } from './FeedFilters'
import { FeedSortControl } from './FeedSortControl'
import { FeedCardList } from './FeedCardList'
import { FeedLoadingState } from './FeedLoadingState'
import { FeedErrorState } from './FeedErrorState'
import { useFeed } from '@/lib/hooks/useFeed'
import { FeedSearchBox } from './FeedSearchBox'

export function FeedContainer() {
  // Call the custom hook — get everything we need
  const {
    items,
    filteredItems,
    loading,
    error,
    total,
    searchQuery,
    setSearchQuery,
    clearSearch,
    selectedCategory,
    setCategory,
    selectedTags,
    setTags,
    sortBy,
    setSortBy,
    clearFilters,
    retry,
  } = useFeed()

  // useMemo: only update itemsForDisplay if filteredItems changes
  // (prevents unnecessary re-renders of FeedCardList)
  const itemsForDisplay = useMemo(() => filteredItems, [filteredItems])

  return (
    <div style={{ padding: 'var(--space-6)' }}>
      {/* Title section */}
      <section style={{ marginBottom: 'var(--space-8)' }}>
        <h1 style={{ fontSize: 'var(--font-size-3xl)', marginBottom: 'var(--space-4)' }}>
          Discovery Feed
        </h1>
        <p style={{ color: 'var(--color-text-secondary)', marginBottom: 'var(--space-6)' }}>
          Explore articles on React, performance, state management, and more.
        </p>
      </section>

      {/* Controls section — filters, sort, and search */}
      <section
        style={{
          display: 'flex',
          gap: 'var(--space-6)',
          marginBottom: 'var(--space-8)',
          flexWrap: 'wrap',
          alignItems: 'flex-start',
        }}
      >
        <FeedSearchBox query={searchQuery} onQueryChange={setSearchQuery} onClear={clearSearch} />
        <FeedFilters
          selectedCategory={selectedCategory}
          onCategoryChange={setCategory}
          onTagsChange={setTags}
          selectedTags={selectedTags}
        />
        <FeedSortControl selectedSort={sortBy} onSortChange={setSortBy} />
      </section>

      {/* Clear filters button (only show if filters are active) */}
      {(selectedCategory || selectedTags.length > 0 || searchQuery) && (
        <section style={{ marginBottom: 'var(--space-4)' }}>
          <button
            onClick={clearFilters}
            style={{
              padding: 'var(--space-2) var(--space-4)',
              backgroundColor: 'var(--color-background-subtle)',
              border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-md)',
              cursor: 'pointer',
              fontSize: 'var(--font-size-sm)',
            }}
          >
            Clear all filters
          </button>
        </section>
      )}

      {/* Results count */}
      <section style={{ marginBottom: 'var(--space-4)', color: 'var(--color-text-secondary)' }}>
        Showing {itemsForDisplay.length} of {total} items
      </section>

      {/* Main content — show loading, error, or feed based on state */}
      {loading ? (
        <FeedLoadingState />
      ) : error ? (
        <FeedErrorState error={error} onRetry={retry} />
      ) : itemsForDisplay.length === 0 ? (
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
        <FeedCardList items={itemsForDisplay} />
      )}
    </div>
  )
}
