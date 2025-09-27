"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { mockExams, mockExamResults, mockCourses, mockGradeScale } from "@/lib/mock-data"
import { Calendar, Clock, MapPin, Plus, FileText, Award, TrendingUp } from "lucide-react"
import { format } from "date-fns"

export default function ExamsPage() {
  const [exams] = useState(mockExams)
  const [results] = useState(mockExamResults)
  const [courses] = useState(mockCourses)

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      scheduled: "bg-blue-100 text-blue-800",
      ongoing: "bg-yellow-100 text-yellow-800",
      completed: "bg-green-100 text-green-800",
      cancelled: "bg-red-100 text-red-800",
    }
    return colors[status] || "bg-gray-100 text-gray-800"
  }

  const getTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      internal: "bg-purple-100 text-purple-800",
      semester: "bg-blue-100 text-blue-800",
      practical: "bg-green-100 text-green-800",
    }
    return colors[type] || "bg-gray-100 text-gray-800"
  }

  const getGradeColor = (grade: string) => {
    if (grade === "A+" || grade === "A") return "text-green-600"
    if (grade === "B+" || grade === "B") return "text-blue-600"
    if (grade === "C+" || grade === "C") return "text-yellow-600"
    return "text-red-600"
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Examination Management</h1>
            <p className="text-muted-foreground mt-1">Schedule exams, manage results, and track performance.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <FileText className="h-4 w-4 mr-2" />
              Generate Reports
            </Button>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              Schedule Exam
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-primary">{exams.length}</div>
              <p className="text-xs text-muted-foreground">Total Exams</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-blue-600">
                {exams.filter((e) => e.status === "scheduled").length}
              </div>
              <p className="text-xs text-muted-foreground">Scheduled</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-green-600">
                {exams.filter((e) => e.status === "completed").length}
              </div>
              <p className="text-xs text-muted-foreground">Completed</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-orange-600">{results.length}</div>
              <p className="text-xs text-muted-foreground">Results Published</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="schedule" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="schedule">Exam Schedule</TabsTrigger>
            <TabsTrigger value="results">Results</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="grading">Grading Scale</TabsTrigger>
          </TabsList>

          <TabsContent value="schedule" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Upcoming Examinations</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Exam</TableHead>
                      <TableHead>Subject</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Date & Time</TableHead>
                      <TableHead>Venue</TableHead>
                      <TableHead>Duration</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {exams.map((exam) => {
                      const course = courses.find((c) => c.id === exam.subjectId)
                      return (
                        <TableRow key={exam.id}>
                          <TableCell className="font-medium">{exam.name}</TableCell>
                          <TableCell>
                            <div>
                              <div className="font-medium">{course?.name}</div>
                              <div className="text-sm text-muted-foreground">{course?.code}</div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge variant="secondary" className={getTypeColor(exam.type)}>
                              {exam.type}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <Calendar className="h-4 w-4 text-muted-foreground" />
                              <div>
                                <div>{format(exam.date, "MMM d, yyyy")}</div>
                                <div className="text-sm text-muted-foreground">{format(exam.date, "h:mm a")}</div>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <MapPin className="h-4 w-4 text-muted-foreground" />
                              {exam.venue}
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <Clock className="h-4 w-4 text-muted-foreground" />
                              {exam.duration} min
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge variant="secondary" className={getStatusColor(exam.status)}>
                              {exam.status}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      )
                    })}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="results" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Published Results</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Student</TableHead>
                      <TableHead>Subject</TableHead>
                      <TableHead>Exam</TableHead>
                      <TableHead>Marks</TableHead>
                      <TableHead>Grade</TableHead>
                      <TableHead>Published Date</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {results.map((result) => {
                      const course = courses.find((c) => c.id === result.subjectId)
                      const exam = exams.find((e) => e.id === result.examId)
                      const percentage = Math.round((result.marksObtained / result.maxMarks) * 100)

                      return (
                        <TableRow key={result.id}>
                          <TableCell>
                            <div className="flex items-center gap-3">
                              <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                                <span className="text-sm font-medium text-primary">S</span>
                              </div>
                              <span>Student {result.studentId}</span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div>
                              <div className="font-medium">{course?.name}</div>
                              <div className="text-sm text-muted-foreground">{course?.code}</div>
                            </div>
                          </TableCell>
                          <TableCell>{exam?.name}</TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <span className="font-medium">
                                {result.marksObtained}/{result.maxMarks}
                              </span>
                              <Badge variant="outline">{percentage}%</Badge>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge
                              variant="secondary"
                              className={`${getGradeColor(result.grade)} bg-transparent border`}
                            >
                              {result.grade}
                            </Badge>
                          </TableCell>
                          <TableCell>{result.publishedDate && format(result.publishedDate, "MMM d, yyyy")}</TableCell>
                        </TableRow>
                      )
                    })}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5" />
                    Performance Analytics
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-center p-4 bg-green-50 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">92%</div>
                      <div className="text-sm text-muted-foreground">Average Pass Rate</div>
                    </div>
                    <div className="text-center p-4 bg-blue-50 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">8.2</div>
                      <div className="text-sm text-muted-foreground">Average CGPA</div>
                    </div>
                    <div className="text-center p-4 bg-purple-50 rounded-lg">
                      <div className="text-2xl font-bold text-purple-600">15%</div>
                      <div className="text-sm text-muted-foreground">A+ Grade Students</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Grade Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {mockGradeScale.slice(0, -1).map((grade) => (
                      <div key={grade.grade} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <Badge variant="outline" className={`${getGradeColor(grade.grade)} bg-transparent border`}>
                            {grade.grade}
                          </Badge>
                          <span className="text-sm">
                            {grade.minPercentage}% - {grade.maxPercentage}%
                          </span>
                        </div>
                        <div className="text-sm font-medium">{Math.floor(Math.random() * 20)}%</div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="grading" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="h-5 w-5" />
                  Grading Scale
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Grade</TableHead>
                      <TableHead>Percentage Range</TableHead>
                      <TableHead>Grade Points</TableHead>
                      <TableHead>Description</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mockGradeScale.map((grade) => (
                      <TableRow key={grade.grade}>
                        <TableCell>
                          <Badge variant="secondary" className={`${getGradeColor(grade.grade)} bg-transparent border`}>
                            {grade.grade}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          {grade.minPercentage}% - {grade.maxPercentage}%
                        </TableCell>
                        <TableCell className="font-medium">{grade.gradePoints}</TableCell>
                        <TableCell className="text-muted-foreground">
                          {grade.grade === "A+"
                            ? "Outstanding"
                            : grade.grade === "A"
                              ? "Excellent"
                              : grade.grade === "B+"
                                ? "Very Good"
                                : grade.grade === "B"
                                  ? "Good"
                                  : grade.grade === "C+"
                                    ? "Above Average"
                                    : grade.grade === "C"
                                      ? "Average"
                                      : "Fail"}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}
