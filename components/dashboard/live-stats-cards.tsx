"use client"

import { useMemo } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useDataStore } from "@/lib/data-store"
import { useRealTime } from "@/components/providers/real-time-provider"
import {
  Users,
  GraduationCap,
  BookOpen,
  DollarSign,
  Calendar,
  Library,
  TrendingUp,
  TrendingDown,
  Minus,
} from "lucide-react"

interface LiveStatsCardsProps {
  role?: string
}

export function LiveStatsCards({ role = "admin" }: LiveStatsCardsProps) {
  const { students, payments, users, libraryBooks, hostelRooms, exams, placementApplications } = useDataStore()
  const { lastUpdate, isConnected } = useRealTime()

  const stats = useMemo(() => {
    const totalStudents = students.length
    const totalFaculty = users.filter((u) => u.role === "teacher").length
    const totalCourses = 120 // This would come from courses data
    const pendingFees = students.reduce((sum, student) => sum + student.financialInfo.pendingAmount, 0)
    const upcomingExams = exams.filter((exam) => new Date(exam.date) > new Date()).length
    const totalLibraryBooks = libraryBooks.reduce((sum, book) => sum + book.totalCopies, 0)
    const hostelOccupancy = Math.round(
      (hostelRooms.reduce((sum, room) => sum + room.occupancy, 0) /
        hostelRooms.reduce((sum, room) => sum + room.capacity, 0)) *
        100,
    )
    const placementOffers = placementApplications.filter((app) => app.status === "selected").length

    return {
      totalStudents,
      totalFaculty,
      totalCourses,
      pendingFees,
      upcomingExams,
      totalLibraryBooks,
      hostelOccupancy,
      placementOffers,
    }
  }, [students, payments, users, libraryBooks, hostelRooms, exams, placementApplications])

  const getCardsForRole = () => {
    const baseCards = [
      {
        title: "Total Students",
        value: stats.totalStudents.toLocaleString(),
        icon: GraduationCap,
        color: "text-blue-600",
        bgColor: "bg-blue-50",
        trend: "+5%",
        trendDirection: "up" as const,
      },
      {
        title: "Faculty Members",
        value: stats.totalFaculty.toString(),
        icon: Users,
        color: "text-green-600",
        bgColor: "bg-green-50",
        trend: "+2%",
        trendDirection: "up" as const,
      },
      {
        title: "Pending Fees",
        value: `₹${(stats.pendingFees / 100000).toFixed(1)}L`,
        icon: DollarSign,
        color: "text-red-600",
        bgColor: "bg-red-50",
        trend: "-8%",
        trendDirection: "down" as const,
      },
      {
        title: "Library Books",
        value: `${(stats.totalLibraryBooks / 1000).toFixed(1)}K`,
        icon: Library,
        color: "text-indigo-600",
        bgColor: "bg-indigo-50",
        trend: "+12%",
        trendDirection: "up" as const,
      },
    ]

    switch (role) {
      case "student":
        return [
          {
            title: "My CGPA",
            value: "8.5",
            icon: GraduationCap,
            color: "text-green-600",
            bgColor: "bg-green-50",
            trend: "+0.2",
            trendDirection: "up" as const,
          },
          {
            title: "Attendance",
            value: "92%",
            icon: Calendar,
            color: "text-blue-600",
            bgColor: "bg-blue-50",
            trend: "+3%",
            trendDirection: "up" as const,
          },
          {
            title: "Pending Fees",
            value: "₹15K",
            icon: DollarSign,
            color: "text-red-600",
            bgColor: "bg-red-50",
            trend: "-5K",
            trendDirection: "down" as const,
          },
          {
            title: "Books Issued",
            value: "3",
            icon: Library,
            color: "text-purple-600",
            bgColor: "bg-purple-50",
            trend: "+1",
            trendDirection: "up" as const,
          },
        ]
      case "teacher":
        return [
          {
            title: "My Classes",
            value: "8",
            icon: BookOpen,
            color: "text-blue-600",
            bgColor: "bg-blue-50",
            trend: "0",
            trendDirection: "neutral" as const,
          },
          {
            title: "Students",
            value: "240",
            icon: Users,
            color: "text-green-600",
            bgColor: "bg-green-50",
            trend: "+15",
            trendDirection: "up" as const,
          },
          {
            title: "Pending Grades",
            value: "12",
            icon: Calendar,
            color: "text-orange-600",
            bgColor: "bg-orange-50",
            trend: "-8",
            trendDirection: "down" as const,
          },
          {
            title: "Avg Attendance",
            value: "87%",
            icon: TrendingUp,
            color: "text-purple-600",
            bgColor: "bg-purple-50",
            trend: "+2%",
            trendDirection: "up" as const,
          },
        ]
      case "librarian":
        return [
          {
            title: "Total Books",
            value: stats.totalLibraryBooks.toLocaleString(),
            icon: Library,
            color: "text-indigo-600",
            bgColor: "bg-indigo-50",
            trend: "+50",
            trendDirection: "up" as const,
          },
          {
            title: "Books Issued",
            value: libraryBooks.reduce((sum, book) => sum + (book.totalCopies - book.availableCopies), 0).toString(),
            icon: BookOpen,
            color: "text-blue-600",
            bgColor: "bg-blue-50",
            trend: "+25",
            trendDirection: "up" as const,
          },
          {
            title: "Overdue Books",
            value: "18",
            icon: Calendar,
            color: "text-red-600",
            bgColor: "bg-red-50",
            trend: "-5",
            trendDirection: "down" as const,
          },
          {
            title: "New Members",
            value: "45",
            icon: Users,
            color: "text-green-600",
            bgColor: "bg-green-50",
            trend: "+12",
            trendDirection: "up" as const,
          },
        ]
      default:
        return baseCards
    }
  }

  const cards = getCardsForRole()

  const getTrendIcon = (direction: "up" | "down" | "neutral") => {
    switch (direction) {
      case "up":
        return <TrendingUp className="h-3 w-3 text-green-600" />
      case "down":
        return <TrendingDown className="h-3 w-3 text-red-600" />
      default:
        return <Minus className="h-3 w-3 text-gray-600" />
    }
  }

  const getTrendColor = (direction: "up" | "down" | "neutral") => {
    switch (direction) {
      case "up":
        return "text-green-600"
      case "down":
        return "text-red-600"
      default:
        return "text-gray-600"
    }
  }

  return (
    <div className="space-y-4">
      {/* Connection Status */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className={`h-2 w-2 rounded-full ${isConnected ? "bg-green-500" : "bg-red-500"}`} />
          <span className="text-sm text-muted-foreground">
            {isConnected ? "Live Data" : "Disconnected"} • Last updated: {lastUpdate.toLocaleTimeString()}
          </span>
        </div>
        <Badge variant="outline" className="text-xs">
          Real-time
        </Badge>
      </div>

      {/* Stats Cards */}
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
              <div className="flex items-center justify-between">
                <div className="text-2xl font-bold text-foreground">{card.value}</div>
                <div className={`flex items-center gap-1 text-xs ${getTrendColor(card.trendDirection)}`}>
                  {getTrendIcon(card.trendDirection)}
                  <span>{card.trend}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
