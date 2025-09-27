import { Suspense } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Search, BookOpen, Calendar, User, ArrowUpDown } from "lucide-react"

// Mock data for library transactions
const transactions = [
  {
    id: "T001",
    studentId: "STU001",
    studentName: "John Doe",
    bookTitle: "Data Structures and Algorithms",
    isbn: "978-0123456789",
    issueDate: "2024-01-15",
    dueDate: "2024-02-15",
    returnDate: null,
    status: "issued",
    fine: 0,
  },
  {
    id: "T002",
    studentId: "STU002",
    studentName: "Jane Smith",
    bookTitle: "Computer Networks",
    isbn: "978-0987654321",
    issueDate: "2024-01-10",
    dueDate: "2024-02-10",
    returnDate: "2024-02-08",
    status: "returned",
    fine: 0,
  },
  {
    id: "T003",
    studentId: "STU003",
    studentName: "Mike Johnson",
    bookTitle: "Database Management Systems",
    isbn: "978-0456789123",
    issueDate: "2024-01-05",
    dueDate: "2024-02-05",
    returnDate: null,
    status: "overdue",
    fine: 50,
  },
  {
    id: "T004",
    studentId: "STU004",
    studentName: "Sarah Wilson",
    bookTitle: "Software Engineering",
    isbn: "978-0789123456",
    issueDate: "2024-01-20",
    dueDate: "2024-02-20",
    returnDate: null,
    status: "issued",
    fine: 0,
  },
  {
    id: "T005",
    studentId: "STU005",
    studentName: "David Brown",
    bookTitle: "Operating Systems",
    isbn: "978-0321654987",
    issueDate: "2024-01-12",
    dueDate: "2024-02-12",
    returnDate: "2024-02-10",
    status: "returned",
    fine: 0,
  },
]

const stats = [
  { title: "Total Transactions", value: "1,234", icon: BookOpen },
  { title: "Books Issued", value: "456", icon: Calendar },
  { title: "Overdue Books", value: "23", icon: User },
  { title: "Total Fines", value: "₹2,340", icon: ArrowUpDown },
]

function TransactionsContent() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Issue/Return Management</h1>
          <p className="text-muted-foreground">Manage book transactions and track returns</p>
        </div>
        <div className="flex gap-2">
          <Button>Issue Book</Button>
          <Button variant="outline">Return Book</Button>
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

      {/* Search and Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Transaction History</CardTitle>
          <CardDescription>View and manage all book transactions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-2 mb-4">
            <div className="relative flex-1">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search by student name, book title, or ID..." className="pl-8" />
            </div>
            <Button variant="outline">Filter</Button>
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Transaction ID</TableHead>
                <TableHead>Student</TableHead>
                <TableHead>Book Title</TableHead>
                <TableHead>Issue Date</TableHead>
                <TableHead>Due Date</TableHead>
                <TableHead>Return Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Fine</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {transactions.map((transaction) => (
                <TableRow key={transaction.id}>
                  <TableCell className="font-medium">{transaction.id}</TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium">{transaction.studentName}</div>
                      <div className="text-sm text-muted-foreground">{transaction.studentId}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium">{transaction.bookTitle}</div>
                      <div className="text-sm text-muted-foreground">{transaction.isbn}</div>
                    </div>
                  </TableCell>
                  <TableCell>{transaction.issueDate}</TableCell>
                  <TableCell>{transaction.dueDate}</TableCell>
                  <TableCell>{transaction.returnDate || "-"}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        transaction.status === "returned"
                          ? "default"
                          : transaction.status === "overdue"
                            ? "destructive"
                            : "secondary"
                      }
                    >
                      {transaction.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{transaction.fine > 0 ? `₹${transaction.fine}` : "-"}</TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      {transaction.status === "issued" || transaction.status === "overdue" ? (
                        <Button size="sm" variant="outline">
                          Return
                        </Button>
                      ) : null}
                      <Button size="sm" variant="ghost">
                        View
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

export default function TransactionsPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <TransactionsContent />
    </Suspense>
  )
}
