"use client"
import { useAuth } from "@/components/auth/auth-provider"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { ParentDashboard } from "@/components/dashboard/parent-dashboard"

export default function ParentPage() {
  const { user } = useAuth()

  // Redirect if not parent role
  if (user?.role !== "parent") {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <p className="text-muted-foreground">Access denied. This page is only for parents.</p>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout>
      <ParentDashboard />
    </DashboardLayout>
  )
}
