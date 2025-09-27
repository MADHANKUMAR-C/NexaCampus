"use client"
import { useAuth } from "@/components/auth/auth-provider"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { User, Calendar, Award, DollarSign, BookOpen, AlertCircle, Bell } from "lucide-react"

export function ParentDashboard() {
  const { user } = useAuth()

  const getWelcomeMessage = () => {
    const hour = new Date().getHours()
    const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening"
    return `${greeting}, ${user?.name}!`
  }

  // Mock child data - in real app, this would be fetched based on parent ID
  const childInfo = {
    name: "John Doe Jr.",
    rollNumber: "CSE2021001",
    class: "3rd Year CSE",
    cgpa: 8.5,
    attendance: 92,
    pendingFees: 15000,
    totalFees: 50000,
  }

  const childStats = [
    { title: "Current CGPA", value: childInfo.cgpa.toString(), icon: Award, color: "text-green-600" },
    { title: "Attendance", value: `${childInfo.attendance}%`, icon: Calendar, color: "text-blue-600" },
    {
      title: "Pending Fees",
      value: `₹${childInfo.pendingFees.toLocaleString()}`,
      icon: DollarSign,
      color: "text-red-600",
    },
    { title: "Books Issued", value: "3", icon: BookOpen, color: "text-purple-600" },
  ]

  const recentResults = [
    { subject: "Data Structures", marks: 85, maxMarks: 100, grade: "A" },
    { subject: "Database Systems", marks: 78, maxMarks: 100, grade: "B+" },
    { subject: "Computer Networks", marks: 92, maxMarks: 100, grade: "A+" },
  ]

  const attendanceData = [
    { subject: "Data Structures", present: 28, total: 30, percentage: 93 },
    { subject: "Database Systems", present: 26, total: 28, percentage: 93 },
    { subject: "Computer Networks", present: 25, total: 27, percentage: 93 },
  ]

  const notifications = [
    { message: "Fee payment due on Feb 25, 2024", type: "fee", time: "2 days ago" },
    { message: "Parent-teacher meeting scheduled", type: "event", time: "1 week ago" },
    { message: "Mid-term results published", type: "result", time: "3 days ago" },
  ]

  const quickActions = [
    {
      label: "Pay Fees",
      icon: DollarSign,
      href: "/finance/pay",
      color: "bg-green-50 hover:bg-green-100 text-green-700",
    },
    {
      label: "View Results",
      icon: Award,
      href: "/exams/results",
      color: "bg-blue-50 hover:bg-blue-100 text-blue-700",
    },
    {
      label: "Attendance Report",
      icon: Calendar,
      href: "/attendance/report",
      color: "bg-purple-50 hover:bg-purple-100 text-purple-700",
    },
    {
      label: "Contact Teacher",
      icon: User,
      href: "/communication/contact",
      color: "bg-orange-50 hover:bg-orange-100 text-orange-700",
    },
  ]

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">{getWelcomeMessage()}</h1>
          <p className="text-muted-foreground mt-1">Monitor your child's academic progress and activities.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2 bg-transparent">
            <DollarSign className="h-4 w-4" />
            Pay Fees
          </Button>
          <Button variant="outline" className="gap-2 bg-transparent">
            <Award className="h-4 w-4" />
            View Results
          </Button>
        </div>
      </div>

      {/* Child Information Card */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="h-5 w-5" />
            Child Information
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Name</p>
              <p className="font-medium">{childInfo.name}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Roll Number</p>
              <p className="font-medium">{childInfo.rollNumber}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Class</p>
              <p className="font-medium">{childInfo.class}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Fee Status</p>
              <Badge variant={childInfo.pendingFees > 0 ? "destructive" : "default"}>
                {childInfo.pendingFees > 0 ? "Pending" : "Paid"}
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Child Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {childStats.map((stat, index) => (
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
        {/* Recent Results */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="h-5 w-5" />
              Recent Results
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentResults.map((result, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <div>
                    <p className="font-medium">{result.subject}</p>
                    <p className="text-sm text-muted-foreground">
                      {result.marks}/{result.maxMarks} marks
                    </p>
                  </div>
                  <Badge variant={result.grade.startsWith("A") ? "default" : "secondary"}>{result.grade}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Attendance Overview */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Attendance Overview
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {attendanceData.map((attendance, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">{attendance.subject}</span>
                    <span className="text-sm text-muted-foreground">
                      {attendance.present}/{attendance.total} ({attendance.percentage}%)
                    </span>
                  </div>
                  <Progress value={attendance.percentage} className="h-2" />
                </div>
              ))}
              <div className="flex items-center gap-2 text-sm text-muted-foreground mt-4">
                <AlertCircle className="h-4 w-4" />
                Overall attendance: {childInfo.attendance}% (Above required 75%)
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Notifications */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="h-5 w-5" />
            Recent Notifications
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {notifications.map((notification, index) => (
              <div key={index} className="flex items-start justify-between p-3 bg-muted/50 rounded-lg">
                <div className="flex-1">
                  <p className="font-medium">{notification.message}</p>
                  <p className="text-sm text-muted-foreground">{notification.time}</p>
                </div>
                <Badge variant="outline" className="capitalize">
                  {notification.type}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Parent Actions</CardTitle>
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
