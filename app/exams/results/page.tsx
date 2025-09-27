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
import { Award, Search, Download, Eye, Edit } from "lucide-react"

export default function ExamResultsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [subjectFilter, setSubjectFilter] = useState("all")

  const results = [
    {
      id: "1",
      studentId: "CSE2021001",
      studentName: "Alice Johnson",
      subject: "Data Structures",
      subjectCode: "CS301",
      examType: "Mid-Semester",
      marksObtained: 85,
      maxMarks: 100,
      grade: "A",
      percentage: 85,
      status: "pass",
      examDate: "2024-03-15",
    },
    {
      id: "2",
      studentId: "CSE2021002",
      studentName: "Bob Smith",
      subject: "Data Structures",
      subjectCode: "CS301",
      examType: "Mid-Semester",
      marksObtained: 72,
      maxMarks: 100,
      grade: "B+",
      percentage: 72,
      status: "pass",
      examDate: "2024-03-15",
    },
    {
      id: "3",
      studentId: "CSE2021003",
      studentName: "Carol Davis",
      subject: "Data Structures",
      subjectCode: "CS301",
      examType: "Mid-Semester",
      marksObtained: 45,
      maxMarks: 100,
      grade: "F",
      percentage: 45,
      status: "fail",
      examDate: "2024-03-15",
    },
    {
      id: "4",
      studentId: "CSE2021004",
      studentName: "David Wilson",
      subject: "Database Systems",
      subjectCode: "CS302",
      examType: "Mid-Semester",
      marksObtained: 88,
      maxMarks: 100,
      grade: "A",
      percentage: 88,
      status: "pass",
      examDate: "2024-03-18",
    },
  ]

  const getGradeColor = (grade: string) => {
    const colors = {
      "A+": "bg-green-100 text-green-800",
      A: "bg-green-100 text-green-800",
      "B+": "bg-blue-100 text-blue-800",
      B: "bg-blue-100 text-blue-800",
      C: "bg-yellow-100 text-yellow-800",
      F: "bg-red-100 text-red-800",
    }
    return colors[grade as keyof typeof colors] || "bg-gray-100 text-gray-800"
  }

  const getStatusColor = (status: string) => {
    return status === "pass" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
  }

  const filteredResults = results.filter((result) => {
    const matchesSearch =
      result.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      result.studentId.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesSubject = subjectFilter === "all" || result.subject === subjectFilter
    return matchesSearch && matchesSubject
  })

  const passRate = Math.round((results.filter((r) => r.status === "pass").length / results.length) * 100)
  const averageMarks = Math.round(results.reduce((sum, r) => sum + r.percentage, 0) / results.length)

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Exam Results</h1>
            <p className="text-muted-foreground mt-1">View and manage examination results and grades.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="gap-2 bg-transparent">
              <Download className="h-4 w-4" />
              Export Results
            </Button>
            <Button className="gap-2">
              <Award className="h-4 w-4" />
              Publish Results
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-primary">{results.length}</div>
              <p className="text-xs text-muted-foreground">Total Results</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-green-600">{passRate}%</div>
              <p className="text-xs text-muted-foreground">Pass Rate</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-blue-600">{averageMarks}%</div>
              <p className="text-xs text-muted-foreground">Average Score</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-yellow-600">
                {results.filter((r) => r.grade === "A" || r.grade === "A+").length}
              </div>
              <p className="text-xs text-muted-foreground">A Grades</p>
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
              <Select value={subjectFilter} onValueChange={setSubjectFilter}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Filter by subject" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Subjects</SelectItem>
                  <SelectItem value="Data Structures">Data Structures</SelectItem>
                  <SelectItem value="Database Systems">Database Systems</SelectItem>
                  <SelectItem value="Computer Networks">Computer Networks</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Results Table */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="h-5 w-5" />
              Examination Results ({filteredResults.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student</TableHead>
                  <TableHead>Subject</TableHead>
                  <TableHead>Exam Type</TableHead>
                  <TableHead>Marks</TableHead>
                  <TableHead>Performance</TableHead>
                  <TableHead>Grade</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredResults.map((result) => (
                  <TableRow key={result.id}>
                    <TableCell>
                      <div>
                        <div className="font-medium">{result.studentName}</div>
                        <div className="text-sm text-muted-foreground">{result.studentId}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">{result.subject}</div>
                        <div className="text-sm text-muted-foreground">{result.subjectCode}</div>
                      </div>
                    </TableCell>
                    <TableCell>{result.examType}</TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">
                          {result.marksObtained}/{result.maxMarks}
                        </div>
                        <div className="text-sm text-muted-foreground">{result.percentage}%</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <Progress value={result.percentage} className="h-2" />
                        <div className="text-xs text-muted-foreground">
                          {result.percentage >= 85
                            ? "Excellent"
                            : result.percentage >= 70
                              ? "Good"
                              : result.percentage >= 50
                                ? "Average"
                                : "Poor"}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary" className={getGradeColor(result.grade)}>
                        {result.grade}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary" className={getStatusColor(result.status)}>
                        {result.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-1">
                        <Button variant="outline" size="sm">
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button variant="outline" size="sm">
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
