"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar, Clock, MapPin, Plus, Edit, Trash2, Download, AlertCircle } from "lucide-react"
import { format } from "date-fns"
import { useAuth } from "@/components/auth/auth-provider"
import { Alert, AlertDescription } from "@/components/ui/alert"

export default function ExamSchedulePage() {
  const { user } = useAuth()
  const [examSchedules] = useState([
    {
      id: "1",
      examName: "Mid-Semester Examination",
      subject: "Data Structures",
      subjectCode: "CS301",
      department: "CSE",
      semester: 3,
      date: new Date("2024-03-15"),
      time: "10:00 AM",
      duration: 180,
      venue: "Main Hall A",
      maxMarks: 100,
      examType: "theory",
      invigilator: "Dr. Smith",
      studentsEnrolled: 45,
    },
    {
      id: "2",
      examName: "Mid-Semester Examination",
      subject: "Database Systems",
      subjectCode: "CS302",
      department: "CSE",
      semester: 3,
      date: new Date("2024-03-18"),
      time: "2:00 PM",
      duration: 180,
      venue: "Main Hall B",
      maxMarks: 100,
      examType: "theory",
      invigilator: "Dr. Johnson",
      studentsEnrolled: 42,
    },
    {
      id: "3",
      examName: "Practical Examination",
      subject: "Database Lab",
      subjectCode: "CS302L",
      department: "CSE",
      semester: 3,
      date: new Date("2024-03-20"),
      time: "10:00 AM",
      duration: 120,
      venue: "Computer Lab 1",
      maxMarks: 50,
      examType: "practical",
      invigilator: "Prof. Davis",
      studentsEnrolled: 42,
    },
    {
      id: "4",
      examName: "Mid-Semester Examination",
      subject: "Computer Networks",
      subjectCode: "CS303",
      department: "CSE",
      semester: 3,
      date: new Date("2024-03-22"),
      time: "10:00 AM",
      duration: 180,
      venue: "Main Hall C",
      maxMarks: 100,
      examType: "theory",
      invigilator: "Dr. Wilson",
      studentsEnrolled: 38,
    },
  ])

  // Check if user has permission to schedule exams (only exam_cell, admin, principal, hod)
  const canScheduleExams =
    user && (user.role === "exam_cell" || user.role === "admin" || user.role === "principal" || user.role === "hod")

  // If user is a student, they should not access this page at all
  if (user?.role === "student") {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center min-h-[400px]">
          <Alert className="max-w-md">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              Access denied. Students cannot access the exam scheduling interface. Please check your exam schedule from
              the Results section.
            </AlertDescription>
          </Alert>
        </div>
      </DashboardLayout>
    )
  }

  // If user doesn't have scheduling permissions, show read-only view
  if (!canScheduleExams) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center min-h-[400px]">
          <Alert className="max-w-md">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              Access denied. You don't have permission to schedule exams. Contact the exam cell or administration for
              assistance.
            </AlertDescription>
          </Alert>
        </div>
      </DashboardLayout>
    )
  }

  const getExamTypeColor = (type: string) => {
    return type === "theory" ? "bg-blue-100 text-blue-800" : "bg-green-100 text-green-800"
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Exam Schedule</h1>
            <p className="text-muted-foreground mt-1">Manage examination schedules and timetables.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="gap-2 bg-transparent">
              <Download className="h-4 w-4" />
              Export Schedule
            </Button>
            {canScheduleExams && (
              <Button className="gap-2">
                <Plus className="h-4 w-4" />
                Schedule Exam
              </Button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Schedule Form */}
          {canScheduleExams && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Schedule New Exam
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="exam-name">Exam Name</Label>
                  <Input id="exam-name" placeholder="Mid-Semester Exam" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="subject">Subject</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select subject" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="cs301">Data Structures</SelectItem>
                        <SelectItem value="cs302">Database Systems</SelectItem>
                        <SelectItem value="cs303">Computer Networks</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="department">Department</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select dept" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="cse">CSE</SelectItem>
                        <SelectItem value="ece">ECE</SelectItem>
                        <SelectItem value="mech">MECH</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="exam-date">Date</Label>
                    <Input id="exam-date" type="date" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="exam-time">Time</Label>
                    <Input id="exam-time" type="time" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="duration">Duration (min)</Label>
                    <Input id="duration" type="number" placeholder="180" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="max-marks">Max Marks</Label>
                    <Input id="max-marks" type="number" placeholder="100" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="venue">Venue</Label>
                  <Input id="venue" placeholder="Main Hall A" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="invigilator">Invigilator</Label>
                  <Input id="invigilator" placeholder="Dr. Smith" />
                </div>

                <Button className="w-full">Schedule Exam</Button>
              </CardContent>
            </Card>
          )}

          {/* Scheduled Exams */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  Scheduled Examinations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Subject</TableHead>
                      <TableHead>Date & Time</TableHead>
                      <TableHead>Venue</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Students</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {examSchedules.map((exam) => (
                      <TableRow key={exam.id}>
                        <TableCell>
                          <div>
                            <div className="font-medium">{exam.subject}</div>
                            <div className="text-sm text-muted-foreground">{exam.subjectCode}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <div className="flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              {format(exam.date, "MMM d, yyyy")}
                            </div>
                            <div className="flex items-center gap-1 text-sm text-muted-foreground">
                              <Clock className="h-3 w-3" />
                              {exam.time} ({exam.duration}min)
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            {exam.venue}
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="secondary" className={getExamTypeColor(exam.examType)}>
                            {exam.examType}
                          </Badge>
                        </TableCell>
                        <TableCell>{exam.studentsEnrolled}</TableCell>
                        <TableCell>
                          <div className="flex gap-1">
                            {canScheduleExams && (
                              <>
                                <Button variant="outline" size="sm">
                                  <Edit className="h-3 w-3" />
                                </Button>
                                <Button variant="outline" size="sm">
                                  <Trash2 className="h-3 w-3" />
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
        </div>
      </div>
    </DashboardLayout>
  )
}
