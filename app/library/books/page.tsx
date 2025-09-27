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
import { BookOpen, Search, Plus, Edit, Eye, QrCode, Trash2 } from "lucide-react"
import { BookForm } from "@/components/forms/book-form"
import { useDataStore } from "@/lib/data-store"
import { useToast } from "@/hooks/use-toast"
import type { LibraryBook } from "@/lib/types"

export default function LibraryBooksPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [categoryFilter, setCategoryFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [selectedBook, setSelectedBook] = useState<LibraryBook | null>(null)

  const { libraryBooks, addBook, updateBook, deleteBook } = useDataStore()
  const { toast } = useToast()

  const getStatusColor = (status: string) => {
    const colors = {
      available: "bg-green-100 text-green-800",
      out_of_stock: "bg-red-100 text-red-800",
      maintenance: "bg-yellow-100 text-yellow-800",
    }
    return colors[status as keyof typeof colors] || "bg-gray-100 text-gray-800"
  }

  const filteredBooks = libraryBooks.filter((book) => {
    const matchesSearch =
      book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.isbn.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = categoryFilter === "all" || book.category === categoryFilter
    const matchesStatus = statusFilter === "all" || book.status === statusFilter
    return matchesSearch && matchesCategory && matchesStatus
  })

  const totalBooks = libraryBooks.reduce((sum, book) => sum + book.totalCopies, 0)
  const availableBooks = libraryBooks.reduce((sum, book) => sum + book.availableCopies, 0)
  const issuedBooks = totalBooks - availableBooks

  const handleAddBook = async (bookData: LibraryBook) => {
    try {
      await addBook(bookData)
      setIsAddDialogOpen(false)
      toast({
        title: "Book Added",
        description: `"${bookData.title}" has been added to the library.`,
      })
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to add book",
        variant: "destructive",
      })
    }
  }

  const handleEditBook = async (bookData: LibraryBook) => {
    try {
      if (selectedBook) {
        await updateBook(selectedBook.id, bookData)
        setIsEditDialogOpen(false)
        setSelectedBook(null)
        toast({
          title: "Book Updated",
          description: `"${bookData.title}" has been updated successfully.`,
        })
      }
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to update book",
        variant: "destructive",
      })
    }
  }

  const handleDeleteBook = async (book: LibraryBook) => {
    if (confirm(`Are you sure you want to delete "${book.title}"?`)) {
      try {
        await deleteBook(book.id)
        toast({
          title: "Book Deleted",
          description: `"${book.title}" has been removed from the library.`,
        })
      } catch (error: any) {
        toast({
          title: "Error",
          description: error.message || "Failed to delete book",
          variant: "destructive",
        })
      }
    }
  }

  const openEditDialog = (book: LibraryBook) => {
    setSelectedBook(book)
    setIsEditDialogOpen(true)
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Book Management</h1>
            <p className="text-muted-foreground mt-1">Manage library books and inventory.</p>
          </div>
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button className="gap-2">
                <Plus className="h-4 w-4" />
                Add Book
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Add New Book</DialogTitle>
              </DialogHeader>
              <BookForm onSubmit={handleAddBook} onCancel={() => setIsAddDialogOpen(false)} />
            </DialogContent>
          </Dialog>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-primary">{totalBooks}</div>
              <p className="text-xs text-muted-foreground">Total Books</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-green-600">{availableBooks}</div>
              <p className="text-xs text-muted-foreground">Available</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-blue-600">{issuedBooks}</div>
              <p className="text-xs text-muted-foreground">Issued</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-purple-600">{libraryBooks.length}</div>
              <p className="text-xs text-muted-foreground">Unique Titles</p>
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
                  placeholder="Search books..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="Computer Science">Computer Science</SelectItem>
                  <SelectItem value="Mathematics">Mathematics</SelectItem>
                  <SelectItem value="Physics">Physics</SelectItem>
                  <SelectItem value="Chemistry">Chemistry</SelectItem>
                  <SelectItem value="Literature">Literature</SelectItem>
                </SelectContent>
              </Select>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="available">Available</SelectItem>
                  <SelectItem value="out_of_stock">Out of Stock</SelectItem>
                  <SelectItem value="maintenance">Maintenance</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Books Table */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5" />
              Library Books ({filteredBooks.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Book Details</TableHead>
                  <TableHead>Author & Publisher</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Copies</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredBooks.map((book) => (
                  <TableRow key={book.id}>
                    <TableCell>
                      <div>
                        <div className="font-medium">{book.title}</div>
                        <div className="text-sm text-muted-foreground">ISBN: {book.isbn}</div>
                        <div className="text-sm text-muted-foreground">
                          ({book.publicationYear || book.publishedYear})
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">{book.author}</div>
                        <div className="text-sm text-muted-foreground">{book.publisher}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{book.category}</Badge>
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">Total: {book.totalCopies}</div>
                        <div className="text-sm text-green-600">Available: {book.availableCopies}</div>
                        <div className="text-sm text-blue-600">Issued: {book.totalCopies - book.availableCopies}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="font-mono text-sm">{book.location}</div>
                    </TableCell>
                    <TableCell>
                      <div className="font-bold">₹{book.price?.toLocaleString() || "N/A"}</div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary" className={getStatusColor(book.status || "available")}>
                        {(book.status || "available").replace("_", " ")}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-1">
                        <Button variant="outline" size="sm" title="View Details">
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button variant="outline" size="sm" title="Edit Book" onClick={() => openEditDialog(book)}>
                          <Edit className="h-3 w-3" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          title="Delete Book"
                          onClick={() => handleDeleteBook(book)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="h-3 w-3" />
                        </Button>
                        <Button variant="outline" size="sm" title="Generate QR Code">
                          <QrCode className="h-3 w-3" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Edit Dialog */}
        <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Edit Book</DialogTitle>
            </DialogHeader>
            {selectedBook && (
              <BookForm
                book={selectedBook}
                onSubmit={handleEditBook}
                onCancel={() => {
                  setIsEditDialogOpen(false)
                  setSelectedBook(null)
                }}
              />
            )}
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  )
}
