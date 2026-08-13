import { NextRequest, NextResponse } from 'next/server'
import comments from '@/data/comments.json'
import { simulateLatency } from '@/lib/simulate-latency'
import type { CommentListResponse, ApiSuccessResponse } from '@/lib/api-types'

export async function GET(request: NextRequest) {
  await simulateLatency()

  const searchParams = request.nextUrl.searchParams

  const itemId = searchParams.get('itemId')

  const sort = searchParams.get('sort') || 'newest'

  if (!itemId) {
    return NextResponse.json(
      {
        success: false,
        error: 'Query parameter "itemId" is required',
        code: 'VALIDATION_ERROR',
        timestamp: new Date().toISOString(),
      },
      { status: 400 }
    )
  }

  let filtered = comments.filter(c => c.itemId === itemId)

  if (sort === 'popular') {
    filtered.sort((a, b) => b.likes - a.likes)
  } else {
    filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
  }

  const response: ApiSuccessResponse<CommentListResponse> = {
    success: true,

    data: {
      comments: filtered,
      total: filtered.length,
      itemId,
    },

    timestamp: new Date().toISOString(),
  }

  return NextResponse.json(response)
}
