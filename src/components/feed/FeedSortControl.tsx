'use client'

interface FeedSortControlProps {
  selectedSort: 'createdAt' | 'views' | 'likes'
  onSortChange: (sort: 'createdAt' | 'views' | 'likes') => void
}

export function FeedSortControl({ selectedSort, onSortChange }: FeedSortControlProps) {
  return (
    <div>
      <label>Sort By</label>

      <select
        value={selectedSort}
        onChange={event => {
          const value = event.target.value

          onSortChange(value as 'createdAt' | 'views' | 'likes')
        }}
      >
        <option value="createdAt">Newest</option>

        <option value="views">Most Views</option>

        <option value="likes">Most Likes</option>
      </select>
    </div>
  )
}
