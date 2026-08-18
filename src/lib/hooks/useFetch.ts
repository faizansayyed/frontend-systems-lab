import { useEffect, useState } from 'react'
import { apiClient } from '../api-client'

interface useFetchState<T> {
  data: T | null
  loading: boolean
  error: Error | null
}

export function useFetch<T>(
  url: string,
  options?: Record<string, unknown>,
  skip: boolean = false
): useFetchState<T> {
  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    if (skip) {
      setLoading(false)
      return
    }

    let isMounted = true

    const fetchData = async () => {
      setLoading(true)
      setError(null)

      try {
        setLoading(true)
        setError(null)

        // Use the apiClient from PR-02 (has retry, timeout, etc.)
        const result = await apiClient.get<T>(url, options)

        if (isMounted) {
          setData(result)
        }
      } catch (err) {
        if (isMounted) {
          setError(err instanceof Error ? err : new Error(String(err)))
        }
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    fetchData()

    return () => {
      isMounted = false
    }
  }, [url, options, skip])

  return { data, loading, error }
}
