"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import { Calendar, Download, AlertCircle, CheckCircle, XCircle } from "lucide-react"
import { format, subDays } from "date-fns"

export default function MyAttendancePage() {
  const [selectedSubject, setSelectedSubject] = useState("all")
  const [selectedMonth, setSelectedMonth] = useState("current")

  // Mock attendance data for the student
  const attendanceData = [
    {
      subjectCode: "CS501",
      subjectName: "Artificial Intelligence",
      totalClasses: 45,
      attendedClasses: 42,
      percentage: 93.33,
      recentAttendance: [
        { date: new Date(), status: "present" },
        { date: subDays(new Date(), 1), status: "present" },
        { date: subDays(new Date(), 2), status: "absent" },
        { date: subDays(new Date(), 3), status: "present" },
        { date: subDays(new Date(), 4), status: "present" },
      ],
    },
    {
      subjectCode: "CS502",
      subjectName: "Cloud Computing",
      totalClasses: 40,
      attendedClasses: 36,
      percentage: 90.0,
      recentAttendance: [
        { date: new Date(), status: "present" },
        { date: subDays(new Date(), 1), status: "present" },
        { date: subDays(new Date(), 2), status: "present" },
        { date: subDays(new Date(), 3), status: "absent" },
        { date: subDays(new Date(), 4), status: "present" },
      ],
    },
    {
      subjectCode: "CS503",
      subjectName: "Cyber Security",
      totalClasses: 42,
      attendedClasses: 38,
      percentage: 90.48,
      recentAttendance: [
        { date: new Date(), status: "absent" },
        { date: subDays(new Date(), 1), status: "present" },
        { date: subDays(new Date(), 2), status: "present" },
        { date: subDays(new Date(), 3), status: "present" },
        { date: subDays(new Date(), 4), status: "present" },
      ],
    },
    {
      subjectCode: "CS504",
      subjectName: "Project Work",
      totalClasses: 30,
      attendedClasses: 28,
      percentage: 93.33,
      recentAttendance: [
        { date: new Date(), status: "present" },
        { date: subDays(new Date(), 1), status: "present" },
        { date: subDays(new Date(), 2), status: "present" },
        { date: subDays(new Date(), 3), status: "absent" },
        { date: subDays(new Date(), 4), status: "present" },
      ],
    },
  ]

  const overallAttendance = {
    totalClasses: attendanceData.reduce((sum, subject) => sum + subject.totalClasses, 0),
    attendedClasses: attendanceData.reduce((sum, subject) => sum + subject.attendedClasses, 0),
  }
  overallAttendance.percentage = (overallAttendance.attendedClasses / overallAttendance.totalClasses) * 100

  const getAttendanceColor = (percentage: number) => {
    if (percentage >= 90) return "text-green-600"
    if (percentage >= 80) return "text-blue-600"
    if (percentage >= 75) return "text-yellow-600"
    return "text-red-600"
  }

  const getStatusIcon = (status: string) => {
    return status === "present" ? (
      <CheckCircle className="h-4 w-4 text-green-600" />
    ) : (
      <XCircle className="h-4 w-4 text-red-600" />
    )
  }

  const filteredData =
    selectedSubject === "all"
      ? attendanceData
      : attendanceData.filter((subject) => subject.subjectCode === selectedSubject)

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">My Attendance</h1>
            <p className="text-muted-foreground mt-1">Track your attendance across all subjects.</p>
          </div>
          <Button variant="outline" className="gap-2 bg-transparent">
            <Download className="h-4 w-4" />
            Download Report
          </Button>
        </div>

        {/* Overall Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardContent className="pt-6">
              <div className={`text-2xl font-bold ${getAttendanceColor(overallAttendance.percentage)}`}>
                {overallAttendance.percentage.toFixed(1)}%
              </div>
              <p className="text-xs text-muted-foreground">Overall Attendance</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-blue-600">{overallAttendance.attendedClasses}</div>
              <p className="text-xs text-muted-foreground">Classes Attended</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-purple-600">{overallAttendance.totalClasses}</div>
              <p className="text-xs text-muted-foreground">Total Classes</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-orange-600">
                {attendanceData.filter((s) => s.percentage >= 75).length}/{attendanceData.length}
              </div>
              <p className="text-xs text-muted-foreground">Eligible Subjects</p>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex gap-4 items-center">
              <Select value={selectedSubject} onValueChange={setSelectedSubject}>
                <SelectTrigger className="w-64">
                  <SelectValue placeholder="Select subject" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Subjects</SelectItem>
                  {attendanceData.map((subject) => (
                    <SelectItem key={subject.subjectCode} value={subject.subjectCode}>
                      {subject.subjectName}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={selectedMonth} onValueChange={setSelectedMonth}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Select month" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="current">Current Month</SelectItem>
                  <SelectItem value="last">Last Month</SelectItem>
                  <SelectItem value="all">All Time</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Subject-wise Attendance */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Subject-wise Attendance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Subject</TableHead>
                  <TableHead>Classes</TableHead>
                  <TableHead>Attendance %</TableHead>
                  <TableHead>Progress</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Recent Attendance</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredData.map((subject) => (
                  <TableRow key={subject.subjectCode}>
                    <TableCell>
                      <div>
                        <div className="font-medium">{subject.subjectName}</div>
                        <div className="text-sm text-muted-foreground">{subject.subjectCode}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">
                          {subject.attendedClasses}/{subject.totalClasses}
                        </div>
                        <div className="text-sm text-muted-foreground">classes</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className={`font-bold text-lg ${getAttendanceColor(subject.percentage)}`}>
                        {subject.percentage.toFixed(1)}%
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-2">
                        <Progress value={subject.percentage} className="h-2" />
                        <div className="text-xs text-muted-foreground">
                          {subject.percentage >= 75 ? "Eligible" : "Below Required"}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant="secondary"
                        className={subject.percentage >= 75 ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}
                      >
                        <div className="flex items-center gap-1">
                          {subject.percentage >= 75 ? (
                            <CheckCircle className="h-3 w-3" />
                          ) : (
                            <AlertCircle className="h-3 w-3" />
                          )}
                          {subject.percentage >= 75 ? "Good" : "Warning"}
                        </div>
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-1">
                        {subject.recentAttendance.slice(0, 5).map((attendance, index) => (
                          <div key={index} title={format(attendance.date, "MMM d, yyyy")}>
                            {getStatusIcon(attendance.status)}
                          </div>
                        ))}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Attendance Alert */}
        {attendanceData.some((s) => s.percentage < 75) && (
          <Card className="border-red-200 bg-red-50">
            <CardContent className="pt-6">
              <div className="flex items-center gap-2 text-red-800">
                <AlertCircle className="h-5 w-5" />
                <div>
                  <p className="font-medium">Attendance Warning</p>
                  <p className="text-sm">
                    You have {attendanceData.filter((s) => s.percentage < 75).length} subject(s) below 75% attendance.
                    Maintain above 75% to be eligible for exams.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  )
}
