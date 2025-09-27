"use client"
import { useAuth } from "@/components/auth/auth-provider"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { ExamCellDashboard } from "@/components/dashboard/exam-cell-dashboard"

export default function ExamCellPage() {
  const { user } = useAuth()

  // Redirect if not exam cell role
  if (user?.role !== "exam_cell") {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <p className="text-muted-foreground">Access denied. This page is only for Exam Cell officers.</p>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout>
      <ExamCellDashboard />
    </DashboardLayout>
  )
}
