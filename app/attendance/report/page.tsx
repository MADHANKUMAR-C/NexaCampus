"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts"
import { Calendar, Download, TrendingUp, Users, AlertTriangle } from "lucide-react"

export default function AttendanceReportPage() {
  const [reportType, setReportType] = useState("monthly")
  const [department, setDepartment] = useState("all")

  const monthlyAttendanceData = [
    { month: "Aug", percentage: 85.2, students: 1250 },
    { month: "Sep", percentage: 87.5, students: 1248 },
    { month: "Oct", percentage: 82.1, students: 1245 },
    { month: "Nov", percentage: 89.3, students: 1242 },
    { month: "Dec", percentage: 91.2, students: 1240 },
    { month: "Jan", percentage: 88.7, students: 1238 },
    { month: "Feb", percentage: 86.4, students: 1235 },
  ]

  const departmentData = [
    { department: "CSE", percentage: 89.5, students: 450, belowThreshold: 12 },
    { department: "ECE", percentage: 87.2, students: 380, belowThreshold: 18 },
    { department: "MECH", percentage: 85.8, students: 320, belowThreshold: 25 },
    { department: "CIVIL", percentage: 84.1, students: 290, belowThreshold: 32 },
    { department: "EEE", percentage: 86.9, students: 310, belowThreshold: 20 },
  ]

  const lowAttendanceStudents = [
    { name: "John Doe", rollNumber: "CSE2021045", percentage: 68.5, department: "CSE" },
    { name: "Jane Smith", rollNumber: "ECE2021032", percentage: 71.2, department: "ECE" },
    { name: "Mike Johnson", rollNumber: "MECH2021018", percentage: 69.8, department: "MECH" },
    { name: "Sarah Wilson", rollNumber: "CIVIL2021025", percentage: 72.1, department: "CIVIL" },
    { name: "Tom Brown", rollNumber: "EEE2021041", percentage: 70.3, department: "EEE" },
  ]

  const overallStats = {
    totalStudents: 1235,
    averageAttendance: 86.4,
    belowThreshold: 107,
    perfectAttendance: 89,
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Attendance Report</h1>
            <p className="text-muted-foreground mt-1">Comprehensive attendance analytics and insights.</p>
          </div>
          <div className="flex gap-2">
            <Select value={department} onValueChange={setDepartment}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Depts</SelectItem>
                <SelectItem value="CSE">CSE</SelectItem>
                <SelectItem value="ECE">ECE</SelectItem>
                <SelectItem value="MECH">MECH</SelectItem>
                <SelectItem value="CIVIL">CIVIL</SelectItem>
                <SelectItem value="EEE">EEE</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" className="gap-2 bg-transparent">
              <Download className="h-4 w-4" />
              Export Report
            </Button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-2">
                <Users className="h-8 w-8 text-blue-600" />
                <div>
                  <div className="text-2xl font-bold text-blue-600">{overallStats.totalStudents}</div>
                  <p className="text-xs text-muted-foreground">Total Students</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-2">
                <TrendingUp className="h-8 w-8 text-green-600" />
                <div>
                  <div className="text-2xl font-bold text-green-600">{overallStats.averageAttendance}%</div>
                  <p className="text-xs text-muted-foreground">Average Attendance</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-8 w-8 text-red-600" />
                <div>
                  <div className="text-2xl font-bold text-red-600">{overallStats.belowThreshold}</div>
                  <p className="text-xs text-muted-foreground">Below 75%</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-2">
                <Calendar className="h-8 w-8 text-purple-600" />
                <div>
                  <div className="text-2xl font-bold text-purple-600">{overallStats.perfectAttendance}</div>
                  <p className="text-xs text-muted-foreground">Perfect Attendance</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Monthly Attendance Trend */}
          <Card>
            <CardHeader>
              <CardTitle>Monthly Attendance Trend</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={monthlyAttendanceData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis domain={[75, 95]} />
                  <Tooltip formatter={(value) => [`${value}%`, "Attendance"]} />
                  <Line type="monotone" dataKey="percentage" stroke="#3b82f6" strokeWidth={3} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Department-wise Attendance */}
          <Card>
            <CardHeader>
              <CardTitle>Department-wise Attendance</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={departmentData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="department" />
                  <YAxis domain={[75, 95]} />
                  <Tooltip formatter={(value) => [`${value}%`, "Attendance"]} />
                  <Bar dataKey="percentage" fill="#10b981" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Department Statistics */}
          <Card>
            <CardHeader>
              <CardTitle>Department Statistics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {departmentData.map((dept, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{dept.department}</span>
                      <div className="flex items-center gap-4">
                        <span className="text-sm text-muted-foreground">{dept.students} students</span>
                        <span className="font-bold">{dept.percentage}%</span>
                      </div>
                    </div>
                    <Progress value={dept.percentage} className="h-2" />
                    <div className="text-xs text-muted-foreground">
                      {dept.belowThreshold} students below 75% threshold
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Low Attendance Students */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-red-600" />
                Students Below 75%
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {lowAttendanceStudents.map((student, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                    <div>
                      <div className="font-medium">{student.name}</div>
                      <div className="text-sm text-muted-foreground">
                        {student.rollNumber} • {student.department}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-red-600">{student.percentage}%</div>
                      <div className="text-xs text-muted-foreground">attendance</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}
