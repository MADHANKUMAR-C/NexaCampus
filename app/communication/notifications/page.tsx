import { Suspense } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Search, Bell, Send, Users, Calendar, Filter } from "lucide-react"

// Mock data for notifications
const notifications = [
  {
    id: "N001",
    title: "Exam Schedule Released",
    message:
      "Mid-semester examination schedule has been published. Please check your respective department notice boards.",
    type: "academic",
    priority: "high",
    recipients: 1250,
    targetAudience: "All Students",
    sentDate: "2024-02-15",
    sentTime: "10:30 AM",
    status: "sent",
    readCount: 980,
    createdBy: "Academic Office",
  },
  {
    id: "N002",
    title: "Fee Payment Reminder",
    message: "Semester fee payment due date is approaching. Please clear your dues before the deadline.",
    type: "finance",
    priority: "medium",
    recipients: 890,
    targetAudience: "Students with Pending Fees",
    sentDate: "2024-02-14",
    sentTime: "02:15 PM",
    status: "sent",
    readCount: 567,
    createdBy: "Finance Office",
  },
  {
    id: "N003",
    title: "Library New Books",
    message: "New collection of technical books has been added to the library. Visit to explore the latest titles.",
    type: "library",
    priority: "low",
    recipients: 2100,
    targetAudience: "All Users",
    sentDate: "2024-02-13",
    sentTime: "11:45 AM",
    status: "sent",
    readCount: 1456,
    createdBy: "Library",
  },
  {
    id: "N004",
    title: "Hostel Maintenance Notice",
    message: "Scheduled maintenance work will be conducted in hostel blocks A and B this weekend.",
    type: "hostel",
    priority: "medium",
    recipients: 450,
    targetAudience: "Hostel Residents",
    sentDate: "2024-02-12",
    sentTime: "04:20 PM",
    status: "sent",
    readCount: 398,
    createdBy: "Hostel Office",
  },
  {
    id: "N005",
    title: "Transport Route Change",
    message: "Due to road construction, Route 3 will have a temporary diversion starting next week.",
    type: "transport",
    priority: "high",
    recipients: 320,
    targetAudience: "Route 3 Students",
    sentDate: "2024-02-11",
    sentTime: "09:00 AM",
    status: "sent",
    readCount: 285,
    createdBy: "Transport Office",
  },
]

const stats = [
  { title: "Total Sent", value: "1,234", icon: Send },
  { title: "Total Recipients", value: "5,678", icon: Users },
  { title: "Read Rate", value: "78%", icon: Bell },
  { title: "This Week", value: "45", icon: Calendar },
]

function NotificationsContent() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Notifications</h1>
          <p className="text-muted-foreground">Send and manage notifications to students and staff</p>
        </div>
        <div className="flex gap-2">
          <Button>
            <Send className="h-4 w-4 mr-2" />
            Send Notification
          </Button>
          <Button variant="outline">Templates</Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Notifications Management */}
      <Card>
        <CardHeader>
          <CardTitle>Notification History</CardTitle>
          <CardDescription>View and manage all sent notifications</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-2 mb-4">
            <div className="relative flex-1">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search notifications by title, type, or content..." className="pl-8" />
            </div>
            <Button variant="outline">
              <Filter className="h-4 w-4 mr-2" />
              Filter
            </Button>
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Notification</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead>Recipients</TableHead>
                <TableHead>Target Audience</TableHead>
                <TableHead>Sent Date</TableHead>
                <TableHead>Read Rate</TableHead>
                <TableHead>Created By</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {notifications.map((notification) => (
                <TableRow key={notification.id}>
                  <TableCell>
                    <div className="max-w-xs">
                      <div className="font-medium">{notification.title}</div>
                      <div className="text-sm text-muted-foreground truncate">{notification.message}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="capitalize">
                      {notification.type}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        notification.priority === "high"
                          ? "destructive"
                          : notification.priority === "medium"
                            ? "default"
                            : "secondary"
                      }
                    >
                      {notification.priority}
                    </Badge>
                  </TableCell>
                  <TableCell>{notification.recipients}</TableCell>
                  <TableCell>{notification.targetAudience}</TableCell>
                  <TableCell>
                    <div className="text-sm">
                      <div>{notification.sentDate}</div>
                      <div className="text-muted-foreground">{notification.sentTime}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">
                      <div className="font-medium">
                        {Math.round((notification.readCount / notification.recipients) * 100)}%
                      </div>
                      <div className="text-muted-foreground">
                        {notification.readCount}/{notification.recipients}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{notification.createdBy}</TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">
                        View
                      </Button>
                      <Button size="sm" variant="ghost">
                        Resend
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}

export default function NotificationsPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <NotificationsContent />
    </Suspense>
  )
}
