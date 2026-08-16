'use client'

export function FeedLoadingState() {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
        gap: 'var(--space-6)',
      }}
    >
      {Array.from({ length: 6 }).map((_, i) => (
        <div
          key={i}
          style={{
            border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius-lg)',
            overflow: 'hidden',
            backgroundColor: 'var(--color-surface)',
          }}
        >
          <div
            style={{
              width: '100%',
              height: '200px',
              backgroundColor: 'var(--color-background-subtle)',
              animation: 'pulse 1.5s infinite',
            }}
          />

          <div style={{ padding: 'var(--space-4)' }}>
            <div
              style={{
                height: '20px',
                width: '80px',
                backgroundColor: 'var(--color-background-subtle)',
                borderRadius: 'var(--radius-full)',
                marginBottom: 'var(--space-2)',
                animation: 'pulse 1.5s infinite',
              }}
            />

            <div
              style={{
                height: '24px',
                backgroundColor: 'var(--color-background-subtle)',
                borderRadius: 'var(--radius-sm)',
                marginBottom: 'var(--space-2)',
                animation: 'pulse 1.5s infinite',
              }}
            />

            <div
              style={{
                height: '16px',
                backgroundColor: 'var(--color-background-subtle)',
                borderRadius: 'var(--radius-sm)',
                marginBottom: 'var(--space-2)',
                animation: 'pulse 1.5s infinite',
              }}
            />

            <div
              style={{
                height: '16px',
                backgroundColor: 'var(--color-background-subtle)',
                borderRadius: 'var(--radius-sm)',
                marginTop: 'var(--space-3)',
                animation: 'pulse 1.5s infinite',
              }}
            />
          </div>
        </div>
      ))}

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
      `}</style>
    </div>
  )
}
