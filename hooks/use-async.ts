"use client"

import { useState, useCallback } from "react"
import { useToast } from "@/hooks/use-toast"
import { ErrorHandler, type AppError } from "@/lib/error-handler"

interface AsyncState<T> {
  data: T | null
  loading: boolean
  error: AppError | null
}

interface UseAsyncOptions {
  showErrorToast?: boolean
  showSuccessToast?: boolean
  successMessage?: string
}

export function useAsync<T = any>(options: UseAsyncOptions = { showErrorToast: true }) {
  const [state, setState] = useState<AsyncState<T>>({
    data: null,
    loading: false,
    error: null,
  })

  const { toast } = useToast()

  const execute = useCallback(
    async (asyncFunction: () => Promise<T>) => {
      setState((prev) => ({ ...prev, loading: true, error: null }))

      try {
        const data = await asyncFunction()
        setState({ data, loading: false, error: null })

        if (options.showSuccessToast && options.successMessage) {
          toast({
            title: "Success",
            description: options.successMessage,
          })
        }

        return data
      } catch (error: any) {
        console.error("Async operation failed:", error)
        const appError = ErrorHandler.handleApiError(error)
        setState((prev) => ({ ...prev, loading: false, error: appError }))

        if (options.showErrorToast) {
          toast({
            title: "Error",
            description: appError.message,
            variant: "destructive",
          })
        }

        throw appError
      }
    },
    [toast, options],
  )

  const reset = useCallback(() => {
    setState({ data: null, loading: false, error: null })
  }, [])

  return {
    ...state,
    execute,
    reset,
  }
}
