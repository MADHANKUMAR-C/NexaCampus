"use client"
import { useAuth } from "@/components/auth/auth-provider"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Building, Users, AlertTriangle, Utensils, DollarSign } from "lucide-react"

export function WardenDashboard() {
  const { user } = useAuth()

  const getWelcomeMessage = () => {
    const hour = new Date().getHours()
    const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening"
    return `${greeting}, ${user?.name}!`
  }

  const wardenStats = [
    { title: "Total Rooms", value: "120", icon: Building, color: "text-blue-600" },
    { title: "Occupied Rooms", value: "102", icon: Users, color: "text-green-600" },
    { title: "Pending Grievances", value: "8", icon: AlertTriangle, color: "text-red-600" },
    { title: "Mess Attendance", value: "95%", icon: Utensils, color: "text-purple-600" },
  ]

  const recentGrievances = [
    { student: "John Doe", room: "A-101", issue: "AC not working", status: "pending", time: "2 hours ago" },
    { student: "Jane Smith", room: "B-205", issue: "Water leakage", status: "resolved", time: "1 day ago" },
    { student: "Mike Johnson", room: "C-301", issue: "WiFi connectivity", status: "in-progress", time: "3 hours ago" },
  ]

  const roomAllocations = [
    { student: "Alex Wilson", room: "A-102", block: "Block A", status: "allocated" },
    { student: "Sarah Davis", room: "B-201", block: "Block B", status: "pending" },
    { student: "Tom Brown", room: "C-105", block: "Block C", status: "allocated" },
  ]

  const quickActions = [
    {
      label: "Room Allocation",
      icon: Building,
      href: "/hostel/rooms",
      color: "bg-blue-50 hover:bg-blue-100 text-blue-700",
    },
    {
      label: "Mess Management",
      icon: Utensils,
      href: "/hostel/mess",
      color: "bg-green-50 hover:bg-green-100 text-green-700",
    },
    {
      label: "Grievances",
      icon: AlertTriangle,
      href: "/hostel/grievances",
      color: "bg-red-50 hover:bg-red-100 text-red-700",
    },
    {
      label: "Fee Collection",
      icon: DollarSign,
      href: "/hostel/fees",
      color: "bg-purple-50 hover:bg-purple-100 text-purple-700",
    },
  ]

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">{getWelcomeMessage()}</h1>
          <p className="text-muted-foreground mt-1">Manage hostel operations and student welfare.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2 bg-transparent">
            <Building className="h-4 w-4" />
            Room Allocation
          </Button>
          <Button variant="outline" className="gap-2 bg-transparent">
            <AlertTriangle className="h-4 w-4" />
            View Grievances
          </Button>
        </div>
      </div>

      {/* Warden Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {wardenStats.map((stat, index) => (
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
        {/* Recent Grievances */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5" />
              Recent Grievances
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentGrievances.map((grievance, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <div>
                    <p className="font-medium">
                      {grievance.student} - {grievance.room}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {grievance.issue} • {grievance.time}
                    </p>
                  </div>
                  <Badge
                    variant={
                      grievance.status === "resolved"
                        ? "default"
                        : grievance.status === "in-progress"
                          ? "secondary"
                          : "destructive"
                    }
                  >
                    {grievance.status}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Room Allocations */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Building className="h-5 w-5" />
              Recent Allocations
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {roomAllocations.map((allocation, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <div>
                    <p className="font-medium">{allocation.student}</p>
                    <p className="text-sm text-muted-foreground">
                      {allocation.room} • {allocation.block}
                    </p>
                  </div>
                  <Badge variant={allocation.status === "allocated" ? "default" : "secondary"}>
                    {allocation.status}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Hostel Management</CardTitle>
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
