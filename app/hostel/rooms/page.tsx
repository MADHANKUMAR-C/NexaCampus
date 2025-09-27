"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Building, Search, Plus, Edit, Users, Bed, Wifi, AirVent } from "lucide-react"

export default function HostelRoomsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [blockFilter, setBlockFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")

  const rooms = [
    {
      id: "1",
      roomNumber: "A101",
      block: "Block A",
      floor: 1,
      type: "Double Sharing",
      capacity: 2,
      occupied: 2,
      status: "occupied",
      amenities: ["AC", "WiFi", "Attached Bathroom"],
      rent: 8000,
      students: ["Alice Johnson", "Carol Davis"],
      lastMaintenance: "2024-01-15",
    },
    {
      id: "2",
      roomNumber: "A102",
      block: "Block A",
      floor: 1,
      type: "Single",
      capacity: 1,
      occupied: 1,
      status: "occupied",
      amenities: ["AC", "WiFi", "Attached Bathroom"],
      rent: 12000,
      students: ["Bob Smith"],
      lastMaintenance: "2024-01-10",
    },
    {
      id: "3",
      roomNumber: "A103",
      block: "Block A",
      floor: 1,
      type: "Triple Sharing",
      capacity: 3,
      occupied: 1,
      status: "partially_occupied",
      amenities: ["Fan", "WiFi", "Common Bathroom"],
      rent: 6000,
      students: ["David Wilson"],
      lastMaintenance: "2024-01-20",
    },
    {
      id: "4",
      roomNumber: "B201",
      block: "Block B",
      floor: 2,
      type: "Double Sharing",
      capacity: 2,
      occupied: 0,
      status: "vacant",
      amenities: ["AC", "WiFi", "Attached Bathroom"],
      rent: 8000,
      students: [],
      lastMaintenance: "2024-02-01",
    },
    {
      id: "5",
      roomNumber: "B202",
      block: "Block B",
      floor: 2,
      type: "Double Sharing",
      capacity: 2,
      occupied: 0,
      status: "maintenance",
      amenities: ["AC", "WiFi", "Attached Bathroom"],
      rent: 8000,
      students: [],
      lastMaintenance: "2024-02-10",
    },
  ]

  const getStatusColor = (status: string) => {
    const colors = {
      occupied: "bg-red-100 text-red-800",
      partially_occupied: "bg-yellow-100 text-yellow-800",
      vacant: "bg-green-100 text-green-800",
      maintenance: "bg-blue-100 text-blue-800",
    }
    return colors[status as keyof typeof colors] || "bg-gray-100 text-gray-800"
  }

  const getAmenityIcon = (amenity: string) => {
    switch (amenity.toLowerCase()) {
      case "ac":
        return <AirVent className="h-3 w-3" />
      case "wifi":
        return <Wifi className="h-3 w-3" />
      default:
        return <Bed className="h-3 w-3" />
    }
  }

  const filteredRooms = rooms.filter((room) => {
    const matchesSearch = room.roomNumber.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesBlock = blockFilter === "all" || room.block === blockFilter
    const matchesStatus = statusFilter === "all" || room.status === statusFilter
    return matchesSearch && matchesBlock && matchesStatus
  })

  const totalRooms = rooms.length
  const occupiedRooms = rooms.filter((r) => r.status === "occupied").length
  const vacantRooms = rooms.filter((r) => r.status === "vacant").length
  const occupancyRate = Math.round((occupiedRooms / totalRooms) * 100)

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Room Management</h1>
            <p className="text-muted-foreground mt-1">Manage hostel rooms and occupancy.</p>
          </div>
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Add Room
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-primary">{totalRooms}</div>
              <p className="text-xs text-muted-foreground">Total Rooms</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-red-600">{occupiedRooms}</div>
              <p className="text-xs text-muted-foreground">Occupied</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-green-600">{vacantRooms}</div>
              <p className="text-xs text-muted-foreground">Vacant</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-blue-600">{occupancyRate}%</div>
              <p className="text-xs text-muted-foreground">Occupancy Rate</p>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex gap-4">
              <div className="relative flex-1 max-w-sm">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search rooms..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={blockFilter} onValueChange={setBlockFilter}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Block" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Blocks</SelectItem>
                  <SelectItem value="Block A">Block A</SelectItem>
                  <SelectItem value="Block B">Block B</SelectItem>
                  <SelectItem value="Block C">Block C</SelectItem>
                </SelectContent>
              </Select>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="occupied">Occupied</SelectItem>
                  <SelectItem value="vacant">Vacant</SelectItem>
                  <SelectItem value="partially_occupied">Partial</SelectItem>
                  <SelectItem value="maintenance">Maintenance</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Rooms Table */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Building className="h-5 w-5" />
              Hostel Rooms ({filteredRooms.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Room Details</TableHead>
                  <TableHead>Type & Capacity</TableHead>
                  <TableHead>Occupancy</TableHead>
                  <TableHead>Amenities</TableHead>
                  <TableHead>Rent</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredRooms.map((room) => (
                  <TableRow key={room.id}>
                    <TableCell>
                      <div>
                        <div className="font-medium">{room.roomNumber}</div>
                        <div className="text-sm text-muted-foreground">{room.block}</div>
                        <div className="text-sm text-muted-foreground">Floor {room.floor}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">{room.type}</div>
                        <div className="text-sm text-muted-foreground">
                          Capacity: {room.capacity} {room.capacity === 1 ? "person" : "people"}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium flex items-center gap-1">
                          <Users className="h-4 w-4" />
                          {room.occupied}/{room.capacity}
                        </div>
                        {room.students.length > 0 && (
                          <div className="text-sm text-muted-foreground">
                            {room.students.slice(0, 2).join(", ")}
                            {room.students.length > 2 && ` +${room.students.length - 2} more`}
                          </div>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-wrap gap-1">
                        {room.amenities.slice(0, 3).map((amenity, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            <div className="flex items-center gap-1">
                              {getAmenityIcon(amenity)}
                              {amenity}
                            </div>
                          </Badge>
                        ))}
                        {room.amenities.length > 3 && (
                          <Badge variant="outline" className="text-xs">
                            +{room.amenities.length - 3}
                          </Badge>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="font-bold">₹{room.rent.toLocaleString()}</div>
                      <div className="text-xs text-muted-foreground">per month</div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary" className={getStatusColor(room.status)}>
                        {room.status.replace("_", " ")}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-1">
                        <Button variant="outline" size="sm">
                          <Edit className="h-3 w-3" />
                        </Button>
                        {room.status === "vacant" && (
                          <Button variant="outline" size="sm" className="text-green-600 bg-transparent">
                            <Users className="h-3 w-3" />
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
