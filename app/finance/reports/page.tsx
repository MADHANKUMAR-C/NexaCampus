"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts"
import { FileText, Download, TrendingUp, DollarSign, Users, Calendar } from "lucide-react"
import { useDataStore } from "@/lib/data-store"
import { useToast } from "@/hooks/use-toast"

export default function FinanceReportsPage() {
  const [reportType, setReportType] = useState("monthly")
  const [academicYear, setAcademicYear] = useState("2023-24")

  const monthlyData = [
    { month: "Apr", collected: 2400000, pending: 400000 },
    { month: "May", collected: 2200000, pending: 600000 },
    { month: "Jun", collected: 2800000, pending: 200000 },
    { month: "Jul", collected: 3200000, pending: 300000 },
    { month: "Aug", collected: 2900000, pending: 500000 },
    { month: "Sep", collected: 3100000, pending: 400000 },
    { month: "Oct", collected: 2700000, pending: 700000 },
    { month: "Nov", collected: 3300000, pending: 200000 },
    { month: "Dec", collected: 3000000, pending: 400000 },
    { month: "Jan", collected: 2800000, pending: 600000 },
    { month: "Feb", collected: 3200000, pending: 300000 },
    { month: "Mar", collected: 3400000, pending: 100000 },
  ]

  const departmentData = [
    { name: "CSE", value: 8500000, color: "#0088FE" },
    { name: "ECE", value: 6200000, color: "#00C49F" },
    { name: "MECH", value: 5800000, color: "#FFBB28" },
    { name: "CIVIL", value: 4900000, color: "#FF8042" },
    { name: "EEE", value: 5200000, color: "#8884D8" },
  ]

  const feeCategories = [
    { category: "Tuition Fee", amount: 18500000, percentage: 65 },
    { category: "Hostel Fee", amount: 4200000, percentage: 15 },
    { category: "Lab Fee", amount: 2800000, percentage: 10 },
    { category: "Library Fee", amount: 1400000, percentage: 5 },
    { category: "Transport Fee", amount: 1400000, percentage: 5 },
  ]

  const totalCollected = monthlyData.reduce((sum, item) => sum + item.collected, 0)
  const totalPending = monthlyData.reduce((sum, item) => sum + item.pending, 0)
  const collectionRate = Math.round((totalCollected / (totalCollected + totalPending)) * 100)

  const { exportFinanceReport } = useDataStore()
  const { toast } = useToast()

  const handleExportReport = async () => {
    try {
      const csvData = await exportFinanceReport(academicYear, reportType)

      const blob = new Blob([csvData], { type: "text/csv" })
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = `finance-report-${academicYear}-${new Date().toISOString().split("T")[0]}.csv`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      window.URL.revokeObjectURL(url)

      toast({
        title: "Export Successful",
        description: "Finance report has been exported successfully.",
      })
    } catch (error) {
      toast({
        title: "Export Failed",
        description: "Failed to export finance report. Please try again.",
        variant: "destructive",
      })
    }
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Financial Reports</h1>
            <p className="text-muted-foreground mt-1">Comprehensive financial analytics and reports.</p>
          </div>
          <div className="flex gap-2">
            <Select value={academicYear} onValueChange={setAcademicYear}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="2023-24">2023-24</SelectItem>
                <SelectItem value="2022-23">2022-23</SelectItem>
                <SelectItem value="2021-22">2021-22</SelectItem>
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
                <DollarSign className="h-8 w-8 text-green-600" />
                <div>
                  <div className="text-2xl font-bold text-green-600">₹{(totalCollected / 10000000).toFixed(1)}Cr</div>
                  <p className="text-xs text-muted-foreground">Total Collected</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-2">
                <TrendingUp className="h-8 w-8 text-blue-600" />
                <div>
                  <div className="text-2xl font-bold text-blue-600">{collectionRate}%</div>
                  <p className="text-xs text-muted-foreground">Collection Rate</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-2">
                <Users className="h-8 w-8 text-purple-600" />
                <div>
                  <div className="text-2xl font-bold text-purple-600">2,847</div>
                  <p className="text-xs text-muted-foreground">Fee Paying Students</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-2">
                <Calendar className="h-8 w-8 text-orange-600" />
                <div>
                  <div className="text-2xl font-bold text-orange-600">₹{(totalPending / 10000000).toFixed(1)}Cr</div>
                  <p className="text-xs text-muted-foreground">Pending Amount</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Monthly Collection Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Monthly Fee Collection</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis tickFormatter={(value) => `₹${(value / 100000).toFixed(0)}L`} />
                  <Tooltip formatter={(value) => [`₹${((value as number) / 100000).toFixed(1)}L`, ""]} />
                  <Bar dataKey="collected" fill="#10b981" name="Collected" />
                  <Bar dataKey="pending" fill="#f59e0b" name="Pending" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Department-wise Collection */}
          <Card>
            <CardHeader>
              <CardTitle>Department-wise Collection</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={departmentData}
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  >
                    {departmentData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => [`₹${((value as number) / 100000).toFixed(1)}L`, ""]} />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Fee Categories Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Fee Categories Breakdown
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {feeCategories.map((category, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-medium">{category.category}</span>
                    <div className="flex items-center gap-4">
                      <span className="text-sm text-muted-foreground">{category.percentage}%</span>
                      <span className="font-bold">₹{(category.amount / 100000).toFixed(1)}L</span>
                    </div>
                  </div>
                  <Progress value={category.percentage} className="h-2" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Reports */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Reports</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Button variant="outline" className="h-20 flex-col gap-2 bg-transparent">
                <FileText className="h-6 w-6" />
                <span className="text-sm">Outstanding Dues</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col gap-2 bg-transparent">
                <TrendingUp className="h-6 w-6" />
                <span className="text-sm">Collection Trends</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col gap-2 bg-transparent">
                <Users className="h-6 w-6" />
                <span className="text-sm">Defaulter List</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col gap-2 bg-transparent">
                <DollarSign className="h-6 w-6" />
                <span className="text-sm">Payment Methods</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col gap-2 bg-transparent">
                <Calendar className="h-6 w-6" />
                <span className="text-sm">Monthly Summary</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col gap-2 bg-transparent">
                <FileText className="h-6 w-6" />
                <span className="text-sm">Audit Report</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
