"use client"
import { useAuth } from "@/components/auth/auth-provider"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, FileText, Users, Award, Clock, CheckCircle } from "lucide-react"

export function ExamCellDashboard() {
  const { user } = useAuth()

  const getWelcomeMessage = () => {
    const hour = new Date().getHours()
    const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening"
    return `${greeting}, ${user?.name}!`
  }

  const examStats = [
    { title: "Scheduled Exams", value: "12", icon: Calendar, color: "text-blue-600" },
    { title: "Hall Tickets", value: "1,250", icon: FileText, color: "text-green-600" },
    { title: "Registrations", value: "1,180", icon: Users, color: "text-purple-600" },
    { title: "Results Published", value: "8", icon: Award, color: "text-orange-600" },
  ]

  const upcomingExams = [
    { subject: "Data Structures", date: "Feb 20, 2024", time: "10:00 AM", venue: "Hall A", registered: 45 },
    { subject: "Database Systems", date: "Feb 22, 2024", time: "2:00 PM", venue: "Hall B", registered: 40 },
    { subject: "Computer Networks", date: "Feb 25, 2024", time: "10:00 AM", venue: "Hall C", registered: 38 },
  ]

  const pendingTasks = [
    { task: "Generate hall tickets for Mid-term", subject: "All Subjects", deadline: "Today", priority: "high" },
    { task: "Publish results for Internal Exam", subject: "CSE Dept", deadline: "Tomorrow", priority: "medium" },
    { task: "Schedule practical exams", subject: "Lab Courses", deadline: "Feb 20", priority: "low" },
  ]

  const quickActions = [
    {
      label: "Schedule Exam",
      icon: Calendar,
      href: "/exams/schedule",
      color: "bg-blue-50 hover:bg-blue-100 text-blue-700",
    },
    {
      label: "Generate Hall Tickets",
      icon: FileText,
      href: "/exams/hall-tickets",
      color: "bg-green-50 hover:bg-green-100 text-green-700",
    },
    {
      label: "Manage Registrations",
      icon: Users,
      href: "/exams/registrations",
      color: "bg-purple-50 hover:bg-purple-100 text-purple-700",
    },
    {
      label: "Publish Results",
      icon: Award,
      href: "/exams/results",
      color: "bg-orange-50 hover:bg-orange-100 text-orange-700",
    },
  ]

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">{getWelcomeMessage()}</h1>
          <p className="text-muted-foreground mt-1">Manage examination processes and student assessments.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2 bg-transparent">
            <Calendar className="h-4 w-4" />
            Schedule Exam
          </Button>
          <Button variant="outline" className="gap-2 bg-transparent">
            <FileText className="h-4 w-4" />
            Generate Hall Tickets
          </Button>
        </div>
      </div>

      {/* Exam Cell Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {examStats.map((stat, index) => (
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
                      {exam.date} at {exam.time} • {exam.venue}
                    </p>
                  </div>
                  <Badge variant="outline">{exam.registered} registered</Badge>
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
                  <div className="flex flex-col items-end gap-1">
                    <Badge variant={task.deadline === "Today" ? "destructive" : "secondary"}>{task.deadline}</Badge>
                    <Badge
                      variant={
                        task.priority === "high" ? "destructive" : task.priority === "medium" ? "secondary" : "outline"
                      }
                    >
                      {task.priority}
                    </Badge>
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
          <CardTitle className="text-lg font-semibold">Examination Management</CardTitle>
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
