"use client"

import { useMemo } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { useDataStore } from "@/lib/data-store"
import {
  Bar,
  BarChart,
  Line,
  LineChart,
  Pie,
  PieChart,
  Cell,
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts"
import { useState } from "react"

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#8884D8", "#82CA9D"]

export function InteractiveFinanceCharts() {
  const { payments, students } = useDataStore()
  const [timeRange, setTimeRange] = useState("6months")

  const chartData = useMemo(() => {
    const now = new Date()
    const monthsBack = timeRange === "6months" ? 6 : timeRange === "12months" ? 12 : 3

    // Generate monthly data from actual payments
    const monthlyData = []
    for (let i = monthsBack - 1; i >= 0; i--) {
      const date = new Date(now.getFullYear(), now.getMonth() - i, 1)
      const monthName = date.toLocaleDateString("en-US", { month: "short" })
      const year = date.getFullYear()

      const monthPayments = payments.filter((payment) => {
        const paymentDate = new Date(payment.paymentDate)
        return paymentDate.getMonth() === date.getMonth() && paymentDate.getFullYear() === year
      })

      const totalCollection = monthPayments.reduce((sum, payment) => sum + payment.amount, 0)

      monthlyData.push({
        month: monthName,
        collection: totalCollection,
        payments: monthPayments.length,
      })
    }

    // Department-wise collection from students' financial data
    const departmentCollection = students.reduce(
      (acc, student) => {
        if (!acc[student.department]) {
          acc[student.department] = 0
        }
        acc[student.department] += student.financialInfo.paidAmount
        return acc
      },
      {} as Record<string, number>,
    )

    const departmentData = Object.entries(departmentCollection).map(([dept, amount]) => ({
      department: dept,
      amount: amount / 1000, // Convert to thousands
      color: COLORS[Object.keys(departmentCollection).indexOf(dept) % COLORS.length],
    }))

    // Payment method distribution
    const paymentMethodData = payments.reduce(
      (acc, payment) => {
        acc[payment.paymentMethod] = (acc[payment.paymentMethod] || 0) + payment.amount
        return acc
      },
      {} as Record<string, number>,
    )

    const methodData = Object.entries(paymentMethodData).map(([method, amount], index) => ({
      method: method.toUpperCase(),
      amount: amount / 1000,
      color: COLORS[index % COLORS.length],
    }))

    return { monthlyData, departmentData, methodData }
  }, [payments, students, timeRange])

  const totalCollection = useMemo(() => {
    return payments.reduce((sum, payment) => sum + payment.amount, 0)
  }, [payments])

  const pendingAmount = useMemo(() => {
    return students.reduce((sum, student) => sum + student.financialInfo.pendingAmount, 0)
  }, [students])

  return (
    <div className="space-y-6">
      {/* Controls */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Financial Analytics</h3>
        <Select value={timeRange} onValueChange={setTimeRange}>
          <SelectTrigger className="w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="3months">Last 3 Months</SelectItem>
            <SelectItem value="6months">Last 6 Months</SelectItem>
            <SelectItem value="12months">Last 12 Months</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-green-600">₹{(totalCollection / 100000).toFixed(1)}L</div>
            <p className="text-xs text-muted-foreground">Total Collection</p>
            <Badge variant="secondary" className="mt-2">
              {payments.length} Payments
            </Badge>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-red-600">₹{(pendingAmount / 100000).toFixed(1)}L</div>
            <p className="text-xs text-muted-foreground">Pending Amount</p>
            <Badge variant="secondary" className="mt-2">
              {students.filter((s) => s.financialInfo.pendingAmount > 0).length} Students
            </Badge>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-blue-600">
              {totalCollection > 0 ? Math.round((totalCollection / (totalCollection + pendingAmount)) * 100) : 0}%
            </div>
            <p className="text-xs text-muted-foreground">Collection Rate</p>
            <Badge variant="secondary" className="mt-2">
              Live Data
            </Badge>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Collection Trend */}
        <Card>
          <CardHeader>
            <CardTitle>Monthly Collection Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={chartData.monthlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip
                  formatter={(value, name) => [
                    name === "collection" ? `₹${Number(value).toLocaleString()}` : value,
                    name === "collection" ? "Collection" : "Payments",
                  ]}
                />
                <Line type="monotone" dataKey="collection" stroke="hsl(var(--primary))" strokeWidth={2} />
              </LineChart>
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
              <BarChart data={chartData.departmentData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="department" />
                <YAxis />
                <Tooltip formatter={(value) => [`₹${value}K`, "Collection"]} />
                <Bar dataKey="amount" fill="hsl(var(--primary))" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Payment Method Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Payment Method Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={chartData.methodData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ method, percent }) => `${method} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="amount"
                >
                  {chartData.methodData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [`₹${value}K`, "Amount"]} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Collection vs Pending */}
        <Card>
          <CardHeader>
            <CardTitle>Collection vs Pending Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart
                data={[
                  { name: "Collected", amount: totalCollection / 1000, color: "#00C49F" },
                  { name: "Pending", amount: pendingAmount / 1000, color: "#FF8042" },
                ]}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip formatter={(value) => [`₹${value}K`, "Amount"]} />
                <Bar dataKey="amount" fill="hsl(var(--primary))" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
