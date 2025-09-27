"use client"
import { useAuth } from "@/components/auth/auth-provider"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Bus, MapPin, Users, Plus, Edit, Trash2 } from "lucide-react"

export default function TransportRoutesPage() {
  const { user } = useAuth()

  if (user?.role !== "transport") {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <p className="text-muted-foreground">Access denied. This page is only for Transport officers.</p>
        </div>
      </DashboardLayout>
    )
  }

  const routes = [
    {
      id: "1",
      name: "Route A - City Center",
      driver: "John Smith",
      busNo: "KA-01-1234",
      students: 45,
      capacity: 50,
      status: "active",
      stops: ["Main Gate", "City Center Mall", "Bus Stand", "Railway Station"],
    },
    {
      id: "2",
      name: "Route B - Suburbs",
      driver: "Jane Doe",
      busNo: "KA-01-5678",
      students: 38,
      capacity: 45,
      status: "active",
      stops: ["Main Gate", "Suburb Plaza", "Residential Area", "Tech Park"],
    },
    {
      id: "3",
      name: "Route C - Industrial Area",
      driver: "Mike Johnson",
      busNo: "KA-01-9012",
      students: 42,
      capacity: 50,
      status: "maintenance",
      stops: ["Main Gate", "Industrial Area", "Factory Zone", "IT Hub"],
    },
  ]

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Transport Routes</h1>
            <p className="text-muted-foreground mt-1">Manage bus routes and transportation services.</p>
          </div>
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Add New Route
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Add Route Form */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Plus className="h-5 w-5" />
                Add New Route
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="route-name">Route Name</Label>
                <Input id="route-name" placeholder="Route D - New Area" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="driver-name">Driver Name</Label>
                <Input id="driver-name" placeholder="Driver Name" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="bus-number">Bus Number</Label>
                <Input id="bus-number" placeholder="KA-01-XXXX" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="capacity">Capacity</Label>
                <Input id="capacity" type="number" placeholder="50" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="stops">Bus Stops (comma separated)</Label>
                <Input id="stops" placeholder="Stop 1, Stop 2, Stop 3" />
              </div>

              <Button className="w-full">Add Route</Button>
            </CardContent>
          </Card>

          {/* Routes List */}
          <div className="lg:col-span-2 space-y-4">
            {routes.map((route) => (
              <Card key={route.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                      <Bus className="h-5 w-5" />
                      {route.name}
                    </CardTitle>
                    <div className="flex items-center gap-2">
                      <Badge variant={route.status === "active" ? "default" : "destructive"}>{route.status}</Badge>
                      <Button variant="outline" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="outline" size="sm">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Driver</p>
                      <p className="font-medium">{route.driver}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Bus Number</p>
                      <p className="font-medium">{route.busNo}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Students</p>
                      <p className="font-medium flex items-center gap-1">
                        <Users className="h-4 w-4" />
                        {route.students}/{route.capacity}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Occupancy</p>
                      <p className="font-medium">{Math.round((route.students / route.capacity) * 100)}%</p>
                    </div>
                  </div>

                  <div>
                    <p className="text-sm text-muted-foreground mb-2 flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      Bus Stops
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {route.stops.map((stop, index) => (
                        <Badge key={index} variant="outline">
                          {stop}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
