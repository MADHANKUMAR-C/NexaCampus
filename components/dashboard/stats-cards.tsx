"use client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { DashboardStats } from "@/lib/types"
import { Users, GraduationCap, BookOpen, DollarSign, Calendar, Library, Building, Briefcase } from "lucide-react"

interface StatsCardsProps {
  stats: DashboardStats
}

export function StatsCards({ stats }: StatsCardsProps) {
  const safeStats = {
    totalStudents: stats?.totalStudents ?? 0,
    totalFaculty: stats?.totalFaculty ?? 0,
    totalCourses: stats?.totalCourses ?? 0,
    pendingFees: stats?.pendingFees ?? 0,
    upcomingExams: stats?.upcomingExams ?? 0,
    libraryBooks: stats?.libraryBooks ?? 0,
    hostelOccupancy: stats?.hostelOccupancy ?? 0,
    placementOffers: stats?.placementOffers ?? 0,
  }

  const cards = [
    {
      title: "Total Students",
      value: safeStats.totalStudents.toLocaleString(),
      icon: GraduationCap,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      title: "Faculty Members",
      value: safeStats.totalFaculty.toString(),
      icon: Users,
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
    {
      title: "Active Courses",
      value: safeStats.totalCourses.toString(),
      icon: BookOpen,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
    },
    {
      title: "Pending Fees",
      value: `₹${(safeStats.pendingFees / 1000).toFixed(0)}K`,
      icon: DollarSign,
      color: "text-red-600",
      bgColor: "bg-red-50",
    },
    {
      title: "Upcoming Exams",
      value: safeStats.upcomingExams.toString(),
      icon: Calendar,
      color: "text-orange-600",
      bgColor: "bg-orange-50",
    },
    {
      title: "Library Books",
      value: `${(safeStats.libraryBooks / 1000).toFixed(0)}K`,
      icon: Library,
      color: "text-indigo-600",
      bgColor: "bg-indigo-50",
    },
    {
      title: "Hostel Occupancy",
      value: `${safeStats.hostelOccupancy}%`,
      icon: Building,
      color: "text-teal-600",
      bgColor: "bg-teal-50",
    },
    {
      title: "Placement Offers",
      value: safeStats.placementOffers.toString(),
      icon: Briefcase,
      color: "text-pink-600",
      bgColor: "bg-pink-50",
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {cards.map((card, index) => (
        <Card key={index} className="hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">{card.title}</CardTitle>
            <div className={`p-2 rounded-lg ${card.bgColor}`}>
              <card.icon className={`h-4 w-4 ${card.color}`} />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{card.value}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
