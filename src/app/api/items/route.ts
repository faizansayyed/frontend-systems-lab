import { NextRequest, NextResponse } from 'next/server'
import { simulateLatency } from '@/lib/simulate-latency'
import type { CreateItemRequest, FeedItem, ApiSuccessResponse } from '@/lib/api-types'

// In-memory storage for this session
let createdItems: FeedItem[] = []

let nextId = 100

export async function POST(request: NextRequest) {
  await simulateLatency()

  try {
    const body: CreateItemRequest = await request.json()

    // Validation
    if (!body.title || body.title.trim().length === 0) {
      return NextResponse.json(
        {
          success: false,
          error: 'Title is required',
          code: 'VALIDATION_ERROR',
          timestamp: new Date().toISOString(),
        },
        { status: 400 }
      )
    }

    if (!body.category) {
      return NextResponse.json(
        {
          success: false,
          error: 'Category is required',
          code: 'VALIDATION_ERROR',
          timestamp: new Date().toISOString(),
        },
        { status: 400 }
      )
    }

    const newItem: FeedItem = {
      id: `item-${nextId++}`,

      title: body.title.trim(),

      description: body.description.trim(),

      category: body.category,

      tags: body.tags || [],

      image: body.image || '',

      imageAlt: body.imageAlt || '',

      author: {
        id: 'user-current',
        name: 'You',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=You',
      },

      views: 0,
      likes: 0,
      comments: 0,

      createdAt: new Date().toISOString(),

      updatedAt: new Date().toISOString(),
    }

    createdItems.push(newItem)

    const response: ApiSuccessResponse<FeedItem> = {
      success: true,
      data: newItem,
      timestamp: new Date().toISOString(),
    }

    return NextResponse.json(response, { status: 201 })
  } catch (error) {
    console.error('[POST /api/items] Error:', error)

    return NextResponse.json(
      {
        success: false,
        error: 'Failed to create item',
        code: 'INTERNAL_ERROR',
        timestamp: new Date().toISOString(),
      },
      { status: 500 }
    )
  }
}
