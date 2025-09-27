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
import { Calendar, Search, Download, UserCheck, UserX } from "lucide-react"

export default function AttendancePage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [courseFilter, setCourseFilter] = useState("all")
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split("T")[0])

  const attendanceData = [
    {
      id: "1",
      studentId: "CSE2021001",
      name: "Alice Johnson",
      course: "Data Structures",
      department: "CSE",
      semester: 3,
      totalClasses: 45,
      attendedClasses: 42,
      percentage: 93.33,
      lastAttended: "2024-02-15",
      status: "present",
    },
    {
      id: "2",
      studentId: "CSE2021002",
      name: "Bob Smith",
      course: "Data Structures",
      department: "CSE",
      semester: 3,
      totalClasses: 45,
      attendedClasses: 38,
      percentage: 84.44,
      lastAttended: "2024-02-14",
      status: "absent",
    },
    {
      id: "3",
      studentId: "CSE2021003",
      name: "Carol Davis",
      course: "Data Structures",
      department: "CSE",
      semester: 3,
      totalClasses: 45,
      attendedClasses: 35,
      percentage: 77.78,
      lastAttended: "2024-02-15",
      status: "present",
    },
    {
      id: "4",
      studentId: "CSE2021004",
      name: "David Wilson",
      course: "Data Structures",
      department: "CSE",
      semester: 3,
      totalClasses: 45,
      attendedClasses: 30,
      percentage: 66.67,
      lastAttended: "2024-02-13",
      status: "absent",
    },
  ]

  const getAttendanceColor = (percentage: number) => {
    if (percentage >= 85) return "text-green-600"
    if (percentage >= 75) return "text-yellow-600"
    return "text-red-600"
  }

  const getStatusColor = (status: string) => {
    return status === "present" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
  }

  const filteredData = attendanceData.filter((student) => {
    const matchesSearch =
      student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.studentId.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCourse = courseFilter === "all" || student.course === courseFilter
    return matchesSearch && matchesCourse
  })

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Attendance Management</h1>
            <p className="text-muted-foreground mt-1">Track and manage student attendance records.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="gap-2 bg-transparent">
              <Download className="h-4 w-4" />
              Export Report
            </Button>
            <Button className="gap-2">
              <UserCheck className="h-4 w-4" />
              Mark Attendance
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-primary">
                {Math.round(attendanceData.reduce((sum, s) => sum + s.percentage, 0) / attendanceData.length)}%
              </div>
              <p className="text-xs text-muted-foreground">Average Attendance</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-green-600">
                {attendanceData.filter((s) => s.status === "present").length}
              </div>
              <p className="text-xs text-muted-foreground">Present Today</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-red-600">
                {attendanceData.filter((s) => s.status === "absent").length}
              </div>
              <p className="text-xs text-muted-foreground">Absent Today</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-yellow-600">
                {attendanceData.filter((s) => s.percentage < 75).length}
              </div>
              <p className="text-xs text-muted-foreground">Below 75%</p>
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
              <Select value={courseFilter} onValueChange={setCourseFilter}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Filter by course" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Courses</SelectItem>
                  <SelectItem value="Data Structures">Data Structures</SelectItem>
                  <SelectItem value="Database Systems">Database Systems</SelectItem>
                  <SelectItem value="Computer Networks">Computer Networks</SelectItem>
                </SelectContent>
              </Select>
              <Input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-40"
              />
            </div>
          </CardContent>
        </Card>

        {/* Attendance Table */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Student Attendance ({filteredData.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student</TableHead>
                  <TableHead>Course</TableHead>
                  <TableHead>Classes</TableHead>
                  <TableHead>Attendance %</TableHead>
                  <TableHead>Progress</TableHead>
                  <TableHead>Today's Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredData.map((student) => (
                  <TableRow key={student.id}>
                    <TableCell>
                      <div>
                        <div className="font-medium">{student.name}</div>
                        <div className="text-sm text-muted-foreground">{student.studentId}</div>
                        <div className="text-sm text-muted-foreground">
                          {student.department} - Sem {student.semester}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="font-medium">{student.course}</div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">
                          {student.attendedClasses}/{student.totalClasses}
                        </div>
                        <div className="text-sm text-muted-foreground">classes</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className={`font-bold ${getAttendanceColor(student.percentage)}`}>
                        {student.percentage.toFixed(1)}%
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <Progress value={student.percentage} className="h-2" />
                        <div className="text-xs text-muted-foreground">
                          {student.percentage >= 75 ? "Good" : "Below Required"}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary" className={getStatusColor(student.status)}>
                        <div className="flex items-center gap-1">
                          {student.status === "present" ? (
                            <UserCheck className="h-3 w-3" />
                          ) : (
                            <UserX className="h-3 w-3" />
                          )}
                          {student.status}
                        </div>
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-1">
                        <Button variant="outline" size="sm" className="text-green-600 bg-transparent">
                          <UserCheck className="h-3 w-3" />
                        </Button>
                        <Button variant="outline" size="sm" className="text-red-600 bg-transparent">
                          <UserX className="h-3 w-3" />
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
