"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Input } from "@/components/ui/input"
import { BookOpen, Search, RotateCcw, AlertTriangle } from "lucide-react"
import { format, differenceInDays } from "date-fns"

export default function BookReturnPage() {
  const [searchTerm, setSearchTerm] = useState("")

  const issuedBooks = [
    {
      id: "1",
      issueId: "ISS001",
      studentId: "CSE2021001",
      studentName: "Alice Johnson",
      bookTitle: "Effective Java",
      isbn: "978-0134685991",
      issueDate: new Date("2024-01-15"),
      dueDate: new Date("2024-02-14"),
      status: "issued",
      renewalCount: 0,
      fineAmount: 0,
    },
    {
      id: "2",
      issueId: "ISS002",
      studentId: "CSE2021002",
      studentName: "Bob Smith",
      bookTitle: "Algorithms",
      isbn: "978-0321573513",
      issueDate: new Date("2024-01-10"),
      dueDate: new Date("2024-02-09"),
      status: "overdue",
      renewalCount: 1,
      fineAmount: 50,
    },
  ]

  const getDaysRemaining = (dueDate: Date) => {
    const today = new Date()
    return differenceInDays(dueDate, today)
  }

  const filteredBooks = issuedBooks.filter(
    (book) =>
      book.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.bookTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.issueId.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Book Return</h1>
            <p className="text-muted-foreground mt-1">Process book returns and manage fines.</p>
          </div>
        </div>

        {/* Search */}
        <Card>
          <CardContent className="pt-6">
            <div className="relative max-w-sm">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by student, book, or issue ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </CardContent>
        </Card>

        {/* Return Table */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5" />
              Books Available for Return ({filteredBooks.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Issue Details</TableHead>
                  <TableHead>Student</TableHead>
                  <TableHead>Book</TableHead>
                  <TableHead>Due Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Fine</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredBooks.map((book) => {
                  const daysRemaining = getDaysRemaining(book.dueDate)
                  return (
                    <TableRow key={book.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium">{book.issueId}</div>
                          <div className="text-sm text-muted-foreground">
                            Issued: {format(book.issueDate, "MMM d, yyyy")}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">{book.studentName}</div>
                          <div className="text-sm text-muted-foreground">{book.studentId}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">{book.bookTitle}</div>
                          <div className="text-sm text-muted-foreground">{book.isbn}</div>
                        </div>
                      </TableCell>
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
                        <Badge variant={book.status === "overdue" ? "destructive" : "secondary"}>
                          <div className="flex items-center gap-1">
                            {book.status === "overdue" && <AlertTriangle className="h-3 w-3" />}
                            {book.status}
                          </div>
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {book.fineAmount > 0 ? (
                          <div className="font-bold text-red-600">₹{book.fineAmount}</div>
                        ) : (
                          <div className="text-muted-foreground">-</div>
                        )}
                      </TableCell>
                      <TableCell>
                        <Button size="sm" className="gap-2">
                          <RotateCcw className="h-3 w-3" />
                          Return Book
                        </Button>
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
