"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { UserPlus, Search, Download, Eye, CheckCircle, XCircle, Clock } from "lucide-react"
import { format } from "date-fns"

export default function AdmissionsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")

  const applications = [
    {
      id: "ADM001",
      name: "Alice Johnson",
      email: "alice.johnson@email.com",
      phone: "+91 9876543210",
      course: "Computer Science Engineering",
      applicationDate: new Date("2024-01-15"),
      status: "pending",
      documents: ["10th Certificate", "12th Certificate", "Transfer Certificate"],
      marks: { physics: 85, chemistry: 88, mathematics: 92 },
      totalMarks: 265,
      percentage: 88.33,
    },
    {
      id: "ADM002",
      name: "Bob Smith",
      email: "bob.smith@email.com",
      phone: "+91 9876543211",
      course: "Mechanical Engineering",
      applicationDate: new Date("2024-01-18"),
      status: "approved",
      documents: ["10th Certificate", "12th Certificate", "Transfer Certificate", "Caste Certificate"],
      marks: { physics: 78, chemistry: 82, mathematics: 85 },
      totalMarks: 245,
      percentage: 81.67,
    },
    {
      id: "ADM003",
      name: "Carol Davis",
      email: "carol.davis@email.com",
      phone: "+91 9876543212",
      course: "Electronics & Communication",
      applicationDate: new Date("2024-01-20"),
      status: "rejected",
      documents: ["10th Certificate", "12th Certificate"],
      marks: { physics: 65, chemistry: 68, mathematics: 70 },
      totalMarks: 203,
      percentage: 67.67,
    },
    {
      id: "ADM004",
      name: "David Wilson",
      email: "david.wilson@email.com",
      phone: "+91 9876543213",
      course: "Civil Engineering",
      applicationDate: new Date("2024-01-22"),
      status: "pending",
      documents: ["10th Certificate", "12th Certificate", "Transfer Certificate"],
      marks: { physics: 90, chemistry: 87, mathematics: 95 },
      totalMarks: 272,
      percentage: 90.67,
    },
  ]

  const getStatusColor = (status: string) => {
    const colors = {
      pending: "bg-yellow-100 text-yellow-800",
      approved: "bg-green-100 text-green-800",
      rejected: "bg-red-100 text-red-800",
    }
    return colors[status as keyof typeof colors] || "bg-gray-100 text-gray-800"
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "approved":
        return <CheckCircle className="h-4 w-4" />
      case "rejected":
        return <XCircle className="h-4 w-4" />
      default:
        return <Clock className="h-4 w-4" />
    }
  }

  const filteredApplications = applications.filter((app) => {
    const matchesSearch =
      app.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.id.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || app.status === statusFilter
    return matchesSearch && matchesStatus
  })

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Admissions Management</h1>
            <p className="text-muted-foreground mt-1">Manage student admission applications and processes.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="gap-2 bg-transparent">
              <Download className="h-4 w-4" />
              Export
            </Button>
            <Button className="gap-2">
              <UserPlus className="h-4 w-4" />
              New Application
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-primary">{applications.length}</div>
              <p className="text-xs text-muted-foreground">Total Applications</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-yellow-600">
                {applications.filter((app) => app.status === "pending").length}
              </div>
              <p className="text-xs text-muted-foreground">Pending Review</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-green-600">
                {applications.filter((app) => app.status === "approved").length}
              </div>
              <p className="text-xs text-muted-foreground">Approved</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-red-600">
                {applications.filter((app) => app.status === "rejected").length}
              </div>
              <p className="text-xs text-muted-foreground">Rejected</p>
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
                  placeholder="Search applications..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="approved">Approved</SelectItem>
                  <SelectItem value="rejected">Rejected</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Applications Table */}
        <Card>
          <CardHeader>
            <CardTitle>Applications ({filteredApplications.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Application ID</TableHead>
                  <TableHead>Student Details</TableHead>
                  <TableHead>Course</TableHead>
                  <TableHead>Academic Score</TableHead>
                  <TableHead>Application Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredApplications.map((application) => (
                  <TableRow key={application.id}>
                    <TableCell className="font-mono">{application.id}</TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">{application.name}</div>
                        <div className="text-sm text-muted-foreground">{application.email}</div>
                        <div className="text-sm text-muted-foreground">{application.phone}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="font-medium">{application.course}</div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">{application.percentage.toFixed(2)}%</div>
                        <div className="text-sm text-muted-foreground">{application.totalMarks}/300</div>
                      </div>
                    </TableCell>
                    <TableCell>{format(application.applicationDate, "MMM d, yyyy")}</TableCell>
                    <TableCell>
                      <Badge variant="secondary" className={getStatusColor(application.status)}>
                        <div className="flex items-center gap-1">
                          {getStatusIcon(application.status)}
                          {application.status}
                        </div>
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-1">
                        <Button variant="outline" size="sm">
                          <Eye className="h-3 w-3" />
                        </Button>
                        {application.status === "pending" && (
                          <>
                            <Button variant="outline" size="sm" className="text-green-600 bg-transparent">
                              <CheckCircle className="h-3 w-3" />
                            </Button>
                            <Button variant="outline" size="sm" className="text-red-600 bg-transparent">
                              <XCircle className="h-3 w-3" />
                            </Button>
                          </>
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
