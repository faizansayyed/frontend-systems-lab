'use client'

interface FeedErrorStateProps {
  error: Error | string
  onRetry: () => void
}

export function FeedErrorState({ error, onRetry }: FeedErrorStateProps) {
  const errorMessage = error instanceof Error ? error.message : error

  return (
    <div
      style={{
        textAlign: 'center',
        padding: 'var(--space-12)',
        backgroundColor: 'var(--color-background-subtle)',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--color-border)',
      }}
    >
      <h2
        style={{
          fontSize: 'var(--font-size-lg)',
          fontWeight: 'var(--font-weight-semibold)',
          marginBottom: 'var(--space-2)',
          color: 'var(--color-error-500)',
        }}
      >
        Something went wrong
      </h2>

      <p
        style={{
          marginBottom: 'var(--space-4)',
          color: 'var(--color-text-secondary)',
        }}
      >
        {errorMessage}
      </p>

      <button
        onClick={onRetry}
        style={{
          padding: 'var(--space-2) var(--space-6)',
          backgroundColor: 'var(--color-primary)',
          color: 'var(--color-text-inverse)',
          border: 'none',
          borderRadius: 'var(--radius-md)',
          fontSize: 'var(--font-size-sm)',
          fontWeight: 'var(--font-weight-semibold)',
          cursor: 'pointer',
        }}
      >
        Try Again
      </button>
    </div>
  )
}
