import type { Metadata } from 'next'
import './globals.css'

// Metadata is exported from Server Components — it's used for <title> and <meta> tags
// Search engines and link previews (Open Graph) read these
export const metadata: Metadata = {
  title: {
    // %s is replaced by the page-specific title
    template: '%s | Frontend Systems Lab',
    default: 'Frontend Systems Lab',
  },
  description:
    'A learning project covering React 19, performance, architecture, and modern frontend engineering.',
  // Open Graph metadata — used by Slack, Twitter, LinkedIn when you share the link
  openGraph: {
    type: 'website',
    title: 'Frontend Systems Lab',
    description: 'Master modern React 19+ engineering in a real project.',
  },
}

// RootLayout is a Server Component
// It does NOT receive user interaction, does NOT use useState or useEffect
// It simply structures the HTML document
export default function RootLayout({
  children,
}: {
  children: React.ReactNode // Every page's JSX is passed here as children
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      {/*
        suppressHydrationWarning on <html>:
        Some browser extensions (like dark mode toggles) add attributes to <html>.
        This prevents React from logging a hydration mismatch warning for those.
      */}
      <body>
        {/* Skip navigation link — keyboard accessibility pattern */}
        {/* Screen reader users and keyboard users can jump straight to content */}
        <a href="#main-content" className="sr-only">
          Skip to main content
        </a>

        {/*
          Header will be built in PR-03 as a proper component.
          For now it's a placeholder so we can see the layout shell.
        */}
        <header
          style={{
            height: 'var(--header-height)',
            borderBottom: '1px solid var(--color-border)',
            display: 'flex',
            alignItems: 'center',
            padding: '0 var(--space-6)',
            justifyContent: 'space-between',
          }}
        >
          <a
            href="/"
            style={{
              fontWeight: 'var(--font-weight-bold)',
              textDecoration: 'none',
              color: 'var(--color-text-primary)',
            }}
          >
            Frontend Systems Lab
          </a>
          <nav style={{ display: 'flex', gap: 'var(--space-6)' }}>
            <a href="/" style={{ color: 'var(--color-primary)', textDecoration: 'none' }}>
              Home
            </a>
            <a href="/feed" style={{ color: 'var(--color-primary)', textDecoration: 'none' }}>
              Feed
            </a>
          </nav>
        </header>

        {/*
          id="main-content" is the landmark the skip link jumps to
          <main> is a semantic HTML5 element — screen readers announce it as the main content region
        */}
        <main id="main-content">{children}</main>

        {/* Footer will be added in PR-03 */}
      </body>
    </html>
  )
}
