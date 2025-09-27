"use client"

import { useMemo } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useDataStore } from "@/lib/data-store"
import { useRealTime } from "@/components/providers/real-time-provider"
import { Clock, User, BookOpen, CreditCard, UserPlus, FileText } from "lucide-react"

export function LiveRecentActivities() {
  const { students, payments, users, libraryBooks } = useDataStore()
  const { lastUpdate } = useRealTime()

  const recentActivities = useMemo(() => {
    const activities = []

    // Recent payments
    const recentPayments = payments
      .sort((a, b) => new Date(b.paymentDate).getTime() - new Date(a.paymentDate).getTime())
      .slice(0, 3)

    recentPayments.forEach((payment) => {
      const student = students.find((s) => s.id === payment.studentId)
      activities.push({
        id: `payment-${payment.id}`,
        type: "payment",
        title: "Payment Received",
        description: `₹${payment.amount.toLocaleString()} from ${student?.personalInfo.firstName || "Student"}`,
        timestamp: new Date(payment.paymentDate),
        icon: CreditCard,
        color: "text-green-600",
        bgColor: "bg-green-50",
      })
    })

    // Recent student additions
    const recentStudents = students
      .sort((a, b) => new Date(b.enrollmentDate).getTime() - new Date(a.enrollmentDate).getTime())
      .slice(0, 2)

    recentStudents.forEach((student) => {
      activities.push({
        id: `student-${student.id}`,
        type: "student",
        title: "New Student Enrolled",
        description: `${student.personalInfo.firstName} ${student.personalInfo.lastName} - ${student.department}`,
        timestamp: new Date(student.enrollmentDate),
        icon: UserPlus,
        color: "text-blue-600",
        bgColor: "bg-blue-50",
      })
    })

    // Recent user additions
    const recentUsers = users
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 2)

    recentUsers.forEach((user) => {
      activities.push({
        id: `user-${user.id}`,
        type: "user",
        title: "New User Added",
        description: `${user.firstName} ${user.lastName} - ${user.role}`,
        timestamp: new Date(user.createdAt),
        icon: User,
        color: "text-purple-600",
        bgColor: "bg-purple-50",
      })
    })

    // Recent book additions
    const recentBooks = libraryBooks
      .sort((a, b) => new Date(b.addedDate).getTime() - new Date(a.addedDate).getTime())
      .slice(0, 2)

    recentBooks.forEach((book) => {
      activities.push({
        id: `book-${book.id}`,
        type: "book",
        title: "New Book Added",
        description: `"${book.title}" by ${book.author}`,
        timestamp: new Date(book.addedDate),
        icon: BookOpen,
        color: "text-indigo-600",
        bgColor: "bg-indigo-50",
      })
    })

    // Sort all activities by timestamp and return top 10
    return activities.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime()).slice(0, 10)
  }, [students, payments, users, libraryBooks])

  const getTimeAgo = (date: Date) => {
    const now = new Date()
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60))

    if (diffInMinutes < 1) return "Just now"
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`
    return `${Math.floor(diffInMinutes / 1440)}d ago`
  }

  const getActivityBadge = (type: string) => {
    const badges = {
      payment: { label: "Payment", variant: "default" as const },
      student: { label: "Student", variant: "secondary" as const },
      user: { label: "User", variant: "outline" as const },
      book: { label: "Library", variant: "secondary" as const },
    }
    return badges[type as keyof typeof badges] || { label: "Activity", variant: "outline" as const }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Clock className="h-5 w-5" />
          Recent Activities
          <Badge variant="outline" className="ml-auto">
            Live
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {recentActivities.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <FileText className="h-8 w-8 mx-auto mb-2 opacity-50" />
              <p>No recent activities</p>
            </div>
          ) : (
            recentActivities.map((activity) => (
              <div
                key={activity.id}
                className="flex items-start gap-4 p-3 rounded-lg hover:bg-muted/50 transition-colors"
              >
                <div className={`p-2 rounded-lg ${activity.bgColor} flex-shrink-0`}>
                  <activity.icon className={`h-4 w-4 ${activity.color}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-medium text-sm">{activity.title}</p>
                    <Badge variant={getActivityBadge(activity.type).variant} className="text-xs">
                      {getActivityBadge(activity.type).label}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground truncate">{activity.description}</p>
                  <p className="text-xs text-muted-foreground mt-1">{getTimeAgo(activity.timestamp)}</p>
                </div>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  )
}
