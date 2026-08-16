import { NextRequest, NextResponse } from 'next/server'
import users from '@/data/users.json'
import { simulateLatency } from '@/lib/simulate-latency'
import type { User, ApiSuccessResponse } from '@/lib/api-types'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  await simulateLatency()

  const { id } = await params

  const user = users.find(u => u.id === id)

  if (!user) {
    return NextResponse.json(
      {
        success: false,
        error: `User with id "${id}" not found`,
        code: 'USER_NOT_FOUND',
        timestamp: new Date().toISOString(),
      },
      { status: 404 }
    )
  }

  const response: ApiSuccessResponse<User> = {
    success: true,
    data: user,
    timestamp: new Date().toISOString(),
  }

  return NextResponse.json(response)
}
