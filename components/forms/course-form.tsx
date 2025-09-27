"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { useDataStore } from "@/lib/data-store"
import { useToast } from "@/hooks/use-toast"
import type { CourseDetail } from "@/lib/types"

interface CourseFormProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  course?: CourseDetail
  mode: "create" | "edit"
}

export function CourseForm({ open, onOpenChange, course, mode }: CourseFormProps) {
  const { addCourse, updateCourse } = useDataStore()
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)

  const [formData, setFormData] = useState({
    name: course?.name || "",
    code: course?.code || "",
    department: course?.department || "CSE",
    semester: course?.semester || 1,
    credits: course?.credits || 3,
    type: course?.type || "theory",
    maxCapacity: course?.maxCapacity || 100,
    description: course?.outcomes?.[0] || "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      if (mode === "create") {
        const newCourse: CourseDetail = {
          id: `course-${Date.now()}`,
          name: formData.name,
          code: formData.code,
          department: formData.department,
          semester: formData.semester,
          credits: formData.credits,
          type: formData.type as "theory" | "practical" | "lab",
          prerequisites: [],
          outcomes: [formData.description],
          faculty: [],
          enrolledStudents: 0,
          maxCapacity: formData.maxCapacity,
          materials: [],
        }
        await addCourse(newCourse)
        toast({
          title: "Course Created",
          description: `${formData.name} has been created successfully.`,
        })
      } else if (course) {
        await updateCourse(course.id, {
          name: formData.name,
          code: formData.code,
          department: formData.department,
          semester: formData.semester,
          credits: formData.credits,
          type: formData.type as "theory" | "practical" | "lab",
          maxCapacity: formData.maxCapacity,
          outcomes: [formData.description],
        })
        toast({
          title: "Course Updated",
          description: `${formData.name} has been updated successfully.`,
        })
      }
      onOpenChange(false)
      // Reset form
      setFormData({
        name: "",
        code: "",
        department: "CSE",
        semester: 1,
        credits: 3,
        type: "theory",
        maxCapacity: 100,
        description: "",
      })
    } catch (error) {
      toast({
        title: "Error",
        description: `Failed to ${mode} course. Please try again.`,
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const handleInputChange = (field: string, value: string | number) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>{mode === "create" ? "Add New Course" : "Edit Course"}</DialogTitle>
          <DialogDescription>
            {mode === "create" ? "Fill in the details to create a new course." : "Update the course information below."}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Course Name *</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => handleInputChange("name", e.target.value)}
                placeholder="e.g., Data Structures"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="code">Course Code *</Label>
              <Input
                id="code"
                value={formData.code}
                onChange={(e) => handleInputChange("code", e.target.value)}
                placeholder="e.g., CS301"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="department">Department</Label>
              <Select value={formData.department} onValueChange={(value) => handleInputChange("department", value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="CSE">Computer Science</SelectItem>
                  <SelectItem value="ECE">Electronics & Communication</SelectItem>
                  <SelectItem value="MECH">Mechanical</SelectItem>
                  <SelectItem value="CIVIL">Civil</SelectItem>
                  <SelectItem value="EEE">Electrical & Electronics</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="type">Course Type</Label>
              <Select value={formData.type} onValueChange={(value) => handleInputChange("type", value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="theory">Theory</SelectItem>
                  <SelectItem value="practical">Practical</SelectItem>
                  <SelectItem value="lab">Lab</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="semester">Semester</Label>
              <Select
                value={formData.semester.toString()}
                onValueChange={(value) => handleInputChange("semester", Number.parseInt(value))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => (
                    <SelectItem key={sem} value={sem.toString()}>
                      {sem}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="credits">Credits</Label>
              <Input
                id="credits"
                type="number"
                min="1"
                max="6"
                value={formData.credits}
                onChange={(e) => handleInputChange("credits", Number.parseInt(e.target.value) || 3)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="maxCapacity">Max Capacity</Label>
              <Input
                id="maxCapacity"
                type="number"
                min="10"
                max="200"
                value={formData.maxCapacity}
                onChange={(e) => handleInputChange("maxCapacity", Number.parseInt(e.target.value) || 100)}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Course Description</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => handleInputChange("description", e.target.value)}
              placeholder="Brief description of the course objectives and outcomes..."
              rows={3}
            />
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={loading || !formData.name || !formData.code}>
              {loading ? "Saving..." : mode === "create" ? "Create Course" : "Update Course"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
