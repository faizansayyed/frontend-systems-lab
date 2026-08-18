'use client'

import { useCallback } from 'react'
import type { FeedItem } from '@/lib/api-types'

interface FeedCardProps {
  item: FeedItem
}

export function FeedCard({ item }: FeedCardProps) {
  // Helper function
  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const secondsAgo = (now.getTime() - date.getTime()) / 1000

    if (secondsAgo < 60) return 'Just now'
    if (secondsAgo < 3600) return `${Math.floor(secondsAgo / 60)}m ago`
    if (secondsAgo < 86400) return `${Math.floor(secondsAgo / 3600)}h ago`
    if (secondsAgo < 604800) return `${Math.floor(secondsAgo / 86400)}d ago`

    return date.toLocaleDateString()
  }

  // useCallback — memoize hover handlers so they don't change on every render
  // If FeedCard is wrapped with React.memo, unchanged callbacks prevent re-renders
  const handleMouseEnter = useCallback((e: React.MouseEvent<HTMLElement>) => {
    e.currentTarget.style.boxShadow = 'var(--shadow-lg)'
  }, [])

  const handleMouseLeave = useCallback((e: React.MouseEvent<HTMLElement>) => {
    e.currentTarget.style.boxShadow = 'var(--shadow-sm)'
  }, [])

  return (
    <article
      style={{
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-lg)',
        overflow: 'hidden',
        backgroundColor: 'var(--color-surface)',
        boxShadow: 'var(--shadow-sm)',
        transition: 'box-shadow var(--duration-fast) var(--ease-default)',
        cursor: 'pointer',
      }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Image section */}
      <div
        style={{
          width: '100%',
          height: '200px',
          backgroundColor: 'var(--color-background-subtle)',
          overflow: 'hidden',
        }}
      >
        <img
          src={item.image}
          alt={item.imageAlt}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      </div>

      {/* Content section — rest stays the same as PR-03 */}
      <div style={{ padding: 'var(--space-4)' }}>
        {/* Category badge */}
        <div style={{ marginBottom: 'var(--space-2)' }}>
          <span
            style={{
              display: 'inline-block',
              fontSize: 'var(--font-size-xs)',
              fontWeight: 'var(--font-weight-semibold)',
              backgroundColor: 'var(--color-brand-100)',
              color: 'var(--color-brand-700)',
              padding: 'var(--space-1) var(--space-2)',
              borderRadius: 'var(--radius-full)',
            }}
          >
            {item.category}
          </span>
        </div>

        {/* Title */}
        <h2
          style={{
            fontSize: 'var(--font-size-lg)',
            fontWeight: 'var(--font-weight-semibold)',
            marginBottom: 'var(--space-2)',
            color: 'var(--color-text-primary)',
            lineHeight: 'var(--line-height-snug)',
          }}
        >
          {item.title}
        </h2>

        {/* Description */}
        <p
          style={{
            fontSize: 'var(--font-size-sm)',
            color: 'var(--color-text-secondary)',
            marginBottom: 'var(--space-3)',
            lineHeight: 'var(--line-height-relaxed)',
          }}
        >
          {item.description}
        </p>

        {/* Tags */}
        <div
          style={{
            marginBottom: 'var(--space-3)',
            display: 'flex',
            flexWrap: 'wrap',
            gap: 'var(--space-2)',
          }}
        >
          {item.tags.map(tag => (
            <span
              key={tag}
              style={{
                fontSize: 'var(--font-size-xs)',
                backgroundColor: 'var(--color-background-subtle)',
                color: 'var(--color-text-secondary)',
                padding: 'var(--space-1) var(--space-2)',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--color-border)',
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Footer */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: 'var(--font-size-xs)',
            color: 'var(--color-text-muted)',
          }}
        >
          <span>{formatDate(item.createdAt)}</span>
          <span>{item.views} views</span>
        </div>
      </div>
    </article>
  )
}
