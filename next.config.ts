import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // React strict mode renders components twice in development
  // This deliberately surfaces bugs caused by side effects — keep it on
  reactStrictMode: true,

  // Enables React Server Components features
  // This is the default in Next.js 15 App Router — explicit for clarity
  experimental: {
    // We will enable ppr (Partial Prerendering) in PR-06 when we cover Streaming
    // ppr: true,
  },
}

export default nextConfig