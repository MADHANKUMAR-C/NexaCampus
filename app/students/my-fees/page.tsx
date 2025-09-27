"use client"
import { useState } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Progress } from "@/components/ui/progress"
import { FeePaymentModal } from "@/components/finance/fee-payment-modal"
import { DollarSign, Download, CreditCard, AlertCircle, CheckCircle, Clock, FileText } from "lucide-react"
import { format } from "date-fns"
import { useToast } from "@/hooks/use-toast"
import {
  generateCSVReport,
  downloadCSV,
  generateReceiptHTML,
  type Transaction,
  type PaymentReport,
} from "@/lib/payment-utils"

export default function MyFeesPage() {
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false)
  const [selectedPayment, setSelectedPayment] = useState<any>(null)
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const { toast } = useToast()

  // Mock fee data for the student
  const feeStructure = {
    tuitionFee: 75000,
    labFee: 5000,
    libraryFee: 2000,
    examFee: 3000,
    total: 85000,
  }

  const [paymentHistory, setPaymentHistory] = useState([
    {
      id: "PAY001",
      semester: "Semester 1",
      amount: 85000,
      paidAmount: 85000,
      pendingAmount: 0,
      dueDate: new Date("2023-07-15"),
      paidDate: new Date("2023-07-10"),
      status: "paid",
      paymentMethod: "Online Banking",
      transactionId: "TXN123456789",
    },
    {
      id: "PAY002",
      semester: "Semester 2",
      amount: 85000,
      paidAmount: 85000,
      pendingAmount: 0,
      dueDate: new Date("2024-01-15"),
      paidDate: new Date("2024-01-12"),
      status: "paid",
      paymentMethod: "Credit Card",
      transactionId: "TXN987654321",
    },
    {
      id: "PAY003",
      semester: "Semester 3",
      amount: 85000,
      paidAmount: 50000,
      pendingAmount: 35000,
      dueDate: new Date("2024-07-15"),
      paidDate: new Date("2024-06-20"),
      status: "partial",
      paymentMethod: "Bank Transfer",
      transactionId: "TXN456789123",
    },
    {
      id: "PAY004",
      semester: "Semester 4",
      amount: 85000,
      paidAmount: 0,
      pendingAmount: 85000,
      dueDate: new Date("2025-01-15"),
      paidDate: null,
      status: "pending",
      paymentMethod: null,
      transactionId: null,
    },
  ])

  const totalPaid = paymentHistory.reduce((sum, payment) => sum + payment.paidAmount, 0)
  const totalPending = paymentHistory.reduce((sum, payment) => sum + payment.pendingAmount, 0)
  const totalAmount = paymentHistory.reduce((sum, payment) => sum + payment.amount, 0)

  const handlePaymentSuccess = (transactionData: Transaction) => {
    // Update payment history
    setPaymentHistory((prev) =>
      prev.map((payment) => {
        if (payment.id === selectedPayment?.id) {
          const newPaidAmount = payment.paidAmount + transactionData.amount
          const newPendingAmount = payment.amount - newPaidAmount
          return {
            ...payment,
            paidAmount: newPaidAmount,
            pendingAmount: newPendingAmount,
            status: newPendingAmount === 0 ? "paid" : "partial",
            paidDate: new Date(),
            paymentMethod: transactionData.paymentMethod,
            transactionId: transactionData.transactionId,
          }
        }
        return payment
      }),
    )

    // Add to transactions list
    setTransactions((prev) => [...prev, transactionData])

    setIsPaymentModalOpen(false)
    setSelectedPayment(null)
  }

  const handleDownloadReport = () => {
    const report: PaymentReport = {
      studentId: "STU001",
      studentName: "John Doe",
      transactions: transactions,
      totalPaid: totalPaid,
      totalPending: totalPending,
      generatedAt: new Date(),
    }

    const csvContent = generateCSVReport(report)
    const filename = `fee-report-${new Date().toISOString().split("T")[0]}.csv`
    downloadCSV(csvContent, filename)

    toast({
      title: "Report Downloaded",
      description: "Your fee payment report has been downloaded successfully.",
    })
  }

  const handleDownloadReceipt = (payment: any) => {
    if (!payment.transactionId) return

    const transaction: Transaction = {
      transactionId: payment.transactionId,
      semester: payment.semester,
      amount: payment.paidAmount,
      paymentMethod: payment.paymentMethod,
      timestamp: payment.paidDate,
      status: "success",
      breakdown: feeStructure,
    }

    const receiptHTML = generateReceiptHTML(transaction, "John Doe")
    const blob = new Blob([receiptHTML], { type: "text/html" })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = `receipt-${payment.transactionId}.html`
    link.click()
    URL.revokeObjectURL(url)

    toast({
      title: "Receipt Downloaded",
      description: "Payment receipt has been downloaded successfully.",
    })
  }

  const handlePayNow = (payment: any) => {
    setSelectedPayment(payment)
    setIsPaymentModalOpen(true)
  }

  const getStatusColor = (status: string) => {
    const colors = {
      paid: "bg-green-100 text-green-800",
      partial: "bg-yellow-100 text-yellow-800",
      pending: "bg-blue-100 text-blue-800",
      overdue: "bg-red-100 text-red-800",
    }
    return colors[status as keyof typeof colors] || "bg-gray-100 text-gray-800"
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "paid":
        return <CheckCircle className="h-4 w-4" />
      case "partial":
        return <Clock className="h-4 w-4" />
      case "pending":
        return <AlertCircle className="h-4 w-4" />
      default:
        return <AlertCircle className="h-4 w-4" />
    }
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">My Fees</h1>
            <p className="text-muted-foreground mt-1">View and manage your fee payments.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="gap-2 bg-transparent" onClick={handleDownloadReport}>
              <FileText className="h-4 w-4" />
              Download Report
            </Button>
            <Button
              className="gap-2"
              onClick={() => {
                const pendingPayment = paymentHistory.find((p) => p.pendingAmount > 0)
                if (pendingPayment) {
                  handlePayNow(pendingPayment)
                }
              }}
            >
              <CreditCard className="h-4 w-4" />
              Pay Now
            </Button>
          </div>
        </div>

        {/* Fee Summary */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-green-600">₹{(totalPaid / 100000).toFixed(1)}L</div>
              <p className="text-xs text-muted-foreground">Total Paid</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-red-600">₹{(totalPending / 100000).toFixed(1)}L</div>
              <p className="text-xs text-muted-foreground">Total Pending</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-blue-600">{Math.round((totalPaid / totalAmount) * 100)}%</div>
              <p className="text-xs text-muted-foreground">Payment Progress</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-purple-600">
                {paymentHistory.filter((p) => p.status === "paid").length}
              </div>
              <p className="text-xs text-muted-foreground">Semesters Paid</p>
            </CardContent>
          </Card>
        </div>

        {/* Current Semester Fee Structure */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <DollarSign className="h-5 w-5" />
              Current Semester Fee Structure
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                  <span className="font-medium">Tuition Fee</span>
                  <span className="font-bold">₹{feeStructure.tuitionFee.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                  <span className="font-medium">Lab Fee</span>
                  <span className="font-bold">₹{feeStructure.labFee.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                  <span className="font-medium">Library Fee</span>
                  <span className="font-bold">₹{feeStructure.libraryFee.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                  <span className="font-medium">Exam Fee</span>
                  <span className="font-bold">₹{feeStructure.examFee.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-primary/10 rounded-lg border-2 border-primary/20">
                  <span className="font-bold text-lg">Total Amount</span>
                  <span className="font-bold text-lg text-primary">₹{feeStructure.total.toLocaleString()}</span>
                </div>
              </div>
              <div className="space-y-4">
                <div className="p-4 bg-blue-50 rounded-lg">
                  <h3 className="font-semibold text-blue-800 mb-2">Payment Options</h3>
                  <ul className="text-sm text-blue-700 space-y-1">
                    <li>• Online Banking</li>
                    <li>• Credit/Debit Card</li>
                    <li>• UPI Payment</li>
                    <li>• Bank Transfer</li>
                    <li>• Cash Payment at Office</li>
                  </ul>
                </div>
                <div className="p-4 bg-yellow-50 rounded-lg">
                  <h3 className="font-semibold text-yellow-800 mb-2">Important Notes</h3>
                  <ul className="text-sm text-yellow-700 space-y-1">
                    <li>• Late payment charges: ₹500/month</li>
                    <li>• Installment facility available</li>
                    <li>• Keep payment receipts safe</li>
                  </ul>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Payment History */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CreditCard className="h-5 w-5" />
              Payment History
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Semester</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Payment Progress</TableHead>
                  <TableHead>Due Date</TableHead>
                  <TableHead>Payment Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paymentHistory.map((payment) => {
                  const paymentPercentage = Math.round((payment.paidAmount / payment.amount) * 100)
                  return (
                    <TableRow key={payment.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium">{payment.semester}</div>
                          <div className="text-sm text-muted-foreground">{payment.id}</div>
                          {payment.transactionId && (
                            <div className="text-xs text-blue-600 font-mono">{payment.transactionId}</div>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">₹{payment.amount.toLocaleString()}</div>
                          <div className="text-sm text-green-600">Paid: ₹{payment.paidAmount.toLocaleString()}</div>
                          {payment.pendingAmount > 0 && (
                            <div className="text-sm text-red-600">
                              Pending: ₹{payment.pendingAmount.toLocaleString()}
                            </div>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-2">
                          <Progress value={paymentPercentage} className="h-2" />
                          <div className="text-sm text-muted-foreground">{paymentPercentage}% completed</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="font-medium">{format(payment.dueDate, "MMM d, yyyy")}</div>
                      </TableCell>
                      <TableCell>
                        {payment.paidDate ? (
                          <div>
                            <div className="font-medium">{format(payment.paidDate, "MMM d, yyyy")}</div>
                            {payment.paymentMethod && (
                              <div className="text-sm text-muted-foreground">{payment.paymentMethod}</div>
                            )}
                          </div>
                        ) : (
                          <span className="text-muted-foreground">-</span>
                        )}
                      </TableCell>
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
                          {payment.status === "paid" || payment.paidAmount > 0 ? (
                            <Button
                              variant="outline"
                              size="sm"
                              title="Download Receipt"
                              onClick={() => handleDownloadReceipt(payment)}
                            >
                              <Download className="h-3 w-3" />
                            </Button>
                          ) : null}
                          {payment.pendingAmount > 0 && (
                            <Button
                              variant="outline"
                              size="sm"
                              title="Pay Now"
                              className="text-green-600 bg-transparent"
                              onClick={() => handlePayNow(payment)}
                            >
                              <CreditCard className="h-3 w-3" />
                            </Button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Pending Payment Alert */}
        {totalPending > 0 && (
          <Card className="border-red-200 bg-red-50">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-red-800">
                  <AlertCircle className="h-5 w-5" />
                  <div>
                    <p className="font-medium">Payment Due</p>
                    <p className="text-sm">
                      You have ₹{totalPending.toLocaleString()} pending payment. Pay before the due date to avoid late
                      fees.
                    </p>
                  </div>
                </div>
                <Button
                  className="bg-red-600 hover:bg-red-700"
                  onClick={() => {
                    const pendingPayment = paymentHistory.find((p) => p.pendingAmount > 0)
                    if (pendingPayment) {
                      handlePayNow(pendingPayment)
                    }
                  }}
                >
                  Pay Now
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {selectedPayment && (
          <FeePaymentModal
            isOpen={isPaymentModalOpen}
            onClose={() => {
              setIsPaymentModalOpen(false)
              setSelectedPayment(null)
            }}
            feeDetails={{
              semester: selectedPayment.semester,
              totalAmount: selectedPayment.amount,
              pendingAmount: selectedPayment.pendingAmount,
              breakdown: feeStructure,
            }}
            onPaymentSuccess={handlePaymentSuccess}
          />
        )}
      </div>
    </DashboardLayout>
  )
}
