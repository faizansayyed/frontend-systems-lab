'use client'

interface FeedSearchBoxProps {
  query: string
  onQueryChange: (query: string) => void
  onClear: () => void
}

/**
 * FeedSearchBox — Search input with debouncing
 *
 * The parent (FeedContainer) uses the useSearch hook which provides:
 * - query: current input value (updates on every keystroke)
 * - debouncedQuery: stable value (updates after 300ms of inactivity)
 *
 * This component is presentational — it just renders the input.
 */
export function FeedSearchBox({ query, onQueryChange, onClear }: FeedSearchBoxProps) {
  return (
    <div style={{ position: 'relative', width: '100%', maxWidth: '400px' }}>
      <input
        type="text"
        placeholder="Search articles..."
        value={query}
        onChange={e => onQueryChange(e.target.value)}
        style={{
          width: '100%',
          padding: 'var(--space-2) var(--space-3)',
          border: '1px solid var(--color-border)',
          borderRadius: 'var(--radius-md)',
          fontSize: 'var(--font-size-sm)',
          backgroundColor: 'var(--color-surface)',
          color: 'var(--color-text-primary)',
        }}
      />

      {/* Show clear button if there's text */}
      {query && (
        <button
          onClick={onClear}
          style={{
            position: 'absolute',
            right: 'var(--space-3)',
            top: '50%',
            transform: 'translateY(-50%)',
            backgroundColor: 'transparent',
            border: 'none',
            cursor: 'pointer',
            fontSize: 'var(--font-size-sm)',
            color: 'var(--color-text-secondary)',
          }}
        >
          ✕
        </button>
      )}
    </div>
  )
}
