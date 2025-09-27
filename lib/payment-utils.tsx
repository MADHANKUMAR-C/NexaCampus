export interface Transaction {
  transactionId: string
  semester: string
  amount: number
  paymentMethod: string
  timestamp: Date
  status: "success" | "failed" | "pending"
  breakdown: {
    tuitionFee: number
    labFee: number
    libraryFee: number
    examFee: number
  }
}

export interface PaymentReport {
  studentId: string
  studentName: string
  transactions: Transaction[]
  totalPaid: number
  totalPending: number
  generatedAt: Date
}

export function generateCSVReport(report: PaymentReport): string {
  const headers = [
    "Transaction ID",
    "Semester",
    "Amount",
    "Payment Method",
    "Date",
    "Status",
    "Tuition Fee",
    "Lab Fee",
    "Library Fee",
    "Exam Fee",
  ]

  const rows = report.transactions.map((transaction) => [
    transaction.transactionId,
    transaction.semester,
    transaction.amount.toString(),
    transaction.paymentMethod,
    transaction.timestamp.toLocaleDateString(),
    transaction.status,
    transaction.breakdown.tuitionFee.toString(),
    transaction.breakdown.labFee.toString(),
    transaction.breakdown.libraryFee.toString(),
    transaction.breakdown.examFee.toString(),
  ])

  const csvContent = [
    `Payment Report for ${report.studentName}`,
    `Generated on: ${report.generatedAt.toLocaleString()}`,
    `Total Paid: ₹${report.totalPaid.toLocaleString()}`,
    `Total Pending: ₹${report.totalPending.toLocaleString()}`,
    "",
    headers.join(","),
    ...rows.map((row) => row.join(",")),
  ].join("\n")

  return csvContent
}

export function downloadCSV(content: string, filename: string) {
  const blob = new Blob([content], { type: "text/csv;charset=utf-8;" })
  const link = document.createElement("a")

  if (link.download !== undefined) {
    const url = URL.createObjectURL(blob)
    link.setAttribute("href", url)
    link.setAttribute("download", filename)
    link.style.visibility = "hidden"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }
}

export function generateReceiptHTML(transaction: Transaction, studentName: string): string {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <title>Payment Receipt</title>
      <style>
        body { font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { text-align: center; border-bottom: 2px solid #333; padding-bottom: 20px; margin-bottom: 20px; }
        .receipt-details { margin: 20px 0; }
        .detail-row { display: flex; justify-content: space-between; margin: 10px 0; }
        .total { font-weight: bold; font-size: 18px; border-top: 1px solid #333; padding-top: 10px; }
        .breakdown { margin: 20px 0; background: #f5f5f5; padding: 15px; }
      </style>
    </head>
    <body>
      <div class="header">
        <h1>College ERP System</h1>
        <h2>Payment Receipt</h2>
      </div>
      
      <div class="receipt-details">
        <div class="detail-row">
          <span>Student Name:</span>
          <span>${studentName}</span>
        </div>
        <div class="detail-row">
          <span>Transaction ID:</span>
          <span>${transaction.transactionId}</span>
        </div>
        <div class="detail-row">
          <span>Semester:</span>
          <span>${transaction.semester}</span>
        </div>
        <div class="detail-row">
          <span>Payment Method:</span>
          <span>${transaction.paymentMethod}</span>
        </div>
        <div class="detail-row">
          <span>Date & Time:</span>
          <span>${transaction.timestamp.toLocaleString()}</span>
        </div>
      </div>

      <div class="breakdown">
        <h3>Fee Breakdown</h3>
        <div class="detail-row">
          <span>Tuition Fee:</span>
          <span>₹${transaction.breakdown.tuitionFee.toLocaleString()}</span>
        </div>
        <div class="detail-row">
          <span>Lab Fee:</span>
          <span>₹${transaction.breakdown.labFee.toLocaleString()}</span>
        </div>
        <div class="detail-row">
          <span>Library Fee:</span>
          <span>₹${transaction.breakdown.libraryFee.toLocaleString()}</span>
        </div>
        <div class="detail-row">
          <span>Exam Fee:</span>
          <span>₹${transaction.breakdown.examFee.toLocaleString()}</span>
        </div>
        <div class="detail-row total">
          <span>Total Amount:</span>
          <span>₹${transaction.amount.toLocaleString()}</span>
        </div>
      </div>

      <div style="text-align: center; margin-top: 40px; color: #666;">
        <p>This is a computer generated receipt.</p>
        <p>For any queries, contact the finance office.</p>
      </div>
    </body>
    </html>
  `
}
