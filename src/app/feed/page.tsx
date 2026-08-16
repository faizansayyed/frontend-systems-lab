import { FeedContainer } from '@/components/feed/FeedContainer'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Descovery Feed',
}

export default function FeedPage() {
  return <FeedContainer />
}
