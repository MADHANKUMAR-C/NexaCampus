"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Users, Search, Plus, Edit, Eye, Phone, Mail } from "lucide-react"
import { format } from "date-fns"

export default function EmployeesPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [departmentFilter, setDepartmentFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")

  const employees = [
    {
      id: "EMP001",
      employeeId: "FAC001",
      name: "Dr. Sarah Johnson",
      designation: "Professor",
      department: "Computer Science",
      email: "sarah.johnson@college.edu",
      phone: "+91 9876543210",
      joiningDate: new Date("2018-07-15"),
      salary: 85000,
      status: "active",
      qualification: "Ph.D in Computer Science",
      experience: "12 years",
      address: "123 Faculty Colony, City",
    },
    {
      id: "EMP002",
      employeeId: "FAC002",
      name: "Prof. Michael Brown",
      designation: "Associate Professor",
      department: "Mathematics",
      email: "michael.brown@college.edu",
      phone: "+91 9876543211",
      joiningDate: new Date("2019-08-20"),
      salary: 75000,
      status: "active",
      qualification: "Ph.D in Mathematics",
      experience: "10 years",
      address: "456 Faculty Colony, City",
    },
    {
      id: "EMP003",
      employeeId: "FAC003",
      name: "Dr. Emily Davis",
      designation: "Assistant Professor",
      department: "Physics",
      email: "emily.davis@college.edu",
      phone: "+91 9876543212",
      joiningDate: new Date("2020-01-10"),
      salary: 65000,
      status: "active",
      qualification: "Ph.D in Physics",
      experience: "8 years",
      address: "789 Faculty Colony, City",
    },
    {
      id: "EMP004",
      employeeId: "STF001",
      name: "John Wilson",
      designation: "Lab Assistant",
      department: "Computer Science",
      email: "john.wilson@college.edu",
      phone: "+91 9876543213",
      joiningDate: new Date("2021-03-15"),
      salary: 35000,
      status: "active",
      qualification: "M.Tech in Computer Science",
      experience: "5 years",
      address: "321 Staff Quarters, City",
    },
    {
      id: "EMP005",
      employeeId: "STF002",
      name: "Lisa Anderson",
      designation: "Librarian",
      department: "Library",
      email: "lisa.anderson@college.edu",
      phone: "+91 9876543214",
      joiningDate: new Date("2017-09-01"),
      salary: 45000,
      status: "on_leave",
      qualification: "M.Lib.Sc",
      experience: "15 years",
      address: "654 Staff Quarters, City",
    },
    {
      id: "EMP006",
      employeeId: "ADM001",
      name: "Robert Taylor",
      designation: "Administrative Officer",
      department: "Administration",
      email: "robert.taylor@college.edu",
      phone: "+91 9876543215",
      joiningDate: new Date("2016-04-12"),
      salary: 55000,
      status: "active",
      qualification: "MBA",
      experience: "18 years",
      address: "987 Admin Block, City",
    },
  ]

  const getStatusColor = (status: string) => {
    const colors = {
      active: "bg-green-100 text-green-800",
      on_leave: "bg-yellow-100 text-yellow-800",
      inactive: "bg-red-100 text-red-800",
      retired: "bg-gray-100 text-gray-800",
    }
    return colors[status as keyof typeof colors] || "bg-gray-100 text-gray-800"
  }

  const filteredEmployees = employees.filter((employee) => {
    const matchesSearch =
      employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employee.employeeId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employee.designation.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesDepartment = departmentFilter === "all" || employee.department === departmentFilter
    const matchesStatus = statusFilter === "all" || employee.status === statusFilter
    return matchesSearch && matchesDepartment && matchesStatus
  })

  const totalEmployees = employees.length
  const activeEmployees = employees.filter((e) => e.status === "active").length
  const onLeaveEmployees = employees.filter((e) => e.status === "on_leave").length
  const avgSalary = Math.round(employees.reduce((sum, emp) => sum + emp.salary, 0) / employees.length)

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Employee Management</h1>
            <p className="text-muted-foreground mt-1">Manage faculty and staff information.</p>
          </div>
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Add Employee
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-primary">{totalEmployees}</div>
              <p className="text-xs text-muted-foreground">Total Employees</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-green-600">{activeEmployees}</div>
              <p className="text-xs text-muted-foreground">Active</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-yellow-600">{onLeaveEmployees}</div>
              <p className="text-xs text-muted-foreground">On Leave</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-blue-600">₹{(avgSalary / 1000).toFixed(0)}K</div>
              <p className="text-xs text-muted-foreground">Avg Salary</p>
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
                  <SelectItem value="Administration">Administration</SelectItem>
                </SelectContent>
              </Select>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="on_leave">On Leave</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Employees Table */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Employees ({filteredEmployees.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Employee Details</TableHead>
                  <TableHead>Department & Role</TableHead>
                  <TableHead>Contact Info</TableHead>
                  <TableHead>Experience</TableHead>
                  <TableHead>Salary</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredEmployees.map((employee) => (
                  <TableRow key={employee.id}>
                    <TableCell>
                      <div>
                        <div className="font-medium">{employee.name}</div>
                        <div className="text-sm text-muted-foreground">{employee.employeeId}</div>
                        <div className="text-sm text-muted-foreground">
                          Joined: {format(employee.joiningDate, "MMM yyyy")}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">{employee.designation}</div>
                        <div className="text-sm text-muted-foreground">{employee.department}</div>
                        <div className="text-sm text-muted-foreground">{employee.qualification}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <div className="flex items-center gap-1 text-sm">
                          <Mail className="h-3 w-3" />
                          <span className="truncate max-w-[150px]">{employee.email}</span>
                        </div>
                        <div className="flex items-center gap-1 text-sm">
                          <Phone className="h-3 w-3" />
                          <span>{employee.phone}</span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">{employee.experience}</div>
                    </TableCell>
                    <TableCell>
                      <div className="font-bold">₹{employee.salary.toLocaleString()}</div>
                      <div className="text-xs text-muted-foreground">per month</div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary" className={getStatusColor(employee.status)}>
                        {employee.status.replace("_", " ")}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-1">
                        <Button variant="outline" size="sm" title="View Details">
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button variant="outline" size="sm" title="Edit Employee">
                          <Edit className="h-3 w-3" />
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
