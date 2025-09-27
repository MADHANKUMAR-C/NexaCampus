"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { AlertTriangle, Search, Eye, MessageSquare, CheckCircle, Clock } from "lucide-react"
import { format } from "date-fns"

export default function HostelGrievancesPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [priorityFilter, setPriorityFilter] = useState("all")

  const grievances = [
    {
      id: "GRV001",
      studentName: "Alice Johnson",
      studentId: "CSE2021001",
      roomNumber: "A101",
      category: "Maintenance",
      subject: "AC not working properly",
      description:
        "The air conditioning unit in room A101 has been making loud noises and not cooling effectively for the past 3 days.",
      priority: "high",
      status: "in_progress",
      submittedDate: new Date("2024-02-10"),
      assignedTo: "Maintenance Team",
      expectedResolution: new Date("2024-02-15"),
      updates: [
        { date: "2024-02-11", message: "Complaint received and assigned to maintenance team" },
        { date: "2024-02-12", message: "Technician visited and identified the issue" },
      ],
    },
    {
      id: "GRV002",
      studentName: "Bob Smith",
      studentId: "CSE2021002",
      roomNumber: "A102",
      category: "Cleanliness",
      subject: "Bathroom cleaning issues",
      description: "The common bathroom on floor 1 is not being cleaned regularly. There are hygiene concerns.",
      priority: "medium",
      status: "pending",
      submittedDate: new Date("2024-02-12"),
      assignedTo: "Housekeeping",
      expectedResolution: new Date("2024-02-16"),
      updates: [{ date: "2024-02-12", message: "Complaint logged and forwarded to housekeeping supervisor" }],
    },
    {
      id: "GRV003",
      studentName: "Carol Davis",
      studentId: "CSE2021003",
      roomNumber: "A103",
      category: "Security",
      subject: "Main gate security concern",
      description:
        "Unauthorized persons were seen entering the hostel premises late at night. Security needs to be tightened.",
      priority: "high",
      status: "resolved",
      submittedDate: new Date("2024-02-08"),
      assignedTo: "Security Team",
      expectedResolution: new Date("2024-02-10"),
      updates: [
        { date: "2024-02-08", message: "Security complaint received" },
        { date: "2024-02-09", message: "Additional security personnel deployed" },
        { date: "2024-02-10", message: "Issue resolved with enhanced security measures" },
      ],
    },
    {
      id: "GRV004",
      studentName: "David Wilson",
      studentId: "CSE2021004",
      roomNumber: "B201",
      category: "Facilities",
      subject: "WiFi connectivity issues",
      description: "Internet connection is very slow and frequently disconnects in Block B, affecting online classes.",
      priority: "medium",
      status: "escalated",
      submittedDate: new Date("2024-02-11"),
      assignedTo: "IT Team",
      expectedResolution: new Date("2024-02-18"),
      updates: [
        { date: "2024-02-11", message: "WiFi complaint received" },
        { date: "2024-02-13", message: "Issue escalated to senior IT team" },
      ],
    },
  ]

  const getStatusColor = (status: string) => {
    const colors = {
      pending: "bg-yellow-100 text-yellow-800",
      in_progress: "bg-blue-100 text-blue-800",
      resolved: "bg-green-100 text-green-800",
      escalated: "bg-red-100 text-red-800",
      closed: "bg-gray-100 text-gray-800",
    }
    return colors[status as keyof typeof colors] || "bg-gray-100 text-gray-800"
  }

  const getPriorityColor = (priority: string) => {
    const colors = {
      high: "bg-red-100 text-red-800",
      medium: "bg-yellow-100 text-yellow-800",
      low: "bg-green-100 text-green-800",
    }
    return colors[priority as keyof typeof colors] || "bg-gray-100 text-gray-800"
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "resolved":
        return <CheckCircle className="h-4 w-4" />
      case "escalated":
        return <AlertTriangle className="h-4 w-4" />
      case "in_progress":
        return <Clock className="h-4 w-4" />
      default:
        return <MessageSquare className="h-4 w-4" />
    }
  }

  const filteredGrievances = grievances.filter((grievance) => {
    const matchesSearch =
      grievance.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      grievance.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
      grievance.id.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || grievance.status === statusFilter
    const matchesPriority = priorityFilter === "all" || grievance.priority === priorityFilter
    return matchesSearch && matchesStatus && matchesPriority
  })

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Hostel Grievances</h1>
            <p className="text-muted-foreground mt-1">Manage student complaints and grievances.</p>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-primary">{grievances.length}</div>
              <p className="text-xs text-muted-foreground">Total Grievances</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-yellow-600">
                {grievances.filter((g) => g.status === "pending").length}
              </div>
              <p className="text-xs text-muted-foreground">Pending</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-blue-600">
                {grievances.filter((g) => g.status === "in_progress").length}
              </div>
              <p className="text-xs text-muted-foreground">In Progress</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-green-600">
                {grievances.filter((g) => g.status === "resolved").length}
              </div>
              <p className="text-xs text-muted-foreground">Resolved</p>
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
                  placeholder="Search grievances..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="in_progress">In Progress</SelectItem>
                  <SelectItem value="resolved">Resolved</SelectItem>
                  <SelectItem value="escalated">Escalated</SelectItem>
                </SelectContent>
              </Select>
              <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Priority" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Priority</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="low">Low</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Grievances Table */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5" />
              Grievances ({filteredGrievances.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Grievance Details</TableHead>
                  <TableHead>Student Info</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Priority</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Assigned To</TableHead>
                  <TableHead>Expected Resolution</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredGrievances.map((grievance) => (
                  <TableRow key={grievance.id}>
                    <TableCell>
                      <div>
                        <div className="font-medium">{grievance.subject}</div>
                        <div className="text-sm text-muted-foreground">{grievance.id}</div>
                        <div className="text-sm text-muted-foreground">
                          {format(grievance.submittedDate, "MMM d, yyyy")}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">{grievance.studentName}</div>
                        <div className="text-sm text-muted-foreground">{grievance.studentId}</div>
                        <div className="text-sm text-muted-foreground">Room: {grievance.roomNumber}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{grievance.category}</Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary" className={getPriorityColor(grievance.priority)}>
                        {grievance.priority}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary" className={getStatusColor(grievance.status)}>
                        <div className="flex items-center gap-1">
                          {getStatusIcon(grievance.status)}
                          {grievance.status.replace("_", " ")}
                        </div>
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">{grievance.assignedTo}</div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">{format(grievance.expectedResolution, "MMM d, yyyy")}</div>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-1">
                        <Button variant="outline" size="sm" title="View Details">
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button variant="outline" size="sm" title="Add Update">
                          <MessageSquare className="h-3 w-3" />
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
    </DashboardLayout>
  )
}
