'use client'

interface FeedFiltersProps {
  selectedCategory: string | null
  selectedTag: string | null
  onCategoryChange: (category: string | null) => void
  onTagChange: (tag: string | null) => void
}

const CATEGORIES = ['React', 'State Management', 'Performance', 'Accessibility', 'DevOps']

const TAGS = ['Beginner', 'Intermediate', 'Advanced', 'React 19', 'Server Components', 'Web Vitals']

export function FeedFilters({
  selectedCategory,
  selectedTag,
  onCategoryChange,
  onTagChange,
}: FeedFiltersProps) {
  return (
    <div
      style={{
        display: 'flex',
        gap: 'var(--space-4)',
        flexWrap: 'wrap',
      }}
    >
      <div>
        <label>Category</label>

        <select
          value={selectedCategory || ''}
          onChange={event => {
            const value = event.target.value

            onCategoryChange(value === '' ? null : value)
          }}
        >
          <option value="">All Categories</option>

          {CATEGORIES.map(category => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label>Skill Level</label>

        <select
          value={selectedTag || ''}
          onChange={event => {
            const value = event.target.value

            onTagChange(value === '' ? null : value)
          }}
        >
          <option value="">All Levels</option>

          {TAGS.filter(tag => ['Beginner', 'Intermediate', 'Advanced'].includes(tag)).map(tag => (
            <option key={tag} value={tag}>
              {tag}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}
