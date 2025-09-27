"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { PaymentForm } from "@/components/finance/payment-form"
import { InteractiveFinanceCharts } from "@/components/charts/interactive-finance-charts"
import { useDataStore } from "@/lib/data-store"
import { useToast } from "@/hooks/use-toast"
import { mockFinancialStats, mockFeeStructures } from "@/lib/mock-data"
import { DollarSign, Users, Plus, FileText, CreditCard, Receipt } from "lucide-react"

export default function FinancePage() {
  const [stats] = useState(mockFinancialStats)
  const [feeStructures] = useState(mockFeeStructures)
  const [isPaymentDialogOpen, setIsPaymentDialogOpen] = useState(false)

  const { payments, addPayment } = useDataStore()
  const { toast } = useToast()

  const monthlyData = [
    { month: "Jan", collection: 180000 },
    { month: "Feb", collection: 220000 },
    { month: "Mar", collection: 195000 },
    { month: "Apr", collection: 240000 },
    { month: "May", collection: 210000 },
    { month: "Jun", collection: 185000 },
  ]

  const departmentData = Object.entries(stats.departmentWiseCollection).map(([dept, amount]) => ({
    department: dept,
    amount: amount / 1000, // Convert to thousands for better display
  }))

  const handleRecordPayment = (paymentData: any) => {
    const newPayment = {
      id: Date.now().toString(),
      studentId: paymentData.studentId,
      feeId: "1", // This would be determined based on student and fee structure
      amount: Number.parseFloat(paymentData.amount),
      paymentMethod: paymentData.paymentMethod,
      transactionId: paymentData.transactionId || `TXN${Date.now()}`,
      receiptNumber: `RCP${Date.now()}`,
      paymentDate: new Date(),
      processedBy: "current-user@college.edu", // This would come from auth context
      status: "success" as const,
      remarks: paymentData.remarks || "Payment recorded via ERP system",
    }

    addPayment(newPayment)
    setIsPaymentDialogOpen(false)

    toast({
      title: "Payment Recorded",
      description: `Payment of ₹${newPayment.amount.toLocaleString()} recorded successfully. Receipt: ${newPayment.receiptNumber}`,
    })
  }

  const handleGenerateReport = () => {
    toast({
      title: "Report Generated",
      description: "Financial report has been generated and will be downloaded shortly.",
    })
  }

  const handleEditFeeStructure = (structureId: string) => {
    const structure = feeStructures.find((s) => s.id === structureId)
    toast({
      title: "Edit Fee Structure",
      description: `Opening fee structure editor for ${structure?.department} - Semester ${structure?.semester}`,
    })
  }

  const getPaymentMethodColor = (method: string) => {
    const colors: Record<string, string> = {
      cash: "bg-green-100 text-green-800",
      card: "bg-blue-100 text-blue-800",
      upi: "bg-purple-100 text-purple-800",
      netbanking: "bg-orange-100 text-orange-800",
      cheque: "bg-gray-100 text-gray-800",
    }
    return colors[method] || "bg-gray-100 text-gray-800"
  }

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      success: "bg-green-100 text-green-800",
      pending: "bg-yellow-100 text-yellow-800",
      failed: "bg-red-100 text-red-800",
    }
    return colors[status] || "bg-gray-100 text-gray-800"
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Financial Management</h1>
            <p className="text-muted-foreground mt-1">Manage fees, payments, scholarships, and financial reports.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleGenerateReport}>
              <FileText className="h-4 w-4 mr-2" />
              Generate Report
            </Button>
            <Dialog open={isPaymentDialogOpen} onOpenChange={setIsPaymentDialogOpen}>
              <DialogTrigger asChild>
                <Button className="gap-2">
                  <Plus className="h-4 w-4" />
                  Record Payment
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Record New Payment</DialogTitle>
                </DialogHeader>
                <PaymentForm onSubmit={handleRecordPayment} />
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Interactive Charts */}
        <InteractiveFinanceCharts />

        {/* Main Content Tabs */}
        <Tabs defaultValue="payments" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="payments">Recent Payments</TabsTrigger>
            <TabsTrigger value="fees">Fee Structure</TabsTrigger>
            <TabsTrigger value="outstanding">Outstanding</TabsTrigger>
            <TabsTrigger value="reports">Reports</TabsTrigger>
          </TabsList>

          <TabsContent value="payments" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Receipt className="h-5 w-5" />
                  Recent Payments ({payments.length})
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {payments.slice(0, 10).map((payment) => (
                    <div key={payment.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className="p-2 bg-primary/10 rounded-lg">
                          <CreditCard className="h-4 w-4 text-primary" />
                        </div>
                        <div>
                          <div className="font-medium">₹{payment.amount.toLocaleString()}</div>
                          <div className="text-sm text-muted-foreground">Receipt: {payment.receiptNumber}</div>
                          <div className="text-xs text-muted-foreground">
                            Student ID: {payment.studentId} • {payment.paymentDate.toLocaleDateString()}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="secondary" className={getPaymentMethodColor(payment.paymentMethod)}>
                          {payment.paymentMethod.toUpperCase()}
                        </Badge>
                        <Badge variant="secondary" className={getStatusColor(payment.status)}>
                          {payment.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="fees" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {feeStructures.map((structure) => (
                <Card key={structure.id}>
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span>{structure.department}</span>
                      <Badge variant="outline">Sem {structure.semester}</Badge>
                    </CardTitle>
                    <p className="text-sm text-muted-foreground">AY: {structure.academicYear}</p>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Tuition Fee</span>
                        <span className="font-medium">₹{structure.tuitionFee.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Hostel Fee</span>
                        <span className="font-medium">₹{structure.hostelFee.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Transport Fee</span>
                        <span className="font-medium">₹{structure.transportFee.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Library Fee</span>
                        <span className="font-medium">₹{structure.libraryFee.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Exam Fee</span>
                        <span className="font-medium">₹{structure.examFee.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Miscellaneous</span>
                        <span className="font-medium">₹{structure.miscellaneousFee.toLocaleString()}</span>
                      </div>
                      <hr />
                      <div className="flex justify-between font-semibold text-primary">
                        <span>Total Fee</span>
                        <span>₹{structure.totalFee.toLocaleString()}</span>
                      </div>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full bg-transparent"
                      onClick={() => handleEditFeeStructure(structure.id)}
                    >
                      Edit Structure
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="outstanding" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Outstanding Payments</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <DollarSign className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">Outstanding payments tracking coming soon</p>
                  <Button variant="outline" className="mt-4 bg-transparent">
                    View Outstanding
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reports" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card className="hover:shadow-md transition-shadow cursor-pointer">
                <CardContent className="pt-6">
                  <div className="text-center">
                    <FileText className="h-8 w-8 text-primary mx-auto mb-3" />
                    <h3 className="font-semibold">Collection Report</h3>
                    <p className="text-sm text-muted-foreground mt-1">Monthly fee collection summary</p>
                  </div>
                </CardContent>
              </Card>
              <Card className="hover:shadow-md transition-shadow cursor-pointer">
                <CardContent className="pt-6">
                  <div className="text-center">
                    <Users className="h-8 w-8 text-blue-600 mx-auto mb-3" />
                    <h3 className="font-semibold">Outstanding Report</h3>
                    <p className="text-sm text-muted-foreground mt-1">Students with pending dues</p>
                  </div>
                </CardContent>
              </Card>
              <Card className="hover:shadow-md transition-shadow cursor-pointer">
                <CardContent className="pt-6">
                  <div className="text-center">
                    <DollarSign className="h-8 w-8 text-green-600 mx-auto mb-3" />
                    <h3 className="font-semibold">Scholarship Report</h3>
                    <p className="text-sm text-muted-foreground mt-1">Scholarships disbursed</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}
