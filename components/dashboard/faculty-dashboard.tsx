"use client"
import { useAuth } from "@/components/auth/auth-provider"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Users, BookOpen, Calendar, FileText, Clock, CheckCircle } from "lucide-react"

export function FacultyDashboard() {
  const { user } = useAuth()

  const getWelcomeMessage = () => {
    const hour = new Date().getHours()
    const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening"
    return `${greeting}, ${user?.name}!`
  }

  const facultyStats = [
    { title: "My Subjects", value: "4", icon: BookOpen, color: "text-blue-600" },
    { title: "Total Students", value: "180", icon: Users, color: "text-green-600" },
    { title: "Classes Today", value: "3", icon: Calendar, color: "text-orange-600" },
    { title: "Pending Marks", value: "12", icon: FileText, color: "text-red-600" },
  ]

  const todaySchedule = [
    { subject: "Data Structures", time: "9:00 AM", room: "CS-101", students: 45 },
    { subject: "Database Systems", time: "11:00 AM", room: "CS-102", students: 40 },
    { subject: "Web Technologies", time: "2:00 PM", room: "CS-103", students: 38 },
  ]

  const pendingTasks = [
    { task: "Upload marks for Mid-term exam", subject: "Data Structures", deadline: "Today" },
    { task: "Submit lesson plan", subject: "Database Systems", deadline: "Tomorrow" },
    { task: "Review assignment submissions", subject: "Web Technologies", deadline: "Feb 20" },
  ]

  const quickActions = [
    {
      label: "Mark Attendance",
      icon: Users,
      href: "/attendance/mark",
      color: "bg-blue-50 hover:bg-blue-100 text-blue-700",
    },
    {
      label: "Enter Marks",
      icon: FileText,
      href: "/exams/marks",
      color: "bg-green-50 hover:bg-green-100 text-green-700",
    },
    {
      label: "Upload Materials",
      icon: BookOpen,
      href: "/academics/materials",
      color: "bg-purple-50 hover:bg-purple-100 text-purple-700",
    },
    {
      label: "View Timetable",
      icon: Calendar,
      href: "/academics/timetable",
      color: "bg-orange-50 hover:bg-orange-100 text-orange-700",
    },
  ]

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">{getWelcomeMessage()}</h1>
          <p className="text-muted-foreground mt-1">Manage your classes and student progress effectively.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2 bg-transparent">
            <Users className="h-4 w-4" />
            Mark Attendance
          </Button>
          <Button variant="outline" className="gap-2 bg-transparent">
            <FileText className="h-4 w-4" />
            Enter Marks
          </Button>
        </div>
      </div>

      {/* Faculty Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {facultyStats.map((stat, index) => (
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
        {/* Today's Schedule */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Today's Schedule
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {todaySchedule.map((schedule, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <div>
                    <p className="font-medium">{schedule.subject}</p>
                    <p className="text-sm text-muted-foreground">
                      {schedule.time} • {schedule.room}
                    </p>
                  </div>
                  <Badge variant="outline">{schedule.students} students</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Pending Tasks */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5" />
              Pending Tasks
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {pendingTasks.map((task, index) => (
                <div key={index} className="flex items-start justify-between p-3 bg-muted/50 rounded-lg">
                  <div className="flex-1">
                    <p className="font-medium">{task.task}</p>
                    <p className="text-sm text-muted-foreground">{task.subject}</p>
                  </div>
                  <Badge variant={task.deadline === "Today" ? "destructive" : "secondary"}>{task.deadline}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Faculty Actions</CardTitle>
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
