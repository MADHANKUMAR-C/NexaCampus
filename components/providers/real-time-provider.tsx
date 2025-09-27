"use client"

import type React from "react"
import { createContext, useContext, useEffect, useState, useCallback } from "react"
import { useDataStore } from "@/lib/data-store"

interface RealTimeContextType {
  lastUpdate: Date
  isConnected: boolean
  updateCount: number
  connectionStatus: "connected" | "connecting" | "disconnected"
  reconnect: () => void
}

const RealTimeContext = createContext<RealTimeContextType | undefined>(undefined)

export function RealTimeProvider({ children }: { children: React.ReactNode }) {
  const [lastUpdate, setLastUpdate] = useState(new Date())
  const [isConnected, setIsConnected] = useState(false)
  const [updateCount, setUpdateCount] = useState(0)
  const [connectionStatus, setConnectionStatus] = useState<"connected" | "connecting" | "disconnected">("connecting")
  const [reconnectAttempts, setReconnectAttempts] = useState(0)

  const connect = useCallback(() => {
    setConnectionStatus("connecting")

    // Simulate connection establishment
    const connectionTimeout = setTimeout(
      () => {
        setIsConnected(true)
        setConnectionStatus("connected")
        setReconnectAttempts(0)
        console.log("Real-time connection established")
      },
      1000 + Math.random() * 2000,
    ) // 1-3 seconds to simulate real connection

    return () => clearTimeout(connectionTimeout)
  }, [])

  const disconnect = useCallback(() => {
    setIsConnected(false)
    setConnectionStatus("disconnected")
    console.log("Real-time connection lost")
  }, [])

  const reconnect = useCallback(() => {
    if (reconnectAttempts < 5) {
      setReconnectAttempts((prev) => prev + 1)
      console.log(`Reconnection attempt ${reconnectAttempts + 1}`)
      connect()
    }
  }, [connect, reconnectAttempts])

  useEffect(() => {
    const unsubscribe = useDataStore.subscribe(
      (state) => state,
      (state, prevState) => {
        // Check if any data actually changed
        const hasChanges =
          state.students !== prevState.students ||
          state.payments !== prevState.payments ||
          state.users !== prevState.users ||
          state.libraryBooks !== prevState.libraryBooks ||
          state.bookIssues !== prevState.bookIssues

        if (hasChanges) {
          setLastUpdate(new Date())
          setUpdateCount((prev) => prev + 1)
          console.log("Real-time data update detected")
        }
      },
    )

    return unsubscribe
  }, [])

  useEffect(() => {
    const cleanup = connect()

    // Simulate occasional connection drops
    const connectionMonitor = setInterval(() => {
      if (isConnected && Math.random() < 0.05) {
        // 5% chance of disconnect
        disconnect()
        setTimeout(reconnect, 2000) // Auto-reconnect after 2 seconds
      }
    }, 10000) // Check every 10 seconds

    return () => {
      cleanup()
      clearInterval(connectionMonitor)
    }
  }, [connect, disconnect, reconnect, isConnected])

  useEffect(() => {
    if (!isConnected) return

    const heartbeat = setInterval(() => {
      // Simulate heartbeat
      console.log("Real-time heartbeat")
    }, 30000) // Every 30 seconds

    return () => clearInterval(heartbeat)
  }, [isConnected])

  return (
    <RealTimeContext.Provider
      value={{
        lastUpdate,
        isConnected,
        updateCount,
        connectionStatus,
        reconnect,
      }}
    >
      {children}
    </RealTimeContext.Provider>
  )
}

export function useRealTime() {
  const context = useContext(RealTimeContext)
  if (context === undefined) {
    throw new Error("useRealTime must be used within a RealTimeProvider")
  }
  return context
}
