import type { CSSProperties, ReactNode } from 'react'

type ContainerSize = 'sm' | 'md' | 'lg' | 'xl' | '2xl'

interface ContainerProps {
  children: ReactNode
  size?: ContainerSize
  // Allows passing any extra CSS inline (escape hatch for one-off styles)
  style?: CSSProperties
  // Semantic HTML element — defaults to 'div', can be 'section', 'article', etc.
  as?: 'div' | 'section' | 'article' | 'aside' | 'main'
  className?: string
}

// Maps size prop to the CSS token for max-width
const SIZE_MAP: Record<ContainerSize, string> = {
  sm: 'var(--container-sm)',
  md: 'var(--container-md)',
  lg: 'var(--container-lg)',
  xl: 'var(--container-xl)',
  '2xl': 'var(--container-2xl)',
}

export function Container({
  children,
  size = 'xl', // Default is xl (1280px) — suits most content pages
  style,
  as: Element = 'div',
  className,
}: ContainerProps) {
  return (
    <Element
      className={className}
      style={{
        maxWidth: SIZE_MAP[size],
        width: '100%',
        marginLeft: 'auto', // Centers the container horizontally
        marginRight: 'auto',
        paddingLeft: 'var(--space-6)',
        paddingRight: 'var(--space-6)',
        ...style, // Caller's styles override defaults
      }}
    >
      {children}
    </Element>
  )
}
