"use client"
import { useAuth } from "@/components/auth/auth-provider"
import { useDataStore } from "@/lib/data-store"
import { mockStudentStats, mockUpcomingExams, mockRecentGrades } from "@/lib/mock-data"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { FileText, DollarSign, BookOpen, Calendar, Award, Clock, AlertCircle } from "lucide-react"
import { useRouter } from "next/navigation"

export function StudentDashboard() {
  const { user } = useAuth()
  const { students } = useDataStore()
  const router = useRouter()

  const currentStudent = students.find((s) => s.email === user?.email)

  const getWelcomeMessage = () => {
    const hour = new Date().getHours()
    const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening"
    return `${greeting}, ${user?.name}!`
  }

  const studentStats = mockStudentStats
  const upcomingExams = mockUpcomingExams
  const recentGrades = mockRecentGrades

  const handleStatClick = (statTitle: string) => {
    switch (statTitle) {
      case "Current CGPA":
        router.push("/students/academic-records")
        break
      case "Attendance":
        router.push("/students/my-attendance")
        break
      case "Pending Fees":
        router.push("/students/my-fees")
        break
      case "Books Issued":
        router.push("/students/my-books")
        break
      default:
        break
    }
  }

  const handlePayFeesClick = () => {
    router.push("/students/my-fees")
  }

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">{getWelcomeMessage()}</h1>
          <p className="text-muted-foreground mt-1">Track your academic progress and stay updated.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2 bg-transparent">
            <FileText className="h-4 w-4" />
            View Results
          </Button>
          <Button variant="outline" className="gap-2 bg-transparent" onClick={handlePayFeesClick}>
            <DollarSign className="h-4 w-4" />
            Pay Fees
          </Button>
        </div>
      </div>

      {/* Student Stats - Made clickable */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {studentStats.map((stat, index) => {
          const IconComponent = {
            Award: Award,
            Calendar: Calendar,
            DollarSign: DollarSign,
            BookOpen: BookOpen,
          }[stat.icon as string]

          return (
            <Card
              key={index}
              className="cursor-pointer hover:shadow-md transition-shadow"
              onClick={() => handleStatClick(stat.title)}
            >
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                    <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
                  </div>
                  {IconComponent && <IconComponent className={`h-8 w-8 ${stat.color}`} />}
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming Exams */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Upcoming Exams
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingExams.map((exam, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <div>
                    <p className="font-medium">{exam.subject}</p>
                    <p className="text-sm text-muted-foreground">
                      {exam.date} at {exam.time}
                    </p>
                  </div>
                  <Badge variant="outline">Upcoming</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Grades */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="h-5 w-5" />
              Recent Grades
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentGrades.map((grade, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <div>
                    <p className="font-medium">{grade.subject}</p>
                    <p className="text-sm text-muted-foreground">{grade.credits} Credits</p>
                  </div>
                  <Badge variant={grade.grade.startsWith("A") ? "default" : "secondary"}>{grade.grade}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Attendance Progress */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Attendance Overview
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Overall Attendance</span>
              <span className="text-sm text-muted-foreground">92%</span>
            </div>
            <Progress value={92} className="h-2" />
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <AlertCircle className="h-4 w-4" />
              Maintain above 75% to be eligible for exams
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              {
                label: "View Results",
                icon: FileText,
                href: "/exams/results",
                color: "bg-blue-50 hover:bg-blue-100 text-blue-700",
                onClick: () => router.push("/exams/results"),
              },
              {
                label: "Pay Fees",
                icon: DollarSign,
                href: "/students/my-fees",
                color: "bg-green-50 hover:bg-green-100 text-green-700",
                onClick: handlePayFeesClick,
              },
              {
                label: "Library Books",
                icon: BookOpen,
                href: "/library/books",
                color: "bg-purple-50 hover:bg-purple-100 text-purple-700",
                onClick: () => router.push("/library/books"),
              },
              {
                label: "My Timetable",
                icon: Calendar,
                href: "/academics/timetable",
                color: "bg-orange-50 hover:bg-orange-100 text-orange-700",
                onClick: () => router.push("/academics/timetable"),
              },
            ].map((action, index) => (
              <Button
                key={index}
                variant="outline"
                className={`h-20 flex-col gap-2 ${action.color}`}
                onClick={action.onClick}
              >
                {action.icon && <action.icon className="h-6 w-6" />}
                <span className="text-sm">{action.label}</span>
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
