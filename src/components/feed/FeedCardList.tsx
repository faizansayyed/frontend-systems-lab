'use client'

import { FeedCard } from './FeedCard'
import type { FeedItem } from '@/lib/api-types'

interface FeedCardListProps {
  items: FeedItem[]
}

export function FeedCardList({ items }: FeedCardListProps) {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
        gap: 'var(--space-6)',
      }}
    >
      {items.map(item => (
        <FeedCard key={item.id} item={item} />
      ))}
    </div>
  )
}
