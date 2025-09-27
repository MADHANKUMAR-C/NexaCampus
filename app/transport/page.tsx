"use client"
import { useAuth } from "@/components/auth/auth-provider"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { TransportOfficerDashboard } from "@/components/dashboard/transport-officer-dashboard"

export default function TransportPage() {
  const { user } = useAuth()

  // Redirect if not transport role
  if (user?.role !== "transport") {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <p className="text-muted-foreground">Access denied. This page is only for Transport officers.</p>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout>
      <TransportOfficerDashboard />
    </DashboardLayout>
  )
}
