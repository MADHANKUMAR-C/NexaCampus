import { Suspense } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Search, DollarSign, CheckCircle, XCircle, Clock } from "lucide-react"

// Mock data for transport fee collection
const feeRecords = [
  {
    id: "TF001",
    studentId: "STU001",
    studentName: "John Doe",
    class: "B.Tech CSE - 3rd Year",
    routeName: "City Center - College",
    feeAmount: 2500,
    dueDate: "2024-02-15",
    paidDate: "2024-02-10",
    status: "paid",
    paymentMethod: "Online",
    receiptNumber: "RCP001",
  },
  {
    id: "TF002",
    studentId: "STU002",
    studentName: "Jane Smith",
    class: "B.Tech ECE - 2nd Year",
    routeName: "Suburb Area - College",
    feeAmount: 3000,
    dueDate: "2024-02-15",
    paidDate: null,
    status: "pending",
    paymentMethod: null,
    receiptNumber: null,
  },
  {
    id: "TF003",
    studentId: "STU003",
    studentName: "Mike Johnson",
    class: "B.Tech ME - 4th Year",
    routeName: "City Center - College",
    feeAmount: 2500,
    dueDate: "2024-02-10",
    paidDate: null,
    status: "overdue",
    paymentMethod: null,
    receiptNumber: null,
  },
  {
    id: "TF004",
    studentId: "STU004",
    studentName: "Sarah Wilson",
    class: "B.Tech IT - 1st Year",
    routeName: "Industrial Area - College",
    feeAmount: 3500,
    dueDate: "2024-02-15",
    paidDate: "2024-02-12",
    status: "paid",
    paymentMethod: "Cash",
    receiptNumber: "RCP002",
  },
  {
    id: "TF005",
    studentId: "STU005",
    studentName: "David Brown",
    class: "B.Tech CSE - 2nd Year",
    routeName: "Suburb Area - College",
    feeAmount: 3000,
    dueDate: "2024-02-15",
    paidDate: "2024-02-14",
    status: "paid",
    paymentMethod: "Online",
    receiptNumber: "RCP003",
  },
]

const stats = [
  { title: "Total Collection", value: "₹2,45,000", icon: DollarSign },
  { title: "Paid Fees", value: "156", icon: CheckCircle },
  { title: "Pending Fees", value: "45", icon: Clock },
  { title: "Overdue Fees", value: "12", icon: XCircle },
]

function TransportFeesContent() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Transport Fee Collection</h1>
          <p className="text-muted-foreground">Manage transport fee payments and collections</p>
        </div>
        <div className="flex gap-2">
          <Button>Record Payment</Button>
          <Button variant="outline">Generate Report</Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Fee Collection Records */}
      <Card>
        <CardHeader>
          <CardTitle>Fee Collection Records</CardTitle>
          <CardDescription>Track transport fee payments and outstanding amounts</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-2 mb-4">
            <div className="relative flex-1">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search by student name, class, or route..." className="pl-8" />
            </div>
            <Button variant="outline">Filter by Status</Button>
            <Button variant="outline">Filter by Route</Button>
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Fee ID</TableHead>
                <TableHead>Student</TableHead>
                <TableHead>Route</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Due Date</TableHead>
                <TableHead>Paid Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Payment Method</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {feeRecords.map((record) => (
                <TableRow key={record.id}>
                  <TableCell className="font-medium">{record.id}</TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium">{record.studentName}</div>
                      <div className="text-sm text-muted-foreground">{record.class}</div>
                    </div>
                  </TableCell>
                  <TableCell>{record.routeName}</TableCell>
                  <TableCell className="font-medium">₹{record.feeAmount}</TableCell>
                  <TableCell>{record.dueDate}</TableCell>
                  <TableCell>{record.paidDate || "-"}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        record.status === "paid" ? "default" : record.status === "overdue" ? "destructive" : "secondary"
                      }
                    >
                      {record.status === "paid" && <CheckCircle className="h-3 w-3 mr-1" />}
                      {record.status === "overdue" && <XCircle className="h-3 w-3 mr-1" />}
                      {record.status === "pending" && <Clock className="h-3 w-3 mr-1" />}
                      {record.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{record.paymentMethod || "-"}</TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      {record.status !== "paid" ? (
                        <Button size="sm" variant="outline">
                          Record Payment
                        </Button>
                      ) : (
                        <Button size="sm" variant="outline">
                          View Receipt
                        </Button>
                      )}
                      <Button size="sm" variant="ghost">
                        Details
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}

export default function TransportFeesPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <TransportFeesContent />
    </Suspense>
  )
}
