import { Container } from '@/components/ui/Container'
import { Typography } from '@/components/ui/Typography'
import Link from 'next/link'

export default function NotFound() {
  return (
    <Container
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: 'calc(100vh - var(--header-height))',
        textAlign: 'center',
        gap: 'var(--space-4)',
      }}
    >
      <Typography as="span" variant="display" style={{ color: 'var(--color-border-strong)' }}>
        404
      </Typography>
      <Typography as="h1" variant="heading-lg">
        Page not found
      </Typography>
      <Typography as="p" variant="body">
        The page you are looking for does not exist or has been moved.
      </Typography>
      <Link
        href="/"
        style={{
          marginTop: 'var(--space-4)',
          padding: 'var(--space-3) var(--space-6)',
          background: 'var(--color-primary)',
          color: 'var(--color-text-inverse)',
          borderRadius: 'var(--radius-md)',
          fontWeight: 'var(--font-weight-medium)',
          transition: 'background var(--duration-fast) var(--ease-default)',
        }}
      >
        Return home
      </Link>
    </Container>
  )
}
