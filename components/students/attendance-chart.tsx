"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Calendar, TrendingUp, TrendingDown } from "lucide-react"

interface AttendanceRecord {
  id: string
  studentId: string
  subjectId: string
  subjectName: string
  date: Date
  status: "present" | "absent" | "late"
  markedBy: string
}

interface AttendanceChartProps {
  attendanceData: AttendanceRecord[]
  studentId: string
}

export function AttendanceChart({ attendanceData, studentId }: AttendanceChartProps) {
  const studentAttendance = attendanceData.filter((record) => record.studentId === studentId)

  // Calculate subject-wise attendance
  const subjectAttendance = studentAttendance.reduce(
    (acc, record) => {
      if (!acc[record.subjectName]) {
        acc[record.subjectName] = { total: 0, present: 0 }
      }
      acc[record.subjectName].total++
      if (record.status === "present") {
        acc[record.subjectName].present++
      }
      return acc
    },
    {} as Record<string, { total: number; present: number }>,
  )

  const overallAttendance =
    studentAttendance.length > 0
      ? Math.round((studentAttendance.filter((r) => r.status === "present").length / studentAttendance.length) * 100)
      : 0

  const getAttendanceColor = (percentage: number) => {
    if (percentage >= 85) return "text-green-600"
    if (percentage >= 75) return "text-yellow-600"
    return "text-red-600"
  }

  const getAttendanceIcon = (percentage: number) => {
    if (percentage >= 85) return <TrendingUp className="h-4 w-4 text-green-600" />
    if (percentage >= 75) return <Calendar className="h-4 w-4 text-yellow-600" />
    return <TrendingDown className="h-4 w-4 text-red-600" />
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calendar className="h-5 w-5" />
          Attendance Overview
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Overall Attendance */}
        <div className="text-center p-4 bg-muted/30 rounded-lg">
          <div className={`text-3xl font-bold ${getAttendanceColor(overallAttendance)}`}>{overallAttendance}%</div>
          <div className="text-sm text-muted-foreground">Overall Attendance</div>
          <div className="flex items-center justify-center gap-2 mt-2">
            {getAttendanceIcon(overallAttendance)}
            <Badge variant={overallAttendance >= 75 ? "default" : "destructive"}>
              {overallAttendance >= 75 ? "Good" : "Below Requirement"}
            </Badge>
          </div>
        </div>

        {/* Subject-wise Attendance */}
        <div className="space-y-4">
          <h4 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">
            Subject-wise Breakdown
          </h4>
          {Object.entries(subjectAttendance).map(([subject, data]) => {
            const percentage = Math.round((data.present / data.total) * 100)
            return (
              <div key={subject} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">{subject}</span>
                  <div className="flex items-center gap-2">
                    <span className={`text-sm font-medium ${getAttendanceColor(percentage)}`}>{percentage}%</span>
                    <span className="text-xs text-muted-foreground">
                      ({data.present}/{data.total})
                    </span>
                  </div>
                </div>
                <Progress value={percentage} className="h-2" />
              </div>
            )
          })}
        </div>

        {/* Recent Attendance */}
        <div className="space-y-3">
          <h4 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">Recent Records</h4>
          {studentAttendance
            .slice(-5)
            .reverse()
            .map((record) => (
              <div key={record.id} className="flex items-center justify-between p-2 rounded-lg bg-muted/20">
                <div>
                  <div className="text-sm font-medium">{record.subjectName}</div>
                  <div className="text-xs text-muted-foreground">{record.date.toLocaleDateString()}</div>
                </div>
                <Badge variant={record.status === "present" ? "default" : "destructive"} className="capitalize">
                  {record.status}
                </Badge>
              </div>
            ))}
        </div>
      </CardContent>
    </Card>
  )
}
