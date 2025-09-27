"use client"

import { useMemo } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useDataStore } from "@/lib/data-store"
import { Bar, BarChart, Pie, PieChart, Cell, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts"

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#8884D8", "#82CA9D"]

export function StudentAnalyticsCharts() {
  const { students, attendanceData } = useDataStore()

  const analyticsData = useMemo(() => {
    // Department distribution
    const departmentData = students.reduce(
      (acc, student) => {
        acc[student.department] = (acc[student.department] || 0) + 1
        return acc
      },
      {} as Record<string, number>,
    )

    const departmentChartData = Object.entries(departmentData).map(([dept, count], index) => ({
      department: dept,
      students: count,
      color: COLORS[index % COLORS.length],
    }))

    // Semester distribution
    const semesterData = students.reduce(
      (acc, student) => {
        const sem = `Sem ${student.semester}`
        acc[sem] = (acc[sem] || 0) + 1
        return acc
      },
      {} as Record<string, number>,
    )

    const semesterChartData = Object.entries(semesterData).map(([sem, count]) => ({
      semester: sem,
      students: count,
    }))

    // CGPA distribution
    const cgpaRanges = {
      "9.0-10.0": 0,
      "8.0-8.9": 0,
      "7.0-7.9": 0,
      "6.0-6.9": 0,
      "Below 6.0": 0,
    }

    students.forEach((student) => {
      const cgpa = student.academicInfo.cgpa
      if (cgpa >= 9.0) cgpaRanges["9.0-10.0"]++
      else if (cgpa >= 8.0) cgpaRanges["8.0-8.9"]++
      else if (cgpa >= 7.0) cgpaRanges["7.0-7.9"]++
      else if (cgpa >= 6.0) cgpaRanges["6.0-6.9"]++
      else cgpaRanges["Below 6.0"]++
    })

    const cgpaChartData = Object.entries(cgpaRanges).map(([range, count]) => ({
      range,
      students: count,
    }))

    // Fee status distribution
    const feeStatusData = {
      Clear: students.filter((s) => s.financialInfo.pendingAmount === 0).length,
      Partial: students.filter((s) => s.financialInfo.pendingAmount > 0 && s.financialInfo.paidAmount > 0).length,
      Pending: students.filter((s) => s.financialInfo.paidAmount === 0).length,
    }

    const feeStatusChartData = Object.entries(feeStatusData).map(([status, count], index) => ({
      status,
      students: count,
      color: status === "Clear" ? "#00C49F" : status === "Partial" ? "#FFBB28" : "#FF8042",
    }))

    return {
      departmentChartData,
      semesterChartData,
      cgpaChartData,
      feeStatusChartData,
    }
  }, [students])

  const stats = useMemo(() => {
    return {
      totalStudents: students.length,
      highPerformers: students.filter((s) => s.academicInfo.cgpa >= 8.0).length,
      withBacklogs: students.filter((s) => s.academicInfo.backlogs > 0).length,
      feesClear: students.filter((s) => s.financialInfo.pendingAmount === 0).length,
    }
  }, [students])

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold">Student Analytics</h3>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-primary">{stats.totalStudents}</div>
            <p className="text-xs text-muted-foreground">Total Students</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-green-600">{stats.highPerformers}</div>
            <p className="text-xs text-muted-foreground">High Performers (CGPA ≥ 8.0)</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-orange-600">{stats.withBacklogs}</div>
            <p className="text-xs text-muted-foreground">With Backlogs</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-blue-600">{stats.feesClear}</div>
            <p className="text-xs text-muted-foreground">Fees Clear</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Department Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Department Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={analyticsData.departmentChartData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ department, percent }) => `${department} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="students"
                >
                  {analyticsData.departmentChartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Semester Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Semester Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={analyticsData.semesterChartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="semester" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="students" fill="hsl(var(--primary))" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* CGPA Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>CGPA Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={analyticsData.cgpaChartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="range" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="students" fill="hsl(var(--primary))" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Fee Status Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Fee Status Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={analyticsData.feeStatusChartData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ status, percent }) => `${status} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="students"
                >
                  {analyticsData.feeStatusChartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
