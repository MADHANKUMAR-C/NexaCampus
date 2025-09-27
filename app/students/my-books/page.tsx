"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Input } from "@/components/ui/input"
import { BookOpen, Search, RefreshCw, AlertTriangle, CheckCircle, Clock } from "lucide-react"
import { format, differenceInDays } from "date-fns"

export default function MyBooksPage() {
  const [searchTerm, setSearchTerm] = useState("")

  // Mock issued books data for the student
  const issuedBooks = [
    {
      id: "ISS001",
      bookId: "BK001",
      title: "Artificial Intelligence: A Modern Approach",
      author: "Stuart Russell, Peter Norvig",
      isbn: "978-0134610993",
      issueDate: new Date("2024-01-15"),
      dueDate: new Date("2024-02-15"),
      renewalCount: 1,
      maxRenewals: 2,
      status: "issued",
      fineAmount: 0,
    },
    {
      id: "ISS002",
      bookId: "BK002",
      title: "Cloud Computing: Concepts, Technology & Architecture",
      author: "Thomas Erl",
      isbn: "978-0133387520",
      issueDate: new Date("2024-01-20"),
      dueDate: new Date("2024-02-20"),
      renewalCount: 0,
      maxRenewals: 2,
      status: "issued",
      fineAmount: 0,
    },
    {
      id: "ISS003",
      bookId: "BK003",
      title: "Cybersecurity Essentials",
      author: "Charles J. Brooks",
      isbn: "978-1119362395",
      issueDate: new Date("2024-01-10"),
      dueDate: new Date("2024-01-25"),
      renewalCount: 2,
      maxRenewals: 2,
      status: "overdue",
      fineAmount: 150,
    },
  ]

  const bookHistory = [
    {
      id: "HIS001",
      title: "Database System Concepts",
      author: "Abraham Silberschatz",
      issueDate: new Date("2023-11-15"),
      returnDate: new Date("2023-12-10"),
      status: "returned",
    },
    {
      id: "HIS002",
      title: "Computer Networks",
      author: "Andrew S. Tanenbaum",
      issueDate: new Date("2023-12-01"),
      returnDate: new Date("2023-12-20"),
      status: "returned",
    },
  ]

  const getDaysRemaining = (dueDate: Date) => {
    const today = new Date()
    return differenceInDays(dueDate, today)
  }

  const getStatusColor = (status: string) => {
    const colors = {
      issued: "bg-blue-100 text-blue-800",
      overdue: "bg-red-100 text-red-800",
      returned: "bg-green-100 text-green-800",
    }
    return colors[status as keyof typeof colors] || "bg-gray-100 text-gray-800"
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "issued":
        return <CheckCircle className="h-4 w-4" />
      case "overdue":
        return <AlertTriangle className="h-4 w-4" />
      case "returned":
        return <CheckCircle className="h-4 w-4" />
      default:
        return <Clock className="h-4 w-4" />
    }
  }

  const filteredBooks = issuedBooks.filter(
    (book) =>
      book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.isbn.includes(searchTerm),
  )

  const totalIssued = issuedBooks.filter((b) => b.status === "issued").length
  const totalOverdue = issuedBooks.filter((b) => b.status === "overdue").length
  const totalFines = issuedBooks.reduce((sum, book) => sum + book.fineAmount, 0)

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">My Library Books</h1>
            <p className="text-muted-foreground mt-1">Manage your issued books and view reading history.</p>
          </div>
          <Button className="gap-2">
            <BookOpen className="h-4 w-4" />
            Browse Library
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-blue-600">{totalIssued}</div>
              <p className="text-xs text-muted-foreground">Currently Issued</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-red-600">{totalOverdue}</div>
              <p className="text-xs text-muted-foreground">Overdue Books</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-green-600">{bookHistory.length}</div>
              <p className="text-xs text-muted-foreground">Books Read</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-purple-600">₹{totalFines}</div>
              <p className="text-xs text-muted-foreground">Total Fines</p>
            </CardContent>
          </Card>
        </div>

        {/* Search */}
        <Card>
          <CardContent className="pt-6">
            <div className="relative max-w-sm">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search books..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </CardContent>
        </Card>

        {/* Currently Issued Books */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5" />
              Currently Issued Books ({filteredBooks.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Book Details</TableHead>
                  <TableHead>Issue Date</TableHead>
                  <TableHead>Due Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Renewals</TableHead>
                  <TableHead>Fine</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredBooks.map((book) => {
                  const daysRemaining = getDaysRemaining(book.dueDate)
                  const isOverdue = daysRemaining < 0
                  const actualStatus = isOverdue ? "overdue" : book.status

                  return (
                    <TableRow key={book.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium">{book.title}</div>
                          <div className="text-sm text-muted-foreground">{book.author}</div>
                          <div className="text-sm text-muted-foreground">ISBN: {book.isbn}</div>
                        </div>
                      </TableCell>
                      <TableCell>{format(book.issueDate, "MMM d, yyyy")}</TableCell>
                      <TableCell>
                        <div>
                          <div>{format(book.dueDate, "MMM d, yyyy")}</div>
                          <div
                            className={`text-sm ${
                              daysRemaining < 0
                                ? "text-red-600"
                                : daysRemaining <= 3
                                  ? "text-yellow-600"
                                  : "text-green-600"
                            }`}
                          >
                            {daysRemaining < 0
                              ? `${Math.abs(daysRemaining)} days overdue`
                              : daysRemaining === 0
                                ? "Due today"
                                : `${daysRemaining} days left`}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary" className={getStatusColor(actualStatus)}>
                          <div className="flex items-center gap-1">
                            {getStatusIcon(actualStatus)}
                            {actualStatus}
                          </div>
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">
                            {book.renewalCount}/{book.maxRenewals}
                          </div>
                          <div className="text-sm text-muted-foreground">renewals</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        {book.fineAmount > 0 ? (
                          <div className="font-bold text-red-600">₹{book.fineAmount}</div>
                        ) : (
                          <div className="text-muted-foreground">-</div>
                        )}
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-1">
                          {book.renewalCount < book.maxRenewals && (
                            <Button
                              variant="outline"
                              size="sm"
                              title="Renew Book"
                              className="text-blue-600 bg-transparent"
                            >
                              <RefreshCw className="h-3 w-3" />
                            </Button>
                          )}
                          <Button
                            variant="outline"
                            size="sm"
                            title="Return Book"
                            className="text-green-600 bg-transparent"
                          >
                            <CheckCircle className="h-3 w-3" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Reading History */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5" />
              Reading History ({bookHistory.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Book Title</TableHead>
                  <TableHead>Author</TableHead>
                  <TableHead>Issue Date</TableHead>
                  <TableHead>Return Date</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {bookHistory.map((book) => (
                  <TableRow key={book.id}>
                    <TableCell className="font-medium">{book.title}</TableCell>
                    <TableCell>{book.author}</TableCell>
                    <TableCell>{format(book.issueDate, "MMM d, yyyy")}</TableCell>
                    <TableCell>{format(book.returnDate, "MMM d, yyyy")}</TableCell>
                    <TableCell>
                      <Badge variant="secondary" className={getStatusColor(book.status)}>
                        <div className="flex items-center gap-1">
                          {getStatusIcon(book.status)}
                          {book.status}
                        </div>
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Overdue Alert */}
        {totalOverdue > 0 && (
          <Card className="border-red-200 bg-red-50">
            <CardContent className="pt-6">
              <div className="flex items-center gap-2 text-red-800">
                <AlertTriangle className="h-5 w-5" />
                <div>
                  <p className="font-medium">Overdue Books Alert</p>
                  <p className="text-sm">
                    You have {totalOverdue} overdue book(s). Please return them to avoid additional fines. Current fine
                    amount: ₹{totalFines}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  )
}
