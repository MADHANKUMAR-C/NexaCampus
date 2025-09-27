"use client"
import { useAuth } from "@/components/auth/auth-provider"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { AdminDashboard } from "@/components/dashboard/admin-dashboard"
import { StudentDashboard } from "@/components/dashboard/student-dashboard"
import { FacultyDashboard } from "@/components/dashboard/faculty-dashboard"
import { HODDashboard } from "@/components/dashboard/hod-dashboard"
import { WardenDashboard } from "@/components/dashboard/warden-dashboard"
import { LibrarianDashboard } from "@/components/dashboard/librarian-dashboard"
import { AccountsOfficerDashboard } from "@/components/dashboard/accounts-officer-dashboard"
import { PlacementOfficerDashboard } from "@/components/dashboard/placement-officer-dashboard"
import { ExamCellDashboard } from "@/components/dashboard/exam-cell-dashboard"
import { ParentDashboard } from "@/components/dashboard/parent-dashboard"
import { TransportOfficerDashboard } from "@/components/dashboard/transport-officer-dashboard"
import { PrincipalDashboard } from "@/components/dashboard/principal-dashboard"

export default function DashboardPage() {
  const { user } = useAuth()

  const renderRoleSpecificDashboard = () => {
    switch (user?.role) {
      case "admin":
        return <AdminDashboard />
      case "principal":
        return <PrincipalDashboard />
      case "student":
        return <StudentDashboard />
      case "faculty":
        return <FacultyDashboard />
      case "hod":
        return <HODDashboard />
      case "warden":
        return <WardenDashboard />
      case "librarian":
        return <LibrarianDashboard />
      case "accounts":
        return <AccountsOfficerDashboard />
      case "placement":
        return <PlacementOfficerDashboard />
      case "exam_cell":
        return <ExamCellDashboard />
      case "parent":
        return <ParentDashboard />
      case "transport":
        return <TransportOfficerDashboard />
      default:
        return <AdminDashboard />
    }
  }

  return <DashboardLayout>{renderRoleSpecificDashboard()}</DashboardLayout>
}
