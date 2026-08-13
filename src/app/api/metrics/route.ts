import { NextRequest, NextResponse } from 'next/server'
import metrics from '@/data/metrics.json'
import { simulateLatency } from '@/lib/simulate-latency'
import type { Metrics, ApiSuccessResponse } from '@/lib/api-types'

export async function GET(request: NextRequest) {
  // Metrics are intentionally slower
  await simulateLatency(200, 500)

  const response: ApiSuccessResponse<Metrics> = {
    success: true,
    data: metrics,
    timestamp: new Date().toISOString(),
  }

  return NextResponse.json(response)
}
