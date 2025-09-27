"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { DollarSign, Search, Download, Eye, Send, Calculator } from "lucide-react"
import { format } from "date-fns"

export default function PayrollPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [departmentFilter, setDepartmentFilter] = useState("all")
  const [monthFilter, setMonthFilter] = useState("2024-02")

  const payrollRecords = [
    {
      id: "1",
      employeeId: "FAC001",
      employeeName: "Dr. Sarah Johnson",
      department: "Computer Science",
      designation: "Professor",
      basicSalary: 85000,
      allowances: 15000,
      deductions: 8500,
      netSalary: 91500,
      workingDays: 22,
      presentDays: 22,
      overtime: 5,
      overtimePay: 2500,
      status: "processed",
      paymentDate: new Date("2024-02-28"),
    },
    {
      id: "2",
      employeeId: "FAC002",
      employeeName: "Prof. Michael Brown",
      department: "Mathematics",
      designation: "Associate Professor",
      basicSalary: 75000,
      allowances: 12000,
      deductions: 7500,
      netSalary: 79500,
      workingDays: 22,
      presentDays: 21,
      overtime: 2,
      overtimePay: 1000,
      status: "processed",
      paymentDate: new Date("2024-02-28"),
    },
    {
      id: "3",
      employeeId: "FAC003",
      employeeName: "Dr. Emily Davis",
      department: "Physics",
      designation: "Assistant Professor",
      basicSalary: 65000,
      allowances: 10000,
      deductions: 6500,
      netSalary: 68500,
      workingDays: 22,
      presentDays: 20,
      overtime: 0,
      overtimePay: 0,
      status: "pending",
      paymentDate: null,
    },
    {
      id: "4",
      employeeId: "STF001",
      employeeName: "John Wilson",
      department: "Computer Science",
      designation: "Lab Assistant",
      basicSalary: 35000,
      allowances: 5000,
      deductions: 3500,
      netSalary: 36500,
      workingDays: 22,
      presentDays: 19,
      overtime: 8,
      overtimePay: 2000,
      status: "processed",
      paymentDate: new Date("2024-02-28"),
    },
    {
      id: "5",
      employeeId: "STF002",
      employeeName: "Lisa Anderson",
      department: "Library",
      designation: "Librarian",
      basicSalary: 45000,
      allowances: 7000,
      deductions: 4500,
      netSalary: 47500,
      workingDays: 22,
      presentDays: 18,
      overtime: 0,
      overtimePay: 0,
      status: "on_hold",
      paymentDate: null,
    },
  ]

  const getStatusColor = (status: string) => {
    const colors = {
      processed: "bg-green-100 text-green-800",
      pending: "bg-yellow-100 text-yellow-800",
      on_hold: "bg-red-100 text-red-800",
      draft: "bg-blue-100 text-blue-800",
    }
    return colors[status as keyof typeof colors] || "bg-gray-100 text-gray-800"
  }

  const filteredRecords = payrollRecords.filter((record) => {
    const matchesSearch =
      record.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.employeeId.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesDepartment = departmentFilter === "all" || record.department === departmentFilter
    return matchesSearch && matchesDepartment
  })

  const totalPayroll = payrollRecords.reduce((sum, record) => sum + record.netSalary, 0)
  const processedCount = payrollRecords.filter((r) => r.status === "processed").length
  const pendingCount = payrollRecords.filter((r) => r.status === "pending").length
  const totalOvertime = payrollRecords.reduce((sum, record) => sum + record.overtimePay, 0)

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Payroll Management</h1>
            <p className="text-muted-foreground mt-1">Manage employee salaries and payroll processing.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="gap-2 bg-transparent">
              <Download className="h-4 w-4" />
              Export Payroll
            </Button>
            <Button className="gap-2">
              <Calculator className="h-4 w-4" />
              Process Payroll
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-primary">₹{(totalPayroll / 100000).toFixed(1)}L</div>
              <p className="text-xs text-muted-foreground">Total Payroll</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-green-600">{processedCount}</div>
              <p className="text-xs text-muted-foreground">Processed</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-yellow-600">{pendingCount}</div>
              <p className="text-xs text-muted-foreground">Pending</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-blue-600">₹{(totalOvertime / 1000).toFixed(0)}K</div>
              <p className="text-xs text-muted-foreground">Overtime Pay</p>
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
                  placeholder="Search employees..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Department" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Departments</SelectItem>
                  <SelectItem value="Computer Science">Computer Science</SelectItem>
                  <SelectItem value="Mathematics">Mathematics</SelectItem>
                  <SelectItem value="Physics">Physics</SelectItem>
                  <SelectItem value="Library">Library</SelectItem>
                </SelectContent>
              </Select>
              <Select value={monthFilter} onValueChange={setMonthFilter}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="2024-02">Feb 2024</SelectItem>
                  <SelectItem value="2024-01">Jan 2024</SelectItem>
                  <SelectItem value="2023-12">Dec 2023</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Payroll Table */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <DollarSign className="h-5 w-5" />
              Payroll Records - February 2024 ({filteredRecords.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Employee</TableHead>
                  <TableHead>Department</TableHead>
                  <TableHead>Basic Salary</TableHead>
                  <TableHead>Allowances</TableHead>
                  <TableHead>Deductions</TableHead>
                  <TableHead>Overtime</TableHead>
                  <TableHead>Net Salary</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredRecords.map((record) => (
                  <TableRow key={record.id}>
                    <TableCell>
                      <div>
                        <div className="font-medium">{record.employeeName}</div>
                        <div className="text-sm text-muted-foreground">{record.employeeId}</div>
                        <div className="text-sm text-muted-foreground">{record.designation}</div>
                      </div>
                    </TableCell>
                    <TableCell>{record.department}</TableCell>
                    <TableCell>
                      <div className="font-medium">₹{record.basicSalary.toLocaleString()}</div>
                    </TableCell>
                    <TableCell>
                      <div className="text-green-600">+₹{record.allowances.toLocaleString()}</div>
                    </TableCell>
                    <TableCell>
                      <div className="text-red-600">-₹{record.deductions.toLocaleString()}</div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="text-sm">{record.overtime}h</div>
                        <div className="text-sm text-blue-600">₹{record.overtimePay.toLocaleString()}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="font-bold text-lg">₹{record.netSalary.toLocaleString()}</div>
                      <div className="text-xs text-muted-foreground">
                        {record.presentDays}/{record.workingDays} days
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary" className={getStatusColor(record.status)}>
                        {record.status.replace("_", " ")}
                      </Badge>
                      {record.paymentDate && (
                        <div className="text-xs text-muted-foreground mt-1">
                          Paid: {format(record.paymentDate, "MMM d")}
                        </div>
                      )}
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-1">
                        <Button variant="outline" size="sm" title="View Payslip">
                          <Eye className="h-3 w-3" />
                        </Button>
                        {record.status === "processed" && (
                          <Button
                            variant="outline"
                            size="sm"
                            title="Send Payslip"
                            className="text-blue-600 bg-transparent"
                          >
                            <Send className="h-3 w-3" />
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
