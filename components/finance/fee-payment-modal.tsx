"use client"
import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { CreditCard, Smartphone, Building, Wallet, CheckCircle, Loader2 } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface FeePaymentModalProps {
  isOpen: boolean
  onClose: () => void
  feeDetails: {
    semester: string
    totalAmount: number
    pendingAmount: number
    breakdown: {
      tuitionFee: number
      labFee: number
      libraryFee: number
      examFee: number
    }
  }
  onPaymentSuccess: (transactionData: any) => void
}

export function FeePaymentModal({ isOpen, onClose, feeDetails, onPaymentSuccess }: FeePaymentModalProps) {
  const [paymentMethod, setPaymentMethod] = useState("")
  const [paymentAmount, setPaymentAmount] = useState(feeDetails.pendingAmount.toString())
  const [isProcessing, setIsProcessing] = useState(false)
  const [paymentStep, setPaymentStep] = useState<"details" | "payment" | "success">("details")
  const [transactionData, setTransactionData] = useState<any>(null)
  const { toast } = useToast()

  const paymentMethods = [
    { id: "card", label: "Credit/Debit Card", icon: CreditCard },
    { id: "upi", label: "UPI Payment", icon: Smartphone },
    { id: "netbanking", label: "Net Banking", icon: Building },
    { id: "wallet", label: "Digital Wallet", icon: Wallet },
  ]

  const generateTransactionId = () => {
    return `TXN${Date.now()}${Math.random().toString(36).substr(2, 5).toUpperCase()}`
  }

  const handlePayment = async () => {
    if (!paymentMethod || !paymentAmount) {
      toast({
        title: "Missing Information",
        description: "Please select payment method and enter amount",
        variant: "destructive",
      })
      return
    }

    const amount = Number.parseFloat(paymentAmount)
    if (amount <= 0 || amount > feeDetails.pendingAmount) {
      toast({
        title: "Invalid Amount",
        description: `Amount should be between ₹1 and ₹${feeDetails.pendingAmount}`,
        variant: "destructive",
      })
      return
    }

    setIsProcessing(true)
    setPaymentStep("payment")

    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 3000))

    const transaction = {
      transactionId: generateTransactionId(),
      amount: amount,
      paymentMethod: paymentMethods.find((m) => m.id === paymentMethod)?.label,
      timestamp: new Date(),
      status: "success",
      semester: feeDetails.semester,
      breakdown: feeDetails.breakdown,
    }

    setTransactionData(transaction)
    setPaymentStep("success")
    setIsProcessing(false)

    toast({
      title: "Payment Successful",
      description: `₹${amount.toLocaleString()} paid successfully`,
    })

    onPaymentSuccess(transaction)
  }

  const handleClose = () => {
    setPaymentStep("details")
    setPaymentMethod("")
    setPaymentAmount(feeDetails.pendingAmount.toString())
    setTransactionData(null)
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {paymentStep === "details" && "Fee Payment"}
            {paymentStep === "payment" && "Processing Payment"}
            {paymentStep === "success" && "Payment Successful"}
          </DialogTitle>
        </DialogHeader>

        {paymentStep === "details" && (
          <div className="space-y-6">
            {/* Fee Details */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Fee Details - {feeDetails.semester}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span>Tuition Fee</span>
                  <span>₹{feeDetails.breakdown.tuitionFee.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Lab Fee</span>
                  <span>₹{feeDetails.breakdown.labFee.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Library Fee</span>
                  <span>₹{feeDetails.breakdown.libraryFee.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Exam Fee</span>
                  <span>₹{feeDetails.breakdown.examFee.toLocaleString()}</span>
                </div>
                <Separator />
                <div className="flex justify-between font-bold text-lg">
                  <span>Pending Amount</span>
                  <span className="text-red-600">₹{feeDetails.pendingAmount.toLocaleString()}</span>
                </div>
              </CardContent>
            </Card>

            {/* Payment Amount */}
            <div className="space-y-2">
              <Label htmlFor="amount">Payment Amount</Label>
              <Input
                id="amount"
                type="number"
                value={paymentAmount}
                onChange={(e) => setPaymentAmount(e.target.value)}
                max={feeDetails.pendingAmount}
                min={1}
              />
              <p className="text-sm text-muted-foreground">Maximum: ₹{feeDetails.pendingAmount.toLocaleString()}</p>
            </div>

            {/* Payment Method */}
            <div className="space-y-3">
              <Label>Select Payment Method</Label>
              <div className="grid grid-cols-2 gap-3">
                {paymentMethods.map((method) => (
                  <Card
                    key={method.id}
                    className={`cursor-pointer transition-colors ${
                      paymentMethod === method.id ? "border-primary bg-primary/5" : "hover:border-primary/50"
                    }`}
                    onClick={() => setPaymentMethod(method.id)}
                  >
                    <CardContent className="p-4 flex items-center gap-3">
                      <method.icon className="h-5 w-5" />
                      <span className="font-medium">{method.label}</span>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            <div className="flex gap-3 pt-4">
              <Button variant="outline" onClick={handleClose} className="flex-1 bg-transparent">
                Cancel
              </Button>
              <Button onClick={handlePayment} className="flex-1">
                Pay ₹{Number.parseFloat(paymentAmount || "0").toLocaleString()}
              </Button>
            </div>
          </div>
        )}

        {paymentStep === "payment" && (
          <div className="flex flex-col items-center justify-center py-12 space-y-4">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
            <h3 className="text-xl font-semibold">Processing Payment</h3>
            <p className="text-muted-foreground text-center">
              Please wait while we process your payment of ₹{Number.parseFloat(paymentAmount).toLocaleString()}
            </p>
            <div className="text-sm text-muted-foreground">Do not close this window or refresh the page</div>
          </div>
        )}

        {paymentStep === "success" && transactionData && (
          <div className="space-y-6">
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="h-16 w-16 bg-green-100 rounded-full flex items-center justify-center">
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-green-600">Payment Successful!</h3>
              <p className="text-muted-foreground">
                Your payment of ₹{transactionData.amount.toLocaleString()} has been processed successfully.
              </p>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Transaction Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span>Transaction ID</span>
                  <Badge variant="outline" className="font-mono">
                    {transactionData.transactionId}
                  </Badge>
                </div>
                <div className="flex justify-between">
                  <span>Amount Paid</span>
                  <span className="font-semibold">₹{transactionData.amount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Payment Method</span>
                  <span>{transactionData.paymentMethod}</span>
                </div>
                <div className="flex justify-between">
                  <span>Date & Time</span>
                  <span>{transactionData.timestamp.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Status</span>
                  <Badge className="bg-green-100 text-green-800">Success</Badge>
                </div>
              </CardContent>
            </Card>

            <div className="flex gap-3">
              <Button variant="outline" onClick={handleClose} className="flex-1 bg-transparent">
                Close
              </Button>
              <Button
                onClick={() => {
                  // This will be handled by the parent component
                  handleClose()
                }}
                className="flex-1"
              >
                Download Receipt
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
