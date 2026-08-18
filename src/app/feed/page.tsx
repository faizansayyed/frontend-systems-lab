import { FeedContainer } from '@/components/feed/FeedContainer'
import { FeedProvider } from '@/components/providers/FeedProvider'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Descovery Feed',
}

export default function FeedPage() {
  return (
    <FeedProvider>
      <FeedContainer />
    </FeedProvider>
  )
}
