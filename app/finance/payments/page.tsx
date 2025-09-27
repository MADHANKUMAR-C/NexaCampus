"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CreditCard, Search, Download, Eye, CheckCircle, XCircle, Clock } from "lucide-react"
import { format } from "date-fns"

export default function PaymentsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")

  const payments = [
    {
      id: "PAY001",
      transactionId: "TXN123456789",
      studentId: "CSE2021001",
      studentName: "Alice Johnson",
      amount: 85000,
      paymentMethod: "Online Banking",
      paymentDate: new Date("2024-01-10"),
      status: "completed",
      feeType: "Semester Fee",
      gateway: "Razorpay",
      reference: "pay_123456789",
    },
    {
      id: "PAY002",
      transactionId: "TXN123456790",
      studentId: "CSE2021002",
      studentName: "Bob Smith",
      amount: 50000,
      paymentMethod: "Bank Transfer",
      paymentDate: new Date("2023-12-20"),
      status: "completed",
      feeType: "Semester Fee",
      gateway: "Bank Transfer",
      reference: "NEFT123456",
    },
    {
      id: "PAY003",
      transactionId: "TXN123456791",
      studentId: "CSE2021005",
      studentName: "Eve Johnson",
      amount: 25000,
      paymentMethod: "Credit Card",
      paymentDate: new Date("2024-02-15"),
      status: "pending",
      feeType: "Hostel Fee",
      gateway: "Stripe",
      reference: "pi_123456789",
    },
    {
      id: "PAY004",
      transactionId: "TXN123456792",
      studentId: "CSE2021006",
      studentName: "Frank Wilson",
      amount: 15000,
      paymentMethod: "UPI",
      paymentDate: new Date("2024-02-14"),
      status: "failed",
      feeType: "Library Fee",
      gateway: "PhonePe",
      reference: "upi_123456789",
    },
  ]

  const getStatusColor = (status: string) => {
    const colors = {
      completed: "bg-green-100 text-green-800",
      pending: "bg-yellow-100 text-yellow-800",
      failed: "bg-red-100 text-red-800",
      refunded: "bg-blue-100 text-blue-800",
    }
    return colors[status as keyof typeof colors] || "bg-gray-100 text-gray-800"
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="h-4 w-4" />
      case "failed":
        return <XCircle className="h-4 w-4" />
      default:
        return <Clock className="h-4 w-4" />
    }
  }

  const filteredPayments = payments.filter((payment) => {
    const matchesSearch =
      payment.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      payment.transactionId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      payment.studentId.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || payment.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const totalAmount = payments.filter((p) => p.status === "completed").reduce((sum, payment) => sum + payment.amount, 0)

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Payment Management</h1>
            <p className="text-muted-foreground mt-1">Track and manage all payment transactions.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="gap-2 bg-transparent">
              <Download className="h-4 w-4" />
              Export Transactions
            </Button>
            <Button className="gap-2">
              <CreditCard className="h-4 w-4" />
              Process Payment
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-green-600">₹{(totalAmount / 100000).toFixed(1)}L</div>
              <p className="text-xs text-muted-foreground">Total Processed</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-blue-600">
                {payments.filter((p) => p.status === "completed").length}
              </div>
              <p className="text-xs text-muted-foreground">Successful</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-yellow-600">
                {payments.filter((p) => p.status === "pending").length}
              </div>
              <p className="text-xs text-muted-foreground">Pending</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-red-600">
                {payments.filter((p) => p.status === "failed").length}
              </div>
              <p className="text-xs text-muted-foreground">Failed</p>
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
                  placeholder="Search transactions..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="failed">Failed</SelectItem>
                  <SelectItem value="refunded">Refunded</SelectItem>
                </SelectContent>
              </Select>
              <Input type="date" className="w-40" />
            </div>
          </CardContent>
        </Card>

        {/* Payments Table */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CreditCard className="h-5 w-5" />
              Payment Transactions ({filteredPayments.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Transaction Details</TableHead>
                  <TableHead>Student</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Payment Method</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredPayments.map((payment) => (
                  <TableRow key={payment.id}>
                    <TableCell>
                      <div>
                        <div className="font-medium">{payment.transactionId}</div>
                        <div className="text-sm text-muted-foreground">{payment.feeType}</div>
                        <div className="text-sm text-muted-foreground">Ref: {payment.reference}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">{payment.studentName}</div>
                        <div className="text-sm text-muted-foreground">{payment.studentId}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="font-bold text-lg">₹{payment.amount.toLocaleString()}</div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">{payment.paymentMethod}</div>
                        <div className="text-sm text-muted-foreground">{payment.gateway}</div>
                      </div>
                    </TableCell>
                    <TableCell>{format(payment.paymentDate, "MMM d, yyyy")}</TableCell>
                    <TableCell>
                      <Badge variant="secondary" className={getStatusColor(payment.status)}>
                        <div className="flex items-center gap-1">
                          {getStatusIcon(payment.status)}
                          {payment.status}
                        </div>
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-1">
                        <Button variant="outline" size="sm" title="View Details">
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button variant="outline" size="sm" title="Download Receipt">
                          <Download className="h-3 w-3" />
                        </Button>
                        {payment.status === "failed" && (
                          <Button
                            variant="outline"
                            size="sm"
                            title="Retry Payment"
                            className="text-blue-600 bg-transparent"
                          >
                            <CreditCard className="h-3 w-3" />
                          </Button>
                        )}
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
