"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts"
import { FileText, Download, TrendingUp, BookOpen, Users, Calendar } from "lucide-react"
import { useDataStore } from "@/lib/data-store"
import { useToast } from "@/hooks/use-toast"

export default function LibraryReportsPage() {
  const [reportPeriod, setReportPeriod] = useState("monthly")

  const monthlyIssueData = [
    { month: "Jan", issues: 245, returns: 230, overdue: 15 },
    { month: "Feb", issues: 280, returns: 265, overdue: 20 },
    { month: "Mar", issues: 320, returns: 310, overdue: 25 },
    { month: "Apr", issues: 290, returns: 275, overdue: 18 },
    { month: "May", issues: 350, returns: 340, overdue: 22 },
    { month: "Jun", issues: 380, returns: 370, overdue: 28 },
  ]

  const categoryData = [
    { name: "Computer Science", value: 450, color: "#0088FE" },
    { name: "Mathematics", value: 280, color: "#00C49F" },
    { name: "Physics", value: 220, color: "#FFBB28" },
    { name: "Chemistry", value: 180, color: "#FF8042" },
    { name: "Literature", value: 150, color: "#8884D8" },
    { name: "Others", value: 120, color: "#82CA9D" },
  ]

  const popularBooks = [
    { title: "Effective Java", issues: 45, category: "Computer Science" },
    { title: "Algorithms", issues: 38, category: "Computer Science" },
    { title: "Clean Code", issues: 35, category: "Computer Science" },
    { title: "Calculus", issues: 32, category: "Mathematics" },
    { title: "Physics Fundamentals", issues: 28, category: "Physics" },
  ]

  const membershipStats = [
    { department: "CSE", activeMembers: 450, totalIssues: 1250 },
    { department: "ECE", activeMembers: 380, totalIssues: 980 },
    { department: "MECH", activeMembers: 320, totalIssues: 750 },
    { department: "CIVIL", activeMembers: 290, totalIssues: 680 },
    { department: "EEE", activeMembers: 310, totalIssues: 720 },
  ]

  const totalBooks = 2500
  const totalMembers = 1750
  const currentIssues = 485
  const overdueBooks = 45

  const { exportLibraryReport } = useDataStore()
  const { toast } = useToast()

  const handleExportReport = async () => {
    try {
      const csvData = await exportLibraryReport(reportPeriod)

      const blob = new Blob([csvData], { type: "text/csv" })
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = `library-report-${reportPeriod}-${new Date().toISOString().split("T")[0]}.csv`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      window.URL.revokeObjectURL(url)

      toast({
        title: "Export Successful",
        description: "Library report has been exported successfully.",
      })
    } catch (error) {
      toast({
        title: "Export Failed",
        description: "Failed to export library report. Please try again.",
        variant: "destructive",
      })
    }
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Library Reports</h1>
            <p className="text-muted-foreground mt-1">Comprehensive library analytics and insights.</p>
          </div>
          <div className="flex gap-2">
            <Select value={reportPeriod} onValueChange={setReportPeriod}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="monthly">Monthly</SelectItem>
                <SelectItem value="quarterly">Quarterly</SelectItem>
                <SelectItem value="yearly">Yearly</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" className="gap-2 bg-transparent" onClick={handleExportReport}>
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
                <BookOpen className="h-8 w-8 text-blue-600" />
                <div>
                  <div className="text-2xl font-bold text-blue-600">{totalBooks.toLocaleString()}</div>
                  <p className="text-xs text-muted-foreground">Total Books</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-2">
                <Users className="h-8 w-8 text-green-600" />
                <div>
                  <div className="text-2xl font-bold text-green-600">{totalMembers.toLocaleString()}</div>
                  <p className="text-xs text-muted-foreground">Active Members</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-2">
                <TrendingUp className="h-8 w-8 text-purple-600" />
                <div>
                  <div className="text-2xl font-bold text-purple-600">{currentIssues}</div>
                  <p className="text-xs text-muted-foreground">Current Issues</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-2">
                <Calendar className="h-8 w-8 text-red-600" />
                <div>
                  <div className="text-2xl font-bold text-red-600">{overdueBooks}</div>
                  <p className="text-xs text-muted-foreground">Overdue Books</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Monthly Issue Trends */}
          <Card>
            <CardHeader>
              <CardTitle>Monthly Issue Trends</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={monthlyIssueData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="issues" stroke="#3b82f6" strokeWidth={2} name="Issues" />
                  <Line type="monotone" dataKey="returns" stroke="#10b981" strokeWidth={2} name="Returns" />
                  <Line type="monotone" dataKey="overdue" stroke="#ef4444" strokeWidth={2} name="Overdue" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Category Distribution */}
          <Card>
            <CardHeader>
              <CardTitle>Books by Category</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Popular Books */}
          <Card>
            <CardHeader>
              <CardTitle>Most Popular Books</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {popularBooks.map((book, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <div className="font-medium">{book.title}</div>
                      <div className="text-sm text-muted-foreground">{book.category}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-lg">{book.issues}</div>
                      <div className="text-sm text-muted-foreground">issues</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Department-wise Membership */}
          <Card>
            <CardHeader>
              <CardTitle>Department-wise Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={membershipStats}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="department" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="activeMembers" fill="#3b82f6" name="Active Members" />
                  <Bar dataKey="totalIssues" fill="#10b981" name="Total Issues" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Quick Reports */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Reports</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Button variant="outline" className="h-20 flex-col gap-2 bg-transparent">
                <FileText className="h-6 w-6" />
                <span className="text-sm">Overdue Report</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col gap-2 bg-transparent">
                <TrendingUp className="h-6 w-6" />
                <span className="text-sm">Usage Statistics</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col gap-2 bg-transparent">
                <BookOpen className="h-6 w-6" />
                <span className="text-sm">Inventory Report</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col gap-2 bg-transparent">
                <Users className="h-6 w-6" />
                <span className="text-sm">Member Activity</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col gap-2 bg-transparent">
                <Calendar className="h-6 w-6" />
                <span className="text-sm">Fine Collection</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col gap-2 bg-transparent">
                <FileText className="h-6 w-6" />
                <span className="text-sm">Acquisition Report</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
