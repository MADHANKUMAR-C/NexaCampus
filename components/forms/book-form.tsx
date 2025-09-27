"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"
import type { LibraryBook } from "@/lib/types"

interface BookFormProps {
  book?: LibraryBook
  onSubmit?: (book: LibraryBook) => void
  onCancel?: () => void
}

export function BookForm({ book, onSubmit, onCancel }: BookFormProps) {
  const { toast } = useToast()

  const [formData, setFormData] = useState({
    title: book?.title || "",
    author: book?.author || "",
    isbn: book?.isbn || "",
    category: book?.category || "",
    publisher: book?.publisher || "",
    publishedYear: book?.publishedYear?.toString() || "",
    totalCopies: book?.totalCopies?.toString() || "",
    availableCopies: book?.availableCopies?.toString() || "",
    location: book?.location || "",
    description: book?.description || "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const bookData: LibraryBook = {
      id: book?.id || Date.now().toString(),
      title: formData.title,
      author: formData.author,
      isbn: formData.isbn,
      category: formData.category,
      publisher: formData.publisher,
      publishedYear: Number.parseInt(formData.publishedYear),
      totalCopies: Number.parseInt(formData.totalCopies),
      availableCopies: Number.parseInt(formData.availableCopies),
      location: formData.location,
      description: formData.description,
      addedDate: book?.addedDate || new Date(),
      status: book?.status || "available",
    }

    toast({
      title: book ? "Book Updated" : "Book Added",
      description: `"${formData.title}" has been ${book ? "updated" : "added"} successfully.`,
    })

    onSubmit?.(bookData)
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{book ? "Edit Book" : "Add New Book"}</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="title">Title *</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => handleInputChange("title", e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="author">Author *</Label>
              <Input
                id="author"
                value={formData.author}
                onChange={(e) => handleInputChange("author", e.target.value)}
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="isbn">ISBN *</Label>
              <Input
                id="isbn"
                value={formData.isbn}
                onChange={(e) => handleInputChange("isbn", e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="category">Category *</Label>
              <Select value={formData.category} onValueChange={(value) => handleInputChange("category", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Computer Science">Computer Science</SelectItem>
                  <SelectItem value="Electronics">Electronics</SelectItem>
                  <SelectItem value="Mechanical">Mechanical</SelectItem>
                  <SelectItem value="Civil">Civil</SelectItem>
                  <SelectItem value="Mathematics">Mathematics</SelectItem>
                  <SelectItem value="Physics">Physics</SelectItem>
                  <SelectItem value="Chemistry">Chemistry</SelectItem>
                  <SelectItem value="Literature">Literature</SelectItem>
                  <SelectItem value="Reference">Reference</SelectItem>
                  <SelectItem value="Fiction">Fiction</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="publisher">Publisher</Label>
              <Input
                id="publisher"
                value={formData.publisher}
                onChange={(e) => handleInputChange("publisher", e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="publishedYear">Published Year</Label>
              <Input
                id="publishedYear"
                type="number"
                min="1900"
                max="2024"
                value={formData.publishedYear}
                onChange={(e) => handleInputChange("publishedYear", e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="location">Location *</Label>
              <Input
                id="location"
                placeholder="e.g., A1-B2-C3"
                value={formData.location}
                onChange={(e) => handleInputChange("location", e.target.value)}
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="totalCopies">Total Copies *</Label>
              <Input
                id="totalCopies"
                type="number"
                min="1"
                value={formData.totalCopies}
                onChange={(e) => handleInputChange("totalCopies", e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="availableCopies">Available Copies *</Label>
              <Input
                id="availableCopies"
                type="number"
                min="0"
                value={formData.availableCopies}
                onChange={(e) => handleInputChange("availableCopies", e.target.value)}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => handleInputChange("description", e.target.value)}
              rows={3}
            />
          </div>

          <div className="flex justify-end gap-2">
            {onCancel && (
              <Button type="button" variant="outline" onClick={onCancel}>
                Cancel
              </Button>
            )}
            <Button type="submit">{book ? "Update Book" : "Add Book"}</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
