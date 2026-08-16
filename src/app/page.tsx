import type { Metadata } from 'next'
import { Container } from '@/components/ui/Container'
import { Typography } from '@/components/ui/Typography'

// Page-level metadata overrides the layout's default title
// Result: "Home | Frontend Systems Lab"
export const metadata: Metadata = {
  title: 'Home',
}

// The four screens we'll build — one per module
// Each card links to a route we'll add in future PRs
const APP_SECTIONS = [
  {
    id: 'feed',
    title: 'Discovery Feed',
    description: 'Infinite-scroll card feed with filters, search, and virtual list rendering.',
    route: '/feed',
    topics: ['Server Components', 'TanStack Query', 'Virtual Scrolling', 'Suspense'],
    status: 'active' as const,
  },
  {
    id: 'detail',
    title: 'Item Detail Studio',
    description: 'Rich media page with independent Suspense boundaries and streaming panels.',
    route: '/items/1',
    topics: ['Suspense', 'Streaming', 'Error Boundaries', 'Responsive Images'],
    status: 'upcoming' as const,
  },
  {
    id: 'workspace',
    title: 'Creator Workspace',
    description: 'Form-heavy editing UI with optimistic updates, autosave, and Server Actions.',
    route: '/workspace',
    topics: ['Server Actions', 'useReducer', 'Optimistic UI', 'React Hook Form'],
    status: 'upcoming' as const,
  },
  {
    id: 'ops',
    title: 'Ops Dashboard',
    description:
      'Performance diagnostics, cache inspector, bundle analysis, and feature-flag controls.',
    route: '/dashboard',
    topics: ['Web Vitals', 'Profiler API', 'Bundle Analysis', 'Feature Flags'],
    status: 'upcoming' as const,
  },
] as const

// SectionCard is defined in the same file for now
// It moves to its own component file in PR-03 when it grows
function SectionCard({ title, description, topics, status, route }: (typeof APP_SECTIONS)[number]) {
  const isActive = status === 'active'

  const card = (
    <article
      style={{
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-lg)',
        padding: 'var(--space-6)',
        background: 'var(--color-surface)',
        boxShadow: 'var(--shadow-sm)',
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--space-3)',
        opacity: !isActive ? 0.7 : 1,
        cursor: isActive ? 'pointer' : 'default',
        transition: 'all var(--duration-fast) var(--ease-default)',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <Typography as="h2" variant="heading-sm">
          {title}
        </Typography>
        <span
          style={{
            fontSize: 'var(--font-size-xs)',
            padding: 'var(--space-1) var(--space-2)',
            borderRadius: 'var(--radius-full)',
            background:
              status === 'upcoming' ? 'var(--color-background-subtle)' : 'var(--color-brand-100)',
            color: status === 'upcoming' ? 'var(--color-text-muted)' : 'var(--color-brand-700)',
            fontWeight: 'var(--font-weight-medium)',
          }}
        >
          {status}
        </span>
      </div>

      <Typography as="p" variant="body">
        {description}
      </Typography>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)', marginTop: 'auto' }}>
        {topics.map(topic => (
          <span
            key={topic}
            style={{
              fontSize: 'var(--font-size-xs)',
              padding: 'var(--space-1) var(--space-2)',
              borderRadius: 'var(--radius-sm)',
              background: 'var(--color-background-subtle)',
              color: 'var(--color-text-secondary)',
              border: '1px solid var(--color-border)',
            }}
          >
            {topic}
          </span>
        ))}
      </div>
    </article>
  )

  // If active, wrap in a link
  if (isActive) {
    return (
      <a href={route} style={{ textDecoration: 'none', color: 'inherit' }}>
        {card}
      </a>
    )
  }

  return card
}

// Page component — Server Component (no 'use client')
export default function HomePage() {
  return (
    <Container>
      {/* Hero section */}
      <section
        style={{
          paddingTop: 'var(--space-16)',
          paddingBottom: 'var(--space-12)',
          textAlign: 'center',
        }}
      >
        <Typography as="h1" variant="display">
          Frontend Systems Lab
        </Typography>
        <Typography
          as="p"
          variant="lead"
          style={{
            marginTop: 'var(--space-4)',
            maxWidth: '600px',
            margin: 'var(--space-4) auto 0',
          }}
        >
          A hands-on curriculum covering React 19, performance optimization, state management,
          CI/CD, Docker, accessibility, and production-grade engineering.
        </Typography>
      </section>

      {/* Section grid */}
      <section aria-label="Application sections">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: 'var(--space-6)',
            paddingBottom: 'var(--space-16)',
          }}
        >
          {APP_SECTIONS.map(section => (
            <SectionCard key={section.id} {...section} />
          ))}
        </div>
      </section>
    </Container>
  )
}
