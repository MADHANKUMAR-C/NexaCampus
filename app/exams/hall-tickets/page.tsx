"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { FileText, Search, Download, Eye, Send, Printer } from "lucide-react"
import { format } from "date-fns"

export default function HallTicketsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")

  const hallTickets = [
    {
      id: "HT001",
      studentId: "CSE2021001",
      studentName: "Alice Johnson",
      rollNumber: "21CSE001",
      department: "CSE",
      semester: 3,
      examName: "Mid-Semester Examination",
      examDate: new Date("2024-03-15"),
      subjects: ["Data Structures", "Database Systems", "Computer Networks"],
      venue: "Main Hall A",
      reportingTime: "9:30 AM",
      status: "generated",
      generatedDate: new Date("2024-03-01"),
      downloadCount: 3,
    },
    {
      id: "HT002",
      studentId: "CSE2021002",
      studentName: "Bob Smith",
      rollNumber: "21CSE002",
      department: "CSE",
      semester: 3,
      examName: "Mid-Semester Examination",
      examDate: new Date("2024-03-15"),
      subjects: ["Data Structures", "Database Systems", "Computer Networks"],
      venue: "Main Hall A",
      reportingTime: "9:30 AM",
      status: "sent",
      generatedDate: new Date("2024-03-01"),
      downloadCount: 1,
    },
    {
      id: "HT003",
      studentId: "CSE2021003",
      studentName: "Carol Davis",
      rollNumber: "21CSE003",
      department: "CSE",
      semester: 3,
      examName: "Mid-Semester Examination",
      examDate: new Date("2024-03-15"),
      subjects: ["Data Structures", "Database Systems", "Computer Networks"],
      venue: "Main Hall A",
      reportingTime: "9:30 AM",
      status: "pending",
      generatedDate: null,
      downloadCount: 0,
    },
  ]

  const getStatusColor = (status: string) => {
    const colors = {
      pending: "bg-yellow-100 text-yellow-800",
      generated: "bg-blue-100 text-blue-800",
      sent: "bg-green-100 text-green-800",
    }
    return colors[status as keyof typeof colors] || "bg-gray-100 text-gray-800"
  }

  const filteredTickets = hallTickets.filter((ticket) => {
    const matchesSearch =
      ticket.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ticket.studentId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ticket.rollNumber.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || ticket.status === statusFilter
    return matchesSearch && matchesStatus
  })

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Hall Tickets</h1>
            <p className="text-muted-foreground mt-1">Generate and manage examination hall tickets.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="gap-2 bg-transparent">
              <Download className="h-4 w-4" />
              Bulk Download
            </Button>
            <Button className="gap-2">
              <FileText className="h-4 w-4" />
              Generate All
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-primary">{hallTickets.length}</div>
              <p className="text-xs text-muted-foreground">Total Tickets</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-green-600">
                {hallTickets.filter((t) => t.status === "sent").length}
              </div>
              <p className="text-xs text-muted-foreground">Sent to Students</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-blue-600">
                {hallTickets.filter((t) => t.status === "generated").length}
              </div>
              <p className="text-xs text-muted-foreground">Generated</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-yellow-600">
                {hallTickets.filter((t) => t.status === "pending").length}
              </div>
              <p className="text-xs text-muted-foreground">Pending</p>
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
                  placeholder="Search students..."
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
                  <SelectItem value="generated">Generated</SelectItem>
                  <SelectItem value="sent">Sent</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Hall Tickets Table */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Hall Tickets ({filteredTickets.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student Details</TableHead>
                  <TableHead>Exam Information</TableHead>
                  <TableHead>Subjects</TableHead>
                  <TableHead>Venue & Time</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Downloads</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredTickets.map((ticket) => (
                  <TableRow key={ticket.id}>
                    <TableCell>
                      <div>
                        <div className="font-medium">{ticket.studentName}</div>
                        <div className="text-sm text-muted-foreground">{ticket.rollNumber}</div>
                        <div className="text-sm text-muted-foreground">
                          {ticket.department} - Sem {ticket.semester}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">{ticket.examName}</div>
                        <div className="text-sm text-muted-foreground">{format(ticket.examDate, "MMM d, yyyy")}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        {ticket.subjects.slice(0, 2).map((subject, index) => (
                          <div key={index} className="text-sm">
                            {subject}
                          </div>
                        ))}
                        {ticket.subjects.length > 2 && (
                          <div className="text-xs text-muted-foreground">+{ticket.subjects.length - 2} more</div>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">{ticket.venue}</div>
                        <div className="text-sm text-muted-foreground">Report: {ticket.reportingTime}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary" className={getStatusColor(ticket.status)}>
                        {ticket.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="text-center">
                        <div className="font-medium">{ticket.downloadCount}</div>
                        <div className="text-xs text-muted-foreground">downloads</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-1">
                        <Button variant="outline" size="sm" title="View">
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button variant="outline" size="sm" title="Download">
                          <Download className="h-3 w-3" />
                        </Button>
                        <Button variant="outline" size="sm" title="Send">
                          <Send className="h-3 w-3" />
                        </Button>
                        <Button variant="outline" size="sm" title="Print">
                          <Printer className="h-3 w-3" />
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
