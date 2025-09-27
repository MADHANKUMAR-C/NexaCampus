"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import { Download, TrendingUp, BookOpen } from "lucide-react"

export default function AcademicRecordsPage() {
  const [selectedSemester, setSelectedSemester] = useState("all")

  // Mock semester-wise academic data
  const semesterData = [
    {
      semester: 1,
      subjects: [
        { code: "CS101", name: "Programming Fundamentals", credits: 4, marks: 85, grade: "A", gradePoints: 9 },
        { code: "MA101", name: "Engineering Mathematics I", credits: 4, marks: 78, grade: "B+", gradePoints: 8 },
        { code: "PH101", name: "Engineering Physics", credits: 3, marks: 82, grade: "A", gradePoints: 9 },
        { code: "EN101", name: "Technical English", credits: 2, marks: 88, grade: "A", gradePoints: 9 },
      ],
      sgpa: 8.6,
      totalCredits: 13,
    },
    {
      semester: 2,
      subjects: [
        { code: "CS102", name: "Data Structures", credits: 4, marks: 92, grade: "A+", gradePoints: 10 },
        { code: "MA102", name: "Engineering Mathematics II", credits: 4, marks: 75, grade: "B+", gradePoints: 8 },
        { code: "CH101", name: "Engineering Chemistry", credits: 3, marks: 80, grade: "A", gradePoints: 9 },
        { code: "ME101", name: "Engineering Graphics", credits: 2, marks: 85, grade: "A", gradePoints: 9 },
      ],
      sgpa: 8.9,
      totalCredits: 13,
    },
    {
      semester: 3,
      subjects: [
        { code: "CS201", name: "Object Oriented Programming", credits: 4, marks: 88, grade: "A", gradePoints: 9 },
        { code: "CS202", name: "Computer Organization", credits: 3, marks: 83, grade: "A", gradePoints: 9 },
        { code: "MA201", name: "Discrete Mathematics", credits: 4, marks: 79, grade: "B+", gradePoints: 8 },
        { code: "EC101", name: "Digital Electronics", credits: 3, marks: 86, grade: "A", gradePoints: 9 },
      ],
      sgpa: 8.7,
      totalCredits: 14,
    },
    {
      semester: 4,
      subjects: [
        { code: "CS301", name: "Database Systems", credits: 4, marks: 90, grade: "A+", gradePoints: 10 },
        { code: "CS302", name: "Computer Networks", credits: 3, marks: 85, grade: "A", gradePoints: 9 },
        { code: "CS303", name: "Operating Systems", credits: 4, marks: 87, grade: "A", gradePoints: 9 },
        { code: "MA301", name: "Probability and Statistics", credits: 3, marks: 82, grade: "A", gradePoints: 9 },
      ],
      sgpa: 9.2,
      totalCredits: 14,
    },
    {
      semester: 5,
      subjects: [
        { code: "CS401", name: "Software Engineering", credits: 4, marks: 89, grade: "A", gradePoints: 9 },
        { code: "CS402", name: "Web Technologies", credits: 3, marks: 84, grade: "A", gradePoints: 9 },
        { code: "CS403", name: "Machine Learning", credits: 4, marks: 91, grade: "A+", gradePoints: 10 },
        { code: "CS404", name: "Mobile App Development", credits: 3, marks: 86, grade: "A", gradePoints: 9 },
      ],
      sgpa: 9.3,
      totalCredits: 14,
    },
    {
      semester: 6,
      subjects: [
        { code: "CS501", name: "Artificial Intelligence", credits: 4, marks: 88, grade: "A", gradePoints: 9 },
        { code: "CS502", name: "Cloud Computing", credits: 3, marks: 85, grade: "A", gradePoints: 9 },
        { code: "CS503", name: "Cyber Security", credits: 4, marks: 87, grade: "A", gradePoints: 9 },
        { code: "CS504", name: "Project Work", credits: 2, marks: 92, grade: "A+", gradePoints: 10 },
      ],
      sgpa: 9.1,
      totalCredits: 13,
    },
  ]

  // Calculate overall CGPA
  const totalCredits = semesterData.reduce((sum, sem) => sum + sem.totalCredits, 0)
  const totalGradePoints = semesterData.reduce((sum, sem) => sum + sem.sgpa * sem.totalCredits, 0)
  const cgpa = totalGradePoints / totalCredits

  const filteredData =
    selectedSemester === "all"
      ? semesterData
      : semesterData.filter((sem) => sem.semester.toString() === selectedSemester)

  const getGradeColor = (grade: string) => {
    if (grade.startsWith("A")) return "text-green-600"
    if (grade.startsWith("B")) return "text-blue-600"
    if (grade.startsWith("C")) return "text-yellow-600"
    return "text-red-600"
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Academic Records</h1>
            <p className="text-muted-foreground mt-1">View your semester-wise marks and academic performance.</p>
          </div>
          <Button variant="outline" className="gap-2 bg-transparent">
            <Download className="h-4 w-4" />
            Download Transcript
          </Button>
        </div>

        {/* Overall Performance Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-green-600">{cgpa.toFixed(2)}</div>
              <p className="text-xs text-muted-foreground">Overall CGPA</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-blue-600">{totalCredits}</div>
              <p className="text-xs text-muted-foreground">Total Credits</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-purple-600">{semesterData.length}</div>
              <p className="text-xs text-muted-foreground">Semesters Completed</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-orange-600">
                {Math.round(
                  (semesterData.flatMap((s) => s.subjects).filter((sub) => sub.grade.startsWith("A")).length /
                    semesterData.flatMap((s) => s.subjects).length) *
                    100,
                )}
                %
              </div>
              <p className="text-xs text-muted-foreground">A Grades</p>
            </CardContent>
          </Card>
        </div>

        {/* Semester Filter */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex gap-4 items-center">
              <label className="text-sm font-medium">Filter by Semester:</label>
              <Select value={selectedSemester} onValueChange={setSelectedSemester}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Select semester" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Semesters</SelectItem>
                  {semesterData.map((sem) => (
                    <SelectItem key={sem.semester} value={sem.semester.toString()}>
                      Semester {sem.semester}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Semester-wise Records */}
        {filteredData.map((semester) => (
          <Card key={semester.semester}>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5" />
                  Semester {semester.semester}
                </div>
                <div className="flex items-center gap-4">
                  <Badge variant="outline" className="text-green-600">
                    SGPA: {semester.sgpa}
                  </Badge>
                  <Badge variant="outline" className="text-blue-600">
                    Credits: {semester.totalCredits}
                  </Badge>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Subject Code</TableHead>
                    <TableHead>Subject Name</TableHead>
                    <TableHead>Credits</TableHead>
                    <TableHead>Marks</TableHead>
                    <TableHead>Grade</TableHead>
                    <TableHead>Grade Points</TableHead>
                    <TableHead>Performance</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {semester.subjects.map((subject, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium">{subject.code}</TableCell>
                      <TableCell>{subject.name}</TableCell>
                      <TableCell>{subject.credits}</TableCell>
                      <TableCell>
                        <div className="font-medium">{subject.marks}/100</div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary" className={getGradeColor(subject.grade)}>
                          {subject.grade}
                        </Badge>
                      </TableCell>
                      <TableCell>{subject.gradePoints}</TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <Progress value={subject.marks} className="h-2" />
                          <div className="text-xs text-muted-foreground">
                            {subject.marks >= 90
                              ? "Excellent"
                              : subject.marks >= 80
                                ? "Very Good"
                                : subject.marks >= 70
                                  ? "Good"
                                  : subject.marks >= 60
                                    ? "Average"
                                    : "Below Average"}
                          </div>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        ))}

        {/* Performance Trend */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              SGPA Trend
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {semesterData.map((sem, index) => (
                <div key={sem.semester} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <div>
                    <p className="font-medium">Semester {sem.semester}</p>
                    <p className="text-sm text-muted-foreground">{sem.totalCredits} Credits</p>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-lg">{sem.sgpa}</div>
                    <div className="text-sm text-muted-foreground">
                      {index > 0 && (
                        <span className={sem.sgpa > semesterData[index - 1].sgpa ? "text-green-600" : "text-red-600"}>
                          {sem.sgpa > semesterData[index - 1].sgpa ? "↑" : "↓"}
                          {Math.abs(sem.sgpa - semesterData[index - 1].sgpa).toFixed(1)}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
