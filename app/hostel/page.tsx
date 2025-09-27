"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Building, Users, Bed, Utensils, Search, Plus, Eye } from "lucide-react"
import { mockHostelBlocks, mockHostelRooms, mockMessMenu } from "@/lib/mock-data"

export default function HostelPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedBlock, setSelectedBlock] = useState("all")

  const filteredRooms = mockHostelRooms.filter((room) => {
    const matchesSearch = room.roomNumber.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesBlock = selectedBlock === "all" || room.blockId === selectedBlock
    return matchesSearch && matchesBlock
  })

  const totalCapacity = mockHostelBlocks.reduce((sum, block) => sum + block.totalRooms * 2, 0)
  const totalOccupied = mockHostelBlocks.reduce((sum, block) => sum + block.occupiedRooms, 0)
  const occupancyRate = Math.round((totalOccupied / totalCapacity) * 100)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Hostel Management</h1>
          <p className="text-muted-foreground">Manage hostel blocks, rooms, and mess facilities</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          New Allocation
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Blocks</CardTitle>
            <Building className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockHostelBlocks.length}</div>
            <p className="text-xs text-muted-foreground">Active hostel blocks</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Rooms</CardTitle>
            <Bed className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {mockHostelBlocks.reduce((sum, block) => sum + block.totalRooms, 0)}
            </div>
            <p className="text-xs text-muted-foreground">Across all blocks</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Occupancy Rate</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{occupancyRate}%</div>
            <p className="text-xs text-muted-foreground">
              {totalOccupied} of {totalCapacity} occupied
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Mess Capacity</CardTitle>
            <Utensils className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {mockHostelBlocks.reduce((sum, block) => sum + block.messCapacity, 0)}
            </div>
            <p className="text-xs text-muted-foreground">Total dining capacity</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="blocks" className="space-y-4">
        <TabsList>
          <TabsTrigger value="blocks">Hostel Blocks</TabsTrigger>
          <TabsTrigger value="rooms">Room Management</TabsTrigger>
          <TabsTrigger value="mess">Mess Menu</TabsTrigger>
          <TabsTrigger value="applications">Applications</TabsTrigger>
        </TabsList>

        <TabsContent value="blocks" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {mockHostelBlocks.map((block) => (
              <Card key={block.id}>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    {block.name}
                    <Badge variant={block.occupiedRooms / block.totalRooms > 0.8 ? "destructive" : "default"}>
                      {Math.round((block.occupiedRooms / block.totalRooms) * 100)}% Full
                    </Badge>
                  </CardTitle>
                  <CardDescription>Warden: {block.warden}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Total Rooms</p>
                      <p className="font-medium">{block.totalRooms}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Occupied</p>
                      <p className="font-medium">{block.occupiedRooms}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Available</p>
                      <p className="font-medium">{block.totalRooms - block.occupiedRooms}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Mess Capacity</p>
                      <p className="font-medium">{block.messCapacity}</p>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">Facilities</p>
                    <div className="flex flex-wrap gap-1">
                      {block.facilities.map((facility) => (
                        <Badge key={facility} variant="outline" className="text-xs">
                          {facility}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <Button className="w-full bg-transparent" variant="outline">
                    <Eye className="mr-2 h-4 w-4" />
                    View Details
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="rooms" className="space-y-4">
          <div className="flex items-center space-x-2">
            <div className="relative flex-1">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search rooms..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-8"
              />
            </div>
            <Select value={selectedBlock} onValueChange={setSelectedBlock}>
              <SelectTrigger className="w-[200px]">
                <SelectValue placeholder="Select block" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Blocks</SelectItem>
                {mockHostelBlocks.map((block) => (
                  <SelectItem key={block.id} value={block.id}>
                    {block.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <Card>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Room Number</TableHead>
                  <TableHead>Block</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Capacity</TableHead>
                  <TableHead>Occupancy</TableHead>
                  <TableHead>Rent</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredRooms.map((room) => {
                  const block = mockHostelBlocks.find((b) => b.id === room.blockId)
                  return (
                    <TableRow key={room.id}>
                      <TableCell className="font-medium">{room.roomNumber}</TableCell>
                      <TableCell>{block?.name}</TableCell>
                      <TableCell className="capitalize">{room.type}</TableCell>
                      <TableCell>{room.capacity}</TableCell>
                      <TableCell>
                        {room.occupancy}/{room.capacity}
                      </TableCell>
                      <TableCell>₹{room.monthlyRent.toLocaleString()}</TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            room.status === "available"
                              ? "default"
                              : room.status === "occupied"
                                ? "secondary"
                                : "destructive"
                          }
                        >
                          {room.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>

        <TabsContent value="mess" className="space-y-4">
          <div className="grid gap-4">
            {mockMessMenu.map((menu) => (
              <Card key={menu.id}>
                <CardHeader>
                  <CardTitle className="capitalize">{menu.day}</CardTitle>
                  <CardDescription>Last updated: {menu.lastUpdated.toLocaleDateString()}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    <div>
                      <h4 className="font-medium text-sm text-muted-foreground mb-2">BREAKFAST</h4>
                      <ul className="space-y-1">
                        {menu.breakfast.map((item, index) => (
                          <li key={index} className="text-sm">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-medium text-sm text-muted-foreground mb-2">LUNCH</h4>
                      <ul className="space-y-1">
                        {menu.lunch.map((item, index) => (
                          <li key={index} className="text-sm">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-medium text-sm text-muted-foreground mb-2">SNACKS</h4>
                      <ul className="space-y-1">
                        {menu.snacks.map((item, index) => (
                          <li key={index} className="text-sm">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-medium text-sm text-muted-foreground mb-2">DINNER</h4>
                      <ul className="space-y-1">
                        {menu.dinner.map((item, index) => (
                          <li key={index} className="text-sm">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="applications" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Hostel Applications</CardTitle>
              <CardDescription>Manage student hostel allocation requests</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 text-muted-foreground">
                <Building className="mx-auto h-12 w-12 mb-4" />
                <p>No pending applications</p>
                <p className="text-sm">New applications will appear here</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
