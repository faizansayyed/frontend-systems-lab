import { NextRequest, NextResponse } from 'next/server'
import feedItems from '@/data/feed-items.json'
import { simulateLatency } from '@/lib/simulate-latency'
import type { UpdateItemRequest, FeedItem, ApiSuccessResponse } from '@/lib/api-types'

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  await simulateLatency()

  try {
    const { id } = await params

    const body: UpdateItemRequest = await request.json()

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

    if (body.title !== undefined) {
      item.title = body.title.trim()
    }

    if (body.description !== undefined) {
      item.description = body.description.trim()
    }

    if (body.category !== undefined) {
      item.category = body.category
    }

    if (body.tags !== undefined) {
      item.tags = body.tags
    }

    item.updatedAt = new Date().toISOString()

    const response: ApiSuccessResponse<FeedItem> = {
      success: true,
      data: item,
      timestamp: new Date().toISOString(),
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error(`[PATCH /api/items/[id]] Error:`, error)

    return NextResponse.json(
      {
        success: false,
        error: 'Failed to update item',
        code: 'INTERNAL_ERROR',
        timestamp: new Date().toISOString(),
      },
      { status: 500 }
    )
  }
}
