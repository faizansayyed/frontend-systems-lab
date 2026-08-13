import type { CSSProperties, ReactNode, ElementType } from 'react'

// All valid visual variants for text
type TypographyVariant =
  | 'display' // Hero headings — largest (3xl+)
  | 'heading-xl' // Page title (h1)
  | 'heading-lg' // Section title (h2)
  | 'heading-md' // Card title (h3)
  | 'heading-sm' // Sub-section (h4)
  | 'lead' // Intro paragraph — larger than body
  | 'body' // Default paragraph text
  | 'body-sm' // Secondary/caption text
  | 'label' // Form labels, tags
  | 'mono' // Code snippets, technical values

interface TypographyProps {
  children: ReactNode
  variant?: TypographyVariant
  // 'as' lets caller choose the HTML element independently of the visual style
  // Example: <Typography as="h1" variant="heading-sm"> — looks small but is semantically h1
  as?: ElementType
  style?: CSSProperties
  className?: string
  id?: string
}

// Maps variant name → CSS token values
// This is the single source of truth for the type scale
const VARIANT_STYLES: Record<TypographyVariant, CSSProperties> = {
  display: {
    fontSize: 'var(--font-size-5xl)',
    fontWeight: 'var(--font-weight-extrabold)' as CSSProperties['fontWeight'],
    lineHeight: 'var(--line-height-tight)',
    letterSpacing: 'var(--letter-spacing-tight)',
    color: 'var(--color-text-primary)',
  },
  'heading-xl': {
    fontSize: 'var(--font-size-4xl)',
    fontWeight: 'var(--font-weight-bold)' as CSSProperties['fontWeight'],
    lineHeight: 'var(--line-height-tight)',
    letterSpacing: 'var(--letter-spacing-tight)',
    color: 'var(--color-text-primary)',
  },
  'heading-lg': {
    fontSize: 'var(--font-size-3xl)',
    fontWeight: 'var(--font-weight-bold)' as CSSProperties['fontWeight'],
    lineHeight: 'var(--line-height-snug)',
    letterSpacing: 'var(--letter-spacing-tight)',
    color: 'var(--color-text-primary)',
  },
  'heading-md': {
    fontSize: 'var(--font-size-2xl)',
    fontWeight: 'var(--font-weight-semibold)' as CSSProperties['fontWeight'],
    lineHeight: 'var(--line-height-snug)',
    color: 'var(--color-text-primary)',
  },
  'heading-sm': {
    fontSize: 'var(--font-size-lg)',
    fontWeight: 'var(--font-weight-semibold)' as CSSProperties['fontWeight'],
    lineHeight: 'var(--line-height-normal)',
    color: 'var(--color-text-primary)',
  },
  lead: {
    fontSize: 'var(--font-size-xl)',
    fontWeight: 'var(--font-weight-normal)' as CSSProperties['fontWeight'],
    lineHeight: 'var(--line-height-relaxed)',
    color: 'var(--color-text-secondary)',
  },
  body: {
    fontSize: 'var(--font-size-base)',
    fontWeight: 'var(--font-weight-normal)' as CSSProperties['fontWeight'],
    lineHeight: 'var(--line-height-relaxed)',
    color: 'var(--color-text-secondary)',
  },
  'body-sm': {
    fontSize: 'var(--font-size-sm)',
    fontWeight: 'var(--font-weight-normal)' as CSSProperties['fontWeight'],
    lineHeight: 'var(--line-height-normal)',
    color: 'var(--color-text-muted)',
  },
  label: {
    fontSize: 'var(--font-size-sm)',
    fontWeight: 'var(--font-weight-medium)' as CSSProperties['fontWeight'],
    lineHeight: 'var(--line-height-normal)',
    letterSpacing: 'var(--letter-spacing-wide)',
    color: 'var(--color-text-primary)',
  },
  mono: {
    fontFamily: 'var(--font-mono)',
    fontSize: 'var(--font-size-sm)',
    fontWeight: 'var(--font-weight-normal)' as CSSProperties['fontWeight'],
    lineHeight: 'var(--line-height-normal)',
    color: 'var(--color-text-primary)',
  },
}

export function Typography({
  children,
  variant = 'body',
  as: Element = 'p', // Default renders a <p> tag
  style,
  className,
  id,
}: TypographyProps) {
  return (
    <Element
      id={id}
      className={className}
      style={{
        ...VARIANT_STYLES[variant],
        ...style, // Caller overrides always win
      }}
    >
      {children}
    </Element>
  )
}
