"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import { DollarSign, Search, Download, Eye, Send, AlertCircle } from "lucide-react"
import { format } from "date-fns"

export default function FeesPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")

  const feeRecords = [
    {
      id: "1",
      studentId: "CSE2021001",
      studentName: "Alice Johnson",
      rollNumber: "21CSE001",
      department: "CSE",
      semester: 3,
      academicYear: "2023-24",
      totalFees: 85000,
      paidAmount: 85000,
      pendingAmount: 0,
      status: "paid",
      dueDate: new Date("2024-01-15"),
      lastPayment: new Date("2024-01-10"),
      paymentMethod: "Online",
    },
    {
      id: "2",
      studentId: "CSE2021002",
      studentName: "Bob Smith",
      rollNumber: "21CSE002",
      department: "CSE",
      semester: 3,
      academicYear: "2023-24",
      totalFees: 85000,
      paidAmount: 50000,
      pendingAmount: 35000,
      status: "partial",
      dueDate: new Date("2024-01-15"),
      lastPayment: new Date("2023-12-20"),
      paymentMethod: "Bank Transfer",
    },
    {
      id: "3",
      studentId: "CSE2021003",
      studentName: "Carol Davis",
      rollNumber: "21CSE003",
      department: "CSE",
      semester: 3,
      academicYear: "2023-24",
      totalFees: 85000,
      paidAmount: 0,
      pendingAmount: 85000,
      status: "pending",
      dueDate: new Date("2024-01-15"),
      lastPayment: null,
      paymentMethod: null,
    },
    {
      id: "4",
      studentId: "CSE2021004",
      studentName: "David Wilson",
      rollNumber: "21CSE004",
      department: "CSE",
      semester: 3,
      academicYear: "2023-24",
      totalFees: 85000,
      paidAmount: 25000,
      pendingAmount: 60000,
      status: "overdue",
      dueDate: new Date("2023-12-15"),
      lastPayment: new Date("2023-11-10"),
      paymentMethod: "Cash",
    },
  ]

  const getStatusColor = (status: string) => {
    const colors = {
      paid: "bg-green-100 text-green-800",
      partial: "bg-yellow-100 text-yellow-800",
      pending: "bg-blue-100 text-blue-800",
      overdue: "bg-red-100 text-red-800",
    }
    return colors[status as keyof typeof colors] || "bg-gray-100 text-gray-800"
  }

  const filteredRecords = feeRecords.filter((record) => {
    const matchesSearch =
      record.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.studentId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.rollNumber.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || record.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const totalCollected = feeRecords.reduce((sum, record) => sum + record.paidAmount, 0)
  const totalPending = feeRecords.reduce((sum, record) => sum + record.pendingAmount, 0)

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Fee Management</h1>
            <p className="text-muted-foreground mt-1">Manage student fees and payment records.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="gap-2 bg-transparent">
              <Download className="h-4 w-4" />
              Export Report
            </Button>
            <Button className="gap-2">
              <Send className="h-4 w-4" />
              Send Reminders
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-green-600">₹{(totalCollected / 100000).toFixed(1)}L</div>
              <p className="text-xs text-muted-foreground">Total Collected</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-red-600">₹{(totalPending / 100000).toFixed(1)}L</div>
              <p className="text-xs text-muted-foreground">Total Pending</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-blue-600">
                {Math.round((totalCollected / (totalCollected + totalPending)) * 100)}%
              </div>
              <p className="text-xs text-muted-foreground">Collection Rate</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-yellow-600">
                {feeRecords.filter((r) => r.status === "overdue").length}
              </div>
              <p className="text-xs text-muted-foreground">Overdue</p>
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
                  <SelectItem value="paid">Paid</SelectItem>
                  <SelectItem value="partial">Partial</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="overdue">Overdue</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Fee Records Table */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <DollarSign className="h-5 w-5" />
              Fee Records ({filteredRecords.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student Details</TableHead>
                  <TableHead>Academic Info</TableHead>
                  <TableHead>Fee Structure</TableHead>
                  <TableHead>Payment Progress</TableHead>
                  <TableHead>Due Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredRecords.map((record) => {
                  const paymentPercentage = Math.round((record.paidAmount / record.totalFees) * 100)
                  return (
                    <TableRow key={record.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium">{record.studentName}</div>
                          <div className="text-sm text-muted-foreground">{record.rollNumber}</div>
                          <div className="text-sm text-muted-foreground">{record.studentId}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">{record.department}</div>
                          <div className="text-sm text-muted-foreground">Semester {record.semester}</div>
                          <div className="text-sm text-muted-foreground">{record.academicYear}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">₹{record.totalFees.toLocaleString()}</div>
                          <div className="text-sm text-green-600">Paid: ₹{record.paidAmount.toLocaleString()}</div>
                          <div className="text-sm text-red-600">Pending: ₹{record.pendingAmount.toLocaleString()}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-2">
                          <Progress value={paymentPercentage} className="h-2" />
                          <div className="text-sm text-muted-foreground">{paymentPercentage}% completed</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">{format(record.dueDate, "MMM d, yyyy")}</div>
                          {record.lastPayment && (
                            <div className="text-sm text-muted-foreground">
                              Last: {format(record.lastPayment, "MMM d, yyyy")}
                            </div>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary" className={getStatusColor(record.status)}>
                          <div className="flex items-center gap-1">
                            {record.status === "overdue" && <AlertCircle className="h-3 w-3" />}
                            {record.status}
                          </div>
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-1">
                          <Button variant="outline" size="sm" title="View Details">
                            <Eye className="h-3 w-3" />
                          </Button>
                          <Button variant="outline" size="sm" title="Send Reminder">
                            <Send className="h-3 w-3" />
                          </Button>
                          <Button variant="outline" size="sm" title="Payment">
                            <DollarSign className="h-3 w-3" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
