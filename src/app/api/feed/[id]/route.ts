import { NextRequest, NextResponse } from 'next/server'
import feedItems from '@/data/feed-items.json'
import { simulateLatency } from '@/lib/simulate-latency'
import type { FeedItem, ApiSuccessResponse } from '@/lib/api-types'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  await simulateLatency()

  const { id } = await params

  const item = feedItems.find(i => i.id === id)

  if (!item) {
    return NextResponse.json(
      {
        success: false,
        error: `Item with id "${id}" not found`,
        code: 'ITEM_NOT_FOUND',
        timestamp: new Date().toISOString(),
      },
      { status: 404 }
    )
  }

  const response: ApiSuccessResponse<FeedItem> = {
    success: true,
    data: item,
    timestamp: new Date().toISOString(),
  }

  return NextResponse.json(response)
}
