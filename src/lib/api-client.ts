import type { ApiResponse } from './api-types'

interface ApiClientOptions {
  timeout?: number
  retries?: number
  includeCredentials?: boolean
}

const DEFAULT_OPTIONS: Required<ApiClientOptions> = {
  timeout: 10000,
  retries: 1,
  includeCredentials: false,
}

class ApiClient {
  private baseUrl: string
  private options: Required<ApiClientOptions>

  constructor(baseUrl: string = '', options?: ApiClientOptions) {
    this.baseUrl = baseUrl
    this.options = {
      ...DEFAULT_OPTIONS,
      ...options,
    }
  }

  private async fetchWithRetry(
    url: string,
    init?: RequestInit,
    retriesLeft: number = this.options.retries
  ): Promise<Response> {
    const controller = new AbortController()

    const timeoutId = setTimeout(() => controller.abort(), this.options.timeout)

    try {
      const response = await fetch(url, {
        ...init,
        signal: controller.signal,
        credentials: this.options.includeCredentials ? 'include' : 'omit',
      })

      clearTimeout(timeoutId)

      // Retry on 5xx server errors
      if (!response.ok && response.status >= 500 && retriesLeft > 0) {
        console.warn(`[ApiClient] ${response.status} — retrying (${retriesLeft} left)`)

        return this.fetchWithRetry(url, init, retriesLeft - 1)
      }

      return response
    } catch (error) {
      clearTimeout(timeoutId)

      // Timeout
      if (error instanceof Error && error.name === 'AbortError') {
        throw new Error(`Request timeout after ${this.options.timeout}ms`)
      }

      // Retry network errors
      if (retriesLeft > 0) {
        console.warn(`[ApiClient] Network error — retrying (${retriesLeft} left)`)

        return this.fetchWithRetry(url, init, retriesLeft - 1)
      }

      throw error
    }
  }

  private async parseResponse<T>(response: Response): Promise<T> {
    const data = await response.json()

    if ('success' in data && !data.success) {
      const error = data as {
        success: false
        error: string
        code?: string
      }

      throw new Error(`[${response.status}] ${error.error}`)
    }

    if ('success' in data && data.success) {
      return data.data as T
    }

    // Support raw responses as well
    return data as T
  }

  async get<T>(
    endpoint: string,
    query?: Record<string, string | number | boolean | undefined | unknown>
  ): Promise<T> {
    let url = `${this.baseUrl}${endpoint}`

    if (query) {
      const searchParams = new URLSearchParams()

      Object.entries(query).forEach(([key, value]) => {
        // Optional filters must be omitted. Sending `category=undefined`, for
        // example, makes the API interpret it as a real category and return
        // an empty list.
        if (value !== undefined) {
          searchParams.append(key, String(value))
        }
      })

      url += `?${searchParams.toString()}`
    }

    const response = await this.fetchWithRetry(url, {
      method: 'GET',
    })

    if (!response.ok) {
      throw new Error(`[${response.status}] ${response.statusText}`)
    }

    return this.parseResponse<T>(response)
  }

  async post<T>(endpoint: string, body: unknown): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`

    const response = await this.fetchWithRetry(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    })

    if (!response.ok) {
      throw new Error(`[${response.status}] ${response.statusText}`)
    }

    return this.parseResponse<T>(response)
  }

  async patch<T>(endpoint: string, body: unknown): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`

    const response = await this.fetchWithRetry(url, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    })

    if (!response.ok) {
      throw new Error(`[${response.status}] ${response.statusText}`)
    }

    return this.parseResponse<T>(response)
  }

  async delete(endpoint: string): Promise<void> {
    const url = `${this.baseUrl}${endpoint}`

    const response = await this.fetchWithRetry(url, {
      method: 'DELETE',
    })

    if (!response.ok) {
      throw new Error(`[${response.status}] ${response.statusText}`)
    }
  }
}

export const apiClient = new ApiClient()

export { ApiClient }
