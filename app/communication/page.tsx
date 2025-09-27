import { Bell, MessageSquare, Users, Calendar } from "lucide-react"

// Mock data for communication overview
const stats = [
  { title: "Total Notifications", value: "1,234", icon: Bell, change: "+12%" },
  { title: "Active Announcements", value: "23", icon: MessageSquare, change: "+5%" },
  { title: "Recipients Reached", value: "5,678", icon: Users, change: "+8%" },
  { title: "This Month", value: "156", icon: Calendar, change: "+15%" },
]

const recentNotifications = [
  {
    id: "N001",
    title: "Exam Schedule Released",
    message: "Mid-semester examination schedule has been published",
    type: "academic",
    recipients: 1250,
    sentDate: "2024-02-15",
    status: "sent",
  },
  {
    id: "N002",
    title: "Fee Payment Reminder",
    message: "Semester fee payment due date is approaching",
    type: "finance",
    recipients: 890,
    sentDate: "2024-02-14",
    status: "sent",
  },
  {
    id: "N003",
    title: "Library New Books",
    message: "New collection of technical books added to library",
    type: "library",
    recipients: 2100,
    sentDate: "2024-02-13",
    status: "sent",
  },```tsx file="app/communication/page.tsx"
import { Suspense } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Bell, MessageSquare, Users, Calendar, TrendingUp, Send } from 'lucide-react'

// Mock data for communication overview
const stats = [
  { title: "Total Notifications", value: "1,234", icon: Bell, change: "+12%" },
  { title: "Active Announcements", value: "23", icon: MessageSquare, change: "+5%" },
  { title: "Recipients Reached", value: "5,678", icon: Users, change: "+8%" },
  { title: "This Month", value: "156", icon: Calendar, change: "+15%" },
]

const recentNotifications = [
  {
    id: "N001",
    title: "Exam Schedule Released",
    message: "Mid-semester examination schedule has been published",
    type: "academic",
    recipients: 1250,
    sentDate: "2024-02-15",
    status: "sent",
  },
  {
    id: "N002",
    title: "Fee Payment Reminder",
    message: "Semester fee payment due date is approaching",
    type: "finance",
    recipients: 890,
    sentDate: "2024-02-14",
    status: "sent",
  },
  {
    id: "N003",
    title: "Library New Books",
    message: "New collection of technical books added to library",
    type: "library",
    recipients: 2100,
    sentDate: "2024-02-13",
    status: "sent",
  },
]

const recentAnnouncements = [
  {
    id: "A001",
    title: "Annual Sports Day",
    content: "Annual sports day will be conducted on March 15th, 2024",
    category: "events",
    priority: "high",
    publishDate: "2024-02-15",
    expiryDate: "2024-03-15",
    status: "active",
  },
  {
    id: "A002",
    title: "Guest Lecture Series",
    content: "Industry experts will conduct guest lectures next week",
    category: "academic",
    priority: "medium",
    publishDate: "2024-02-14",
    expiryDate: "2024-02-28",
    status: "active",
  },
]

function CommunicationOverviewContent() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Communication Center</h1>
          <p className="text-muted-foreground">Manage notifications and announcements across the institution</p>
        </div>
        <div className="flex gap-2">
          <Button>
            <Send className="h-4 w-4 mr-2" />
            Send Notification
          </Button>
          <Button variant="outline">Create Announcement</Button>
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
              <div className="flex items-center text-xs text-muted-foreground">
                <TrendingUp className="h-3 w-3 mr-1" />
                {stat.change} from last month
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Recent Notifications */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="h-5 w-5" />
              Recent Notifications
            </CardTitle>
            <CardDescription>Latest notifications sent to students and staff</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentNotifications.map((notification) => (
                <div key={notification.id} className="flex items-start space-x-3 p-3 border rounded-lg">
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-medium">{notification.title}</h4>
                      <Badge variant="outline" className="text-xs">
                        {notification.type}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{notification.message}</p>
                    <div className="flex items-center text-xs text-muted-foreground">
                      <Users className="h-3 w-3 mr-1" />
                      {notification.recipients} recipients • {notification.sentDate}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4">
              <Button variant="outline" className="w-full bg-transparent">
                View All Notifications
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Recent Announcements */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageSquare className="h-5 w-5" />
              Active Announcements
            </CardTitle>
            <CardDescription>Current announcements visible to users</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentAnnouncements.map((announcement) => (
                <div key={announcement.id} className="flex items-start space-x-3 p-3 border rounded-lg">
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-medium">{announcement.title}</h4>
                      <Badge
                        variant={
                          announcement.priority === "high"
                            ? "destructive"
                            : announcement.priority === "medium"
                            ? "default"
                            : "secondary"
                        }
                      >
                        {announcement.priority}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{announcement.content}</p>
                    <div className="flex items-center text-xs text-muted-foreground">
                      <Calendar className="h-3 w-3 mr-1" />
                      Expires: {announcement.expiryDate}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4">
              <Button variant="outline" className="w-full bg-transparent">
                View All Announcements
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>Common communication tasks</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <Button variant="outline" className="h-20 flex-col bg-transparent">
              <Bell className="h-6 w-6 mb-2" />
              Emergency Alert
            </Button>
            <Button variant="outline" className="h-20 flex-col bg-transparent">
              <Users className="h-6 w-6 mb-2" />
              Bulk Message
            </Button>
            <Button variant="outline" className="h-20 flex-col bg-transparent">
              <Calendar className="h-6 w-6 mb-2" />
              Schedule Announcement
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default function CommunicationPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <CommunicationOverviewContent />
    </Suspense>
  )
}\
