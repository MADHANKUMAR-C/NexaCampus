"use client"
import { useAuth } from "@/components/auth/auth-provider"
import { mockTransportStats, mockRouteStatus, mockPendingApplications, mockMaintenanceAlerts } from "@/lib/mock-data"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Bus, Users, MapPin, DollarSign, AlertTriangle } from "lucide-react"

export function TransportOfficerDashboard() {
  const { user } = useAuth()

  const getWelcomeMessage = () => {
    const hour = new Date().getHours()
    const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening"
    return `${greeting}, ${user?.name}!`
  }

  const transportStats = mockTransportStats
  const routeStatus = mockRouteStatus
  const pendingApplications = mockPendingApplications
  const maintenanceAlerts = mockMaintenanceAlerts

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">{getWelcomeMessage()}</h1>
          <p className="text-muted-foreground mt-1">Manage transportation services and student commute.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2 bg-transparent">
            <Bus className="h-4 w-4" />
            Manage Routes
          </Button>
          <Button variant="outline" className="gap-2 bg-transparent">
            <MapPin className="h-4 w-4" />
            GPS Tracking
          </Button>
        </div>
      </div>

      {/* Transport Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {transportStats.map((stat, index) => {
          const IconComponent = {
            Bus: Bus,
            Users: Users,
            MapPin: MapPin,
            DollarSign: DollarSign,
          }[stat.icon as string]

          return (
            <Card key={index}>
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
        {/* Route Status */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bus className="h-5 w-5" />
              Route Status
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {routeStatus.map((route, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <div>
                    <p className="font-medium">{route.route}</p>
                    <p className="text-sm text-muted-foreground">
                      {route.driver} • {route.busNo} • {route.students} students
                    </p>
                  </div>
                  <Badge variant={route.status === "active" ? "default" : "destructive"}>{route.status}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Pending Applications */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Pending Applications
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {pendingApplications.map((application, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <div>
                    <p className="font-medium">{application.student}</p>
                    <p className="text-sm text-muted-foreground">
                      {application.route} • {application.stop}
                    </p>
                  </div>
                  <Badge variant={application.status === "approved" ? "default" : "secondary"}>
                    {application.status}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Maintenance Alerts */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5" />
            Maintenance Alerts
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {maintenanceAlerts.map((alert, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                <div>
                  <p className="font-medium">{alert.busNo}</p>
                  <p className="text-sm text-muted-foreground">
                    {alert.issue} • Due: {alert.dueDate}
                  </p>
                </div>
                <Badge
                  variant={
                    alert.priority === "high" ? "destructive" : alert.priority === "medium" ? "secondary" : "outline"
                  }
                >
                  {alert.priority}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Transport Management</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              {
                label: "Manage Routes",
                icon: Bus,
                href: "/transport/routes",
                color: "bg-blue-50 hover:bg-blue-100 text-blue-700",
              },
              {
                label: "Student Allocation",
                icon: Users,
                href: "/transport/allocation",
                color: "bg-green-50 hover:bg-green-100 text-green-700",
              },
              {
                label: "Fee Collection",
                icon: DollarSign,
                href: "/transport/fees",
                color: "bg-purple-50 hover:bg-purple-100 text-purple-700",
              },
              {
                label: "GPS Tracking",
                icon: MapPin,
                href: "/transport/tracking",
                color: "bg-orange-50 hover:bg-orange-100 text-orange-700",
              },
            ].map((action, index) => (
              <Button key={index} variant="outline" className={`h-20 flex-col gap-2 ${action.color}`}>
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
