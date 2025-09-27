"use client"
import { useAuth } from "@/components/auth/auth-provider"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { TrendingUp, Calendar, Award, BookOpen } from "lucide-react"

export default function ChildProgressPage() {
  const { user } = useAuth()

  if (user?.role !== "parent") {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <p className="text-muted-foreground">Access denied. This page is only for parents.</p>
        </div>
      </DashboardLayout>
    )
  }

  const childInfo = {
    name: "John Doe Jr.",
    rollNumber: "CSE2021001",
    class: "3rd Year CSE",
    cgpa: 8.5,
    semester: 6,
  }

  const semesterProgress = [
    { semester: 1, cgpa: 7.8, credits: 20 },
    { semester: 2, cgpa: 8.1, credits: 22 },
    { semester: 3, cgpa: 8.3, credits: 24 },
    { semester: 4, cgpa: 8.4, credits: 22 },
    { semester: 5, cgpa: 8.6, credits: 24 },
    { semester: 6, cgpa: 8.5, credits: 22 },
  ]

  const subjectPerformance = [
    { subject: "Data Structures", marks: 85, maxMarks: 100, grade: "A", credits: 4 },
    { subject: "Database Systems", marks: 78, maxMarks: 100, grade: "B+", credits: 3 },
    { subject: "Computer Networks", marks: 92, maxMarks: 100, grade: "A+", credits: 4 },
    { subject: "Software Engineering", marks: 88, maxMarks: 100, grade: "A", credits: 3 },
    { subject: "Operating Systems", marks: 82, maxMarks: 100, grade: "A", credits: 4 },
  ]

  const attendanceData = [
    { subject: "Data Structures", present: 28, total: 30, percentage: 93 },
    { subject: "Database Systems", present: 26, total: 28, percentage: 93 },
    { subject: "Computer Networks", present: 25, total: 27, percentage: 93 },
    { subject: "Software Engineering", present: 27, total: 29, percentage: 93 },
    { subject: "Operating Systems", present: 26, total: 28, percentage: 93 },
  ]

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Child's Academic Progress</h1>
            <p className="text-muted-foreground mt-1">Detailed academic performance and progress tracking.</p>
          </div>
        </div>

        {/* Child Info Card */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5" />
              Student Information
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Name</p>
                <p className="font-medium">{childInfo.name}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Roll Number</p>
                <p className="font-medium">{childInfo.rollNumber}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Class</p>
                <p className="font-medium">{childInfo.class}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Current CGPA</p>
                <p className="font-medium text-green-600">{childInfo.cgpa}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Semester Progress */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Semester-wise Progress
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {semesterProgress.map((sem, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                    <div>
                      <p className="font-medium">Semester {sem.semester}</p>
                      <p className="text-sm text-muted-foreground">{sem.credits} credits</p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">CGPA: {sem.cgpa}</p>
                      <Badge variant={sem.cgpa >= 8.5 ? "default" : sem.cgpa >= 7.5 ? "secondary" : "outline"}>
                        {sem.cgpa >= 8.5 ? "Excellent" : sem.cgpa >= 7.5 ? "Good" : "Average"}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Subject Performance */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="h-5 w-5" />
                Current Semester Performance
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {subjectPerformance.map((subject, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{subject.subject}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-muted-foreground">
                          {subject.marks}/{subject.maxMarks}
                        </span>
                        <Badge variant={subject.grade.startsWith("A") ? "default" : "secondary"}>{subject.grade}</Badge>
                      </div>
                    </div>
                    <Progress value={(subject.marks / subject.maxMarks) * 100} className="h-2" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Attendance Details */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Attendance Details
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {attendanceData.map((attendance, index) => (
                <div key={index} className="p-4 bg-muted/50 rounded-lg space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="font-medium">{attendance.subject}</h4>
                    <Badge variant={attendance.percentage >= 75 ? "default" : "destructive"}>
                      {attendance.percentage}%
                    </Badge>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Present: {attendance.present}</span>
                      <span>Total: {attendance.total}</span>
                    </div>
                    <Progress value={attendance.percentage} className="h-2" />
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
