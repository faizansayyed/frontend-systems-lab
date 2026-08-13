import { NextRequest, NextResponse } from 'next/server'
import feedItems from '@/data/feed-items.json'
import { simulateLatency } from '@/lib/simulate-latency'
import type { FeedListResponse, ApiSuccessResponse } from '@/lib/api-types'

export async function GET(request: NextRequest) {
  // Simulate network latency
  await simulateLatency()

  const searchParams = request.nextUrl.searchParams

  const page = Math.max(1, parseInt(searchParams.get('page') || '1', 10))

  const pageSize = Math.min(50, parseInt(searchParams.get('pageSize') || '10', 10))

  const category = searchParams.get('category')

  const tag = searchParams.get('tag')

  const search = searchParams.get('search')?.toLowerCase() || ''

  const sort = searchParams.get('sort') || 'createdAt'

  // Filter
  let filtered = [...feedItems]

  if (category) {
    filtered = filtered.filter(item => item.category === category)
  }

  if (tag) {
    filtered = filtered.filter(item => item.tags.includes(tag))
  }

  if (search) {
    filtered = filtered.filter(
      item =>
        item.title.toLowerCase().includes(search) || item.description.toLowerCase().includes(search)
    )
  }

  // Sort
  if (sort === 'views') {
    filtered.sort((a, b) => b.views - a.views)
  } else if (sort === 'likes') {
    filtered.sort((a, b) => b.likes - a.likes)
  } else if (sort === 'createdAt') {
    filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
  }

  // Pagination
  const total = filtered.length

  const start = (page - 1) * pageSize

  const end = start + pageSize

  const items = filtered.slice(start, end)

  const hasNextPage = end < total

  const response: ApiSuccessResponse<FeedListResponse> = {
    success: true,
    data: {
      items,
      total,
      page,
      pageSize,
      hasNextPage,
    },
    timestamp: new Date().toISOString(),
  }

  return NextResponse.json(response)
}
