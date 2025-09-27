"use client"

import { useState, useEffect } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MapPin, Bus, Clock, Users, Navigation, RefreshCw } from "lucide-react"

export default function GPSTrackingPage() {
  const [selectedRoute, setSelectedRoute] = useState("all")
  const [lastUpdated, setLastUpdated] = useState(new Date())

  const busData = [
    {
      id: "1",
      busNo: "KA-01-1234",
      route: "Route A - City Center",
      driver: "John Smith",
      currentLocation: "City Center Mall",
      nextStop: "Bus Stand",
      students: 45,
      capacity: 50,
      speed: 35,
      status: "moving",
      eta: "5 mins",
      coordinates: { lat: 12.9716, lng: 77.5946 },
    },
    {
      id: "2",
      busNo: "KA-01-5678",
      route: "Route B - Suburbs",
      driver: "Jane Doe",
      currentLocation: "Suburb Plaza",
      nextStop: "Residential Area",
      students: 38,
      capacity: 45,
      speed: 0,
      status: "stopped",
      eta: "2 mins",
      coordinates: { lat: 12.9352, lng: 77.6245 },
    },
    {
      id: "3",
      busNo: "KA-01-9012",
      route: "Route C - Industrial Area",
      driver: "Mike Johnson",
      currentLocation: "College Campus",
      nextStop: "Industrial Area",
      students: 42,
      capacity: 50,
      speed: 40,
      status: "moving",
      eta: "8 mins",
      coordinates: { lat: 12.9698, lng: 77.75 },
    },
  ]

  const routes = ["all", "Route A - City Center", "Route B - Suburbs", "Route C - Industrial Area"]

  const filteredBuses = selectedRoute === "all" ? busData : busData.filter((bus) => bus.route === selectedRoute)

  const getStatusColor = (status: string) => {
    switch (status) {
      case "moving":
        return "bg-green-100 text-green-800"
      case "stopped":
        return "bg-yellow-100 text-yellow-800"
      case "maintenance":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const refreshData = () => {
    setLastUpdated(new Date())
    // In real app, this would fetch fresh GPS data
  }

  useEffect(() => {
    // Auto-refresh every 30 seconds
    const interval = setInterval(refreshData, 30000)
    return () => clearInterval(interval)
  }, [])

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">GPS Tracking</h1>
            <p className="text-muted-foreground mt-1">Real-time bus location tracking and monitoring.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={refreshData} className="gap-2 bg-transparent">
              <RefreshCw className="h-4 w-4" />
              Refresh
            </Button>
          </div>
        </div>

        {/* Filters */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <label className="text-sm font-medium">Route:</label>
                <Select value={selectedRoute} onValueChange={setSelectedRoute}>
                  <SelectTrigger className="w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {routes.map((route) => (
                      <SelectItem key={route} value={route}>
                        {route === "all" ? "All Routes" : route}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="text-sm text-muted-foreground">Last updated: {lastUpdated.toLocaleTimeString()}</div>
            </div>
          </CardContent>
        </Card>

        {/* Bus Tracking Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredBuses.map((bus) => (
            <Card key={bus.id}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <Bus className="h-5 w-5" />
                    {bus.busNo}
                  </CardTitle>
                  <Badge variant="secondary" className={getStatusColor(bus.status)}>
                    {bus.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground">Route</p>
                  <p className="font-medium">{bus.route}</p>
                </div>

                <div>
                  <p className="text-sm text-muted-foreground">Driver</p>
                  <p className="font-medium">{bus.driver}</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Students</p>
                    <p className="font-medium flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      {bus.students}/{bus.capacity}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Speed</p>
                    <p className="font-medium">{bus.speed} km/h</p>
                  </div>
                </div>

                <div>
                  <p className="text-sm text-muted-foreground flex items-center gap-1">
                    <MapPin className="h-4 w-4" />
                    Current Location
                  </p>
                  <p className="font-medium">{bus.currentLocation}</p>
                </div>

                <div>
                  <p className="text-sm text-muted-foreground flex items-center gap-1">
                    <Navigation className="h-4 w-4" />
                    Next Stop
                  </p>
                  <p className="font-medium">{bus.nextStop}</p>
                </div>

                <div>
                  <p className="text-sm text-muted-foreground flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    ETA
                  </p>
                  <p className="font-medium">{bus.eta}</p>
                </div>

                <div className="pt-2">
                  <Button variant="outline" className="w-full gap-2 bg-transparent">
                    <MapPin className="h-4 w-4" />
                    View on Map
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredBuses.length === 0 && (
          <Card>
            <CardContent className="py-12 text-center">
              <Bus className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground">No buses found for the selected route.</p>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  )
}
