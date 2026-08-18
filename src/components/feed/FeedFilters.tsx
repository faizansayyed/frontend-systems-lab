'use client'

interface FeedFiltersProps {
  selectedCategory: string | null
  onCategoryChange: (category: string | null) => void
  selectedTags: string[]
  onTagsChange: (tags: string[]) => void
}

const CATEGORIES = ['React', 'State Management', 'Performance', 'Accessibility', 'DevOps']

const AVAILABLE_TAGS = [
  'Beginner',
  'Intermediate',
  'Advanced',
  'React 19',
  'Server Components',
  'Web Vitals',
]

/**
 * FeedFilters — UPDATED for PR-04
 *
 * New feature: Multiple tag selection (not just one)
 * Shows how to handle arrays in event handlers
 */
export function FeedFilters({
  selectedCategory,
  onCategoryChange,
  selectedTags,
  onTagsChange,
}: FeedFiltersProps) {
  const handleTagToggle = (tag: string) => {
    if (selectedTags.includes(tag)) {
      // Remove tag if already selected
      onTagsChange(selectedTags.filter(t => t !== tag))
    } else {
      // Add tag if not selected
      onTagsChange([...selectedTags, tag])
    }
  }

  return (
    <div style={{ display: 'flex', gap: 'var(--space-6)', flexWrap: 'wrap' }}>
      {/* Category filter */}
      <div>
        <label
          style={{
            display: 'block',
            fontSize: 'var(--font-size-sm)',
            fontWeight: 'var(--font-weight-semibold)',
            marginBottom: 'var(--space-2)',
          }}
        >
          Category
        </label>
        <select
          value={selectedCategory || ''}
          onChange={e => {
            const value = e.target.value
            onCategoryChange(value === '' ? null : value)
          }}
          style={{
            padding: 'var(--space-2) var(--space-3)',
            border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius-md)',
            cursor: 'pointer',
          }}
        >
          <option value="">All Categories</option>
          {CATEGORIES.map(cat => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {/* Tags filter — multiple selection with checkboxes */}
      <div>
        <label
          style={{
            display: 'block',
            fontSize: 'var(--font-size-sm)',
            fontWeight: 'var(--font-weight-semibold)',
            marginBottom: 'var(--space-2)',
          }}
        >
          Skill Level
        </label>
        <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
          {AVAILABLE_TAGS.filter(tag => ['Beginner', 'Intermediate', 'Advanced'].includes(tag)).map(
            tag => (
              <label
                key={tag}
                style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-1)' }}
              >
                <input
                  type="checkbox"
                  checked={selectedTags.includes(tag)}
                  onChange={() => handleTagToggle(tag)}
                  style={{ cursor: 'pointer' }}
                />
                <span style={{ fontSize: 'var(--font-size-sm)' }}>{tag}</span>
              </label>
            )
          )}
        </div>
      </div>
    </div>
  )
}
