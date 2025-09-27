"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { BookOpen, Search, Plus, RotateCcw, AlertTriangle, RefreshCw } from "lucide-react"
import { format, differenceInDays } from "date-fns"
import { useDataStore } from "@/lib/data-store"
import { useToast } from "@/hooks/use-toast"
import { IssueBookForm } from "@/components/forms/issue-book-form"

export default function BookIssueReturnPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [isIssueDialogOpen, setIsIssueDialogOpen] = useState(false)

  const { bookIssues, libraryBooks, students, returnBook, renewBook } = useDataStore()
  const { toast } = useToast()

  const getStatusColor = (status: string) => {
    const colors = {
      issued: "bg-blue-100 text-blue-800",
      overdue: "bg-red-100 text-red-800",
      returned: "bg-green-100 text-green-800",
      renewed: "bg-yellow-100 text-yellow-800",
    }
    return colors[status as keyof typeof colors] || "bg-gray-100 text-gray-800"
  }

  const getDaysRemaining = (dueDate: Date) => {
    const today = new Date()
    const days = differenceInDays(dueDate, today)
    return days
  }

  const enrichedBookIssues = bookIssues.map((issue) => {
    const book = libraryBooks.find((b) => b.id === issue.bookId)
    const student = students.find((s) => s.id === issue.studentId)

    // Calculate if overdue
    const today = new Date()
    const isOverdue = issue.status === "issued" && today > new Date(issue.dueDate)
    const actualStatus = isOverdue ? "overdue" : issue.status

    return {
      ...issue,
      bookTitle: book?.title || "Unknown Book",
      bookIsbn: book?.isbn || "N/A",
      studentName: student ? `${student.personalInfo.firstName} ${student.personalInfo.lastName}` : "Unknown Student",
      studentRollNumber: student?.rollNumber || "N/A",
      status: actualStatus,
    }
  })

  const filteredBooks = enrichedBookIssues.filter((book) => {
    const matchesSearch =
      book.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.bookTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.studentRollNumber.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || book.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const totalIssued = enrichedBookIssues.filter((b) => b.status === "issued").length
  const totalOverdue = enrichedBookIssues.filter((b) => b.status === "overdue").length
  const totalReturned = enrichedBookIssues.filter((b) => b.status === "returned").length
  const totalFines = enrichedBookIssues.reduce((sum, book) => sum + (book.fineAmount || 0), 0)

  const handleReturnBook = async (bookId: string, studentId: string) => {
    try {
      await returnBook(bookId, studentId)
      toast({
        title: "Book Returned",
        description: "Book has been returned successfully.",
      })
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to return book",
        variant: "destructive",
      })
    }
  }

  const handleRenewBook = async (bookId: string, studentId: string) => {
    try {
      await renewBook(bookId, studentId)
      toast({
        title: "Book Renewed",
        description: "Book has been renewed for 14 more days.",
      })
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to renew book",
        variant: "destructive",
      })
    }
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Book Issue & Return</h1>
            <p className="text-muted-foreground mt-1">Manage book issues, returns, and renewals.</p>
          </div>
          <Dialog open={isIssueDialogOpen} onOpenChange={setIsIssueDialogOpen}>
            <DialogTrigger asChild>
              <Button className="gap-2">
                <Plus className="h-4 w-4" />
                Issue Book
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Issue Book</DialogTitle>
              </DialogHeader>
              <IssueBookForm onClose={() => setIsIssueDialogOpen(false)} />
            </DialogContent>
          </Dialog>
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
              <div className="text-2xl font-bold text-green-600">{totalReturned}</div>
              <p className="text-xs text-muted-foreground">Returned This Month</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-purple-600">₹{totalFines}</div>
              <p className="text-xs text-muted-foreground">Total Fines</p>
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
                  placeholder="Search by student, book, or issue ID..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="issued">Issued</SelectItem>
                  <SelectItem value="overdue">Overdue</SelectItem>
                  <SelectItem value="returned">Returned</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Issue/Return Table */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5" />
              Book Issues & Returns ({filteredBooks.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Issue Details</TableHead>
                  <TableHead>Student</TableHead>
                  <TableHead>Book</TableHead>
                  <TableHead>Issue Date</TableHead>
                  <TableHead>Due Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Fine</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredBooks.map((book) => {
                  const daysRemaining = book.status !== "returned" ? getDaysRemaining(new Date(book.dueDate)) : null
                  return (
                    <TableRow key={book.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium">{book.id}</div>
                          {(book.renewalCount || 0) > 0 && (
                            <div className="text-sm text-muted-foreground">
                              Renewed {book.renewalCount} time{(book.renewalCount || 0) > 1 ? "s" : ""}
                            </div>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">{book.studentName}</div>
                          <div className="text-sm text-muted-foreground">{book.studentRollNumber}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">{book.bookTitle}</div>
                          <div className="text-sm text-muted-foreground">{book.bookIsbn}</div>
                        </div>
                      </TableCell>
                      <TableCell>{format(new Date(book.issueDate), "MMM d, yyyy")}</TableCell>
                      <TableCell>
                        <div>
                          <div>{format(new Date(book.dueDate), "MMM d, yyyy")}</div>
                          {daysRemaining !== null && (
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
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary" className={getStatusColor(book.status)}>
                          <div className="flex items-center gap-1">
                            {book.status === "overdue" && <AlertTriangle className="h-3 w-3" />}
                            {book.status}
                          </div>
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {(book.fineAmount || 0) > 0 ? (
                          <div className="font-bold text-red-600">₹{book.fineAmount}</div>
                        ) : (
                          <div className="text-muted-foreground">-</div>
                        )}
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-1">
                          {book.status === "issued" || book.status === "overdue" ? (
                            <>
                              <Button
                                variant="outline"
                                size="sm"
                                title="Return Book"
                                className="text-green-600 bg-transparent"
                                onClick={() => handleReturnBook(book.bookId, book.studentId)}
                              >
                                <RotateCcw className="h-3 w-3" />
                              </Button>
                              {(book.renewalCount || 0) < 2 && (
                                <Button
                                  variant="outline"
                                  size="sm"
                                  title="Renew Book"
                                  className="text-blue-600 bg-transparent"
                                  onClick={() => handleRenewBook(book.bookId, book.studentId)}
                                >
                                  <RefreshCw className="h-3 w-3" />
                                </Button>
                              )}
                            </>
                          ) : (
                            <span className="text-sm text-muted-foreground">
                              Returned on {book.returnDate && format(new Date(book.returnDate), "MMM d")}
                            </span>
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
      </div>
    </DashboardLayout>
  )
}
