/**
 * Simulates network latency with random jitter.
 */
export async function simulateLatency(min: number = 50, max: number = 300): Promise<void> {
  const delay = Math.random() * (max - min) + min

  return new Promise(resolve => setTimeout(resolve, delay))
}

/**
 * Simulates a fixed delay.
 */
export async function simulateLatencyExact(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms))
}

/**
 * Simulate random errors.
 */
export async function simulateRandomError(
  errorRate: number = 0.05,
  errorMessage: string = 'Random simulated API error'
): Promise<void> {
  if (Math.random() < errorRate) {
    throw new Error(errorMessage)
  }
}

/**
 * Simulate a specific HTTP-style error.
 */
export class ApiError extends Error {
  constructor(
    public statusCode: number,
    public message: string
  ) {
    super(message)
    this.name = 'ApiError'
  }
}

export function simulateStatusError(statusCode: number, message: string): never {
  throw new ApiError(statusCode, message)
}
