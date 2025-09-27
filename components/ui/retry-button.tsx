"use client"

import { Button } from "@/components/ui/button"
import { RefreshCw } from "lucide-react"

interface RetryButtonProps {
  onRetry: () => void
  loading?: boolean
  text?: string
  variant?: "default" | "outline" | "ghost"
  size?: "sm" | "md" | "lg"
}

export function RetryButton({
  onRetry,
  loading = false,
  text = "Try Again",
  variant = "outline",
  size = "sm",
}: RetryButtonProps) {
  return (
    <Button variant={variant} size={size} onClick={onRetry} disabled={loading} className="gap-2">
      <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
      {loading ? "Retrying..." : text}
    </Button>
  )
}
