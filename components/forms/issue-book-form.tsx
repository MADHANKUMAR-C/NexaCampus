"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useDataStore } from "@/lib/data-store"
import { useToast } from "@/hooks/use-toast"

interface IssueBookFormProps {
  onClose: () => void
}

export function IssueBookForm({ onClose }: IssueBookFormProps) {
  const [selectedBookId, setSelectedBookId] = useState("")
  const [selectedStudentId, setSelectedStudentId] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const { libraryBooks, students, issueBook } = useDataStore()
  const { toast } = useToast()

  // Filter available books
  const availableBooks = libraryBooks.filter((book) => book.availableCopies > 0)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!selectedBookId || !selectedStudentId) {
      toast({
        title: "Error",
        description: "Please select both a book and a student",
        variant: "destructive",
      })
      return
    }

    setIsLoading(true)
    try {
      await issueBook(selectedBookId, selectedStudentId)
      toast({
        title: "Book Issued",
        description: "Book has been issued successfully",
      })
      onClose()
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to issue book",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="book">Select Book</Label>
        <Select value={selectedBookId} onValueChange={setSelectedBookId}>
          <SelectTrigger>
            <SelectValue placeholder="Choose a book" />
          </SelectTrigger>
          <SelectContent>
            {availableBooks.map((book) => (
              <SelectItem key={book.id} value={book.id}>
                {book.title} - {book.author} (Available: {book.availableCopies})
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="student">Select Student</Label>
        <Select value={selectedStudentId} onValueChange={setSelectedStudentId}>
          <SelectTrigger>
            <SelectValue placeholder="Choose a student" />
          </SelectTrigger>
          <SelectContent>
            {students.map((student) => (
              <SelectItem key={student.id} value={student.id}>
                {student.personalInfo.firstName} {student.personalInfo.lastName} ({student.rollNumber})
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex justify-end gap-2 pt-4">
        <Button type="button" variant="outline" onClick={onClose}>
          Cancel
        </Button>
        <Button type="submit" disabled={isLoading}>
          {isLoading ? "Issuing..." : "Issue Book"}
        </Button>
      </div>
    </form>
  )
}
