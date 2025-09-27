import { Suspense } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Search, Users, Bus, MapPin, Calendar } from "lucide-react"

// Mock data for student transport allocation
const allocations = [
  {
    id: "TA001",
    studentId: "STU001",
    studentName: "John Doe",
    class: "B.Tech CSE - 3rd Year",
    routeId: "R001",
    routeName: "City Center - College",
    busNumber: "KL-07-AB-1234",
    stopName: "Main Market",
    pickupTime: "07:30 AM",
    dropTime: "05:30 PM",
    status: "active",
    allocatedDate: "2024-01-15",
  },
  {
    id: "TA002",
    studentId: "STU002",
    studentName: "Jane Smith",
    class: "B.Tech ECE - 2nd Year",
    routeId: "R002",
    routeName: "Suburb Area - College",
    busNumber: "KL-07-CD-5678",
    stopName: "Shopping Complex",
    pickupTime: "07:45 AM",
    dropTime: "05:45 PM",
    status: "active",
    allocatedDate: "2024-01-10",
  },
  {
    id: "TA003",
    studentId: "STU003",
    studentName: "Mike Johnson",
    class: "B.Tech ME - 4th Year",
    routeId: "R001",
    routeName: "City Center - College",
    busNumber: "KL-07-AB-1234",
    stopName: "Bus Stand",
    pickupTime: "07:30 AM",
    dropTime: "05:30 PM",
    status: "pending",
    allocatedDate: "2024-02-01",
  },
  {
    id: "TA004",
    studentId: "STU004",
    studentName: "Sara```tsx file=\"app/transport/allocation/page.tsx"\
import { Suspense } from "react"\
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"\
import { Button } from "@/components/ui/button"\
import { Input } from "@/components/ui/input"\
import { Badge } from "@/components/ui/badge"\
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"\
import { Search, Users, Bus, MapPin, Calendar } from 'lucide-react'

// Mock data for student transport allocation\
const allocations = [
  {
    id: "TA001",
    studentId: "STU001",
    studentName: "John Doe",
    class: "B.Tech CSE - 3rd Year",
    routeId: "R001",
    routeName: "City Center - College",
    busNumber: "KL-07-AB-1234",
    stopName: "Main Market",
    pickupTime: "07:30 AM",
    dropTime: "05:30 PM",
    status: "active",
    allocatedDate: "2024-01-15",
  },
  {
    id: "TA002",
    studentId: "STU002",
    studentName: "Jane Smith",
    class: "B.Tech ECE - 2nd Year",
    routeId: "R002",
    routeName: "Suburb Area - College",
    busNumber: "KL-07-CD-5678",
    stopName: "Shopping Complex",
    pickupTime: "07:45 AM",
    dropTime: "05:45 PM",
    status: "active",
    allocatedDate: "2024-01-10",
  },
  {
    id: "TA003",
    studentId: "STU003",
    studentName: "Mike Johnson",
    class: "B.Tech ME - 4th Year",
    routeId: "R001",
    routeName: "City Center - College",
    busNumber: "KL-07-AB-1234",
    stopName: "Bus Stand",
    pickupTime: "07:30 AM",
    dropTime: "05:30 PM",
    status: "pending",
    allocatedDate: "2024-02-01",
  },
  {
    id: "TA004",
    studentId: "STU004",
    studentName: "Sarah Wilson",
    class: "B.Tech IT - 1st Year",
    routeId: "R003",
    routeName: "Industrial Area - College",
    busNumber: "KL-07-EF-9012",
    stopName: "Factory Gate",
    pickupTime: "08:00 AM",
    dropTime: "06:00 PM",
    status: "active",
    allocatedDate: "2024-01-20",
  },
  {
    id: "TA005",
    studentId: "STU005",
    studentName: "David Brown",
    class: "B.Tech CSE - 2nd Year",
    routeId: "R002",
    routeName: "Suburb Area - College",
    busNumber: "KL-07-CD-5678",
    stopName: "Residential Complex",
    pickupTime: "07:45 AM",
    dropTime: "05:45 PM",
    status: "inactive",
    allocatedDate: "2024-01-12",
  },
]
\
const stats = [
  { title: "Total Allocations", value: "1,234", icon: Users },
  { title: "Active Routes", value: "15", icon: Bus },
  { title: "Bus Stops", value: "45", icon: MapPin },
  { title: "Pending Requests", value: "23", icon: Calendar },
]
\
function StudentAllocationContent() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Student Allocation</h1>
          <p className="text-muted-foreground">Manage student transport route allocations</p>
        </div>
        <div className="flex gap-2">
          <Button>Allocate Student</Button>
          <Button variant="outline">Bulk Allocation</Button>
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

      {/* Allocation Management */}
      <Card>
        <CardHeader>
          <CardTitle>Transport Allocations</CardTitle>
          <CardDescription>View and manage student transport allocations</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-2 mb-4">
            <div className="relative flex-1">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search by student name, route, or bus number..." className="pl-8" />
            </div>
            <Button variant="outline">Filter by Route</Button>
            <Button variant="outline">Filter by Status</Button>
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Allocation ID</TableHead>
                <TableHead>Student</TableHead>
                <TableHead>Route</TableHead>
                <TableHead>Bus Details</TableHead>
                <TableHead>Stop & Timing</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Allocated Date</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {allocations.map((allocation) => (
                <TableRow key={allocation.id}>
                  <TableCell className="font-medium">{allocation.id}</TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium">{allocation.studentName}</div>
                      <div className="text-sm text-muted-foreground">{allocation.class}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium">{allocation.routeName}</div>
                      <div className="text-sm text-muted-foreground">{allocation.routeId}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium">{allocation.busNumber}</div>
                      <div className="text-sm text-muted-foreground">Bus</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium">{allocation.stopName}</div>
                      <div className="text-sm text-muted-foreground">
                        {allocation.pickupTime} - {allocation.dropTime}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        allocation.status === "active"
                          ? "default"
                          : allocation.status === "inactive"
                          ? "destructive"
                          : "secondary"
                      }
                    >
                      {allocation.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{allocation.allocatedDate}</TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">
                        Edit
                      </Button>
                      <Button size="sm" variant="ghost">
                        View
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
\
export default function StudentAllocationPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <StudentAllocationContent />
    </Suspense>
  )
}\
