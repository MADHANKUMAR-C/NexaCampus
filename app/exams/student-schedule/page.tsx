"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Calendar, Clock, MapPin, Download, AlertCircle } from "lucide-react"
import { format } from "date-fns"
import { useAuth } from "@/components/auth/auth-provider"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"

export default function StudentExamSchedulePage() {
  const { user } = useAuth()
  const [studentExams] = useState([
    {
      id: "1",
      examName: "Mid-Semester Examination",
      subject: "Data Structures",
      subjectCode: "CS301",
      date: new Date("2024-03-15"),
      time: "10:00 AM",
      duration: 180,
      venue: "Main Hall A",
      examType: "theory",
      hallTicketNumber: "CS301-2024-001",
    },
    {
      id: "2",
      examName: "Mid-Semester Examination",
      subject: "Database Systems",
      subjectCode: "CS302",
      date: new Date("2024-03-18"),
      time: "2:00 PM",
      duration: 180,
      venue: "Main Hall B",
      examType: "theory",
      hallTicketNumber: "CS302-2024-001",
    },
    {
      id: "3",
      examName: "Practical Examination",
      subject: "Database Lab",
      subjectCode: "CS302L",
      date: new Date("2024-03-20"),
      time: "10:00 AM",
      duration: 120,
      venue: "Computer Lab 1",
      examType: "practical",
      hallTicketNumber: "CS302L-2024-001",
    },
  ])

  // Only students should access this page
  if (user?.role !== "student") {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center min-h-[400px]">
          <Alert className="max-w-md">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>This page is only accessible to students.</AlertDescription>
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
            <h1 className="text-3xl font-bold text-foreground">My Exam Schedule</h1>
            <p className="text-muted-foreground mt-1">View your upcoming examinations and download hall tickets.</p>
          </div>
          <Button variant="outline" className="gap-2 bg-transparent">
            <Download className="h-4 w-4" />
            Download Schedule
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Upcoming Examinations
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
                  <TableHead>Hall Ticket</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {studentExams.map((exam) => (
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
                    <TableCell>
                      <span className="font-mono text-sm">{exam.hallTicketNumber}</span>
                    </TableCell>
                    <TableCell>
                      <Button variant="outline" size="sm">
                        <Download className="h-3 w-3 mr-1" />
                        Hall Ticket
                      </Button>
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
