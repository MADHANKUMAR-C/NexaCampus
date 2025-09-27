"use client"
import { useAuth } from "@/components/auth/auth-provider"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Users, BookOpen, FileText, Award, TrendingUp } from "lucide-react"

export function HODDashboard() {
  const { user } = useAuth()

  const getWelcomeMessage = () => {
    const hour = new Date().getHours()
    const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening"
    return `${greeting}, ${user?.name}!`
  }

  const hodStats = [
    { title: "Department Students", value: "320", icon: Users, color: "text-blue-600" },
    { title: "Faculty Members", value: "18", icon: Users, color: "text-green-600" },
    { title: "Active Courses", value: "24", icon: BookOpen, color: "text-purple-600" },
    { title: "Avg. Performance", value: "8.2", icon: Award, color: "text-orange-600" },
  ]

  const facultyPerformance = [
    { name: "Dr. John Smith", subjects: 3, rating: 4.8, status: "excellent" },
    { name: "Prof. Jane Doe", subjects: 2, rating: 4.6, status: "good" },
    { name: "Dr. Mike Johnson", subjects: 4, rating: 4.9, status: "excellent" },
  ]

  const departmentMetrics = [
    { metric: "Student Attendance", value: "92%", trend: "+2%" },
    { metric: "Course Completion", value: "95%", trend: "+5%" },
    { metric: "Placement Rate", value: "88%", trend: "+12%" },
  ]

  const quickActions = [
    {
      label: "Faculty Assignment",
      icon: Users,
      href: "/academics/faculty",
      color: "bg-blue-50 hover:bg-blue-100 text-blue-700",
    },
    {
      label: "Course Planning",
      icon: BookOpen,
      href: "/academics/courses",
      color: "bg-green-50 hover:bg-green-100 text-green-700",
    },
    {
      label: "Performance Review",
      icon: Award,
      href: "/hr/performance",
      color: "bg-purple-50 hover:bg-purple-100 text-purple-700",
    },
    {
      label: "Department Report",
      icon: FileText,
      href: "/reports/department",
      color: "bg-orange-50 hover:bg-orange-100 text-orange-700",
    },
  ]

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">{getWelcomeMessage()}</h1>
          <p className="text-muted-foreground mt-1">Oversee department operations and faculty management.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2 bg-transparent">
            <Users className="h-4 w-4" />
            Faculty Assignment
          </Button>
          <Button variant="outline" className="gap-2 bg-transparent">
            <FileText className="h-4 w-4" />
            Department Report
          </Button>
        </div>
      </div>

      {/* HOD Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {hodStats.map((stat, index) => (
          <Card key={index}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                  <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
                </div>
                <stat.icon className={`h-8 w-8 ${stat.color}`} />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Faculty Performance */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Faculty Performance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {facultyPerformance.map((faculty, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <div>
                    <p className="font-medium">{faculty.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {faculty.subjects} subjects • Rating: {faculty.rating}
                    </p>
                  </div>
                  <Badge variant={faculty.status === "excellent" ? "default" : "secondary"}>{faculty.status}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Department Metrics */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Department Metrics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {departmentMetrics.map((metric, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <div>
                    <p className="font-medium">{metric.metric}</p>
                    <p className="text-sm text-muted-foreground">Current performance</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-green-600">{metric.value}</p>
                    <p className="text-sm text-green-600">{metric.trend}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Department Management</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {quickActions.map((action, index) => (
              <Button key={index} variant="outline" className={`h-20 flex-col gap-2 ${action.color}`}>
                <action.icon className="h-6 w-6" />
                <span className="text-sm">{action.label}</span>
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
