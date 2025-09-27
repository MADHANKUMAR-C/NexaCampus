"use client"

import React from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useDataStore } from "@/lib/data-store"
import { useToast } from "@/hooks/use-toast"
import { BookOpen, Users, Plus, Search, Edit, Eye } from "lucide-react"
import { CourseForm } from "@/components/forms/course-form"
import type { CourseDetail } from "@/lib/types"

export default function CoursesPage() {
  const { courses } = useDataStore()
  const { toast } = useToast()
  const [searchTerm, setSearchTerm] = React.useState("")
  const [selectedDepartment, setSelectedDepartment] = React.useState("all")
  const [showCourseForm, setShowCourseForm] = React.useState(false)
  const [selectedCourse, setSelectedCourse] = React.useState<CourseDetail | undefined>()
  const [formMode, setFormMode] = React.useState<"create" | "edit">("create")

  const filteredCourses = (courses || []).filter((course) => {
    const matchesSearch =
      course.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.code.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesDepartment = selectedDepartment === "all" || course.department === selectedDepartment
    return matchesSearch && matchesDepartment
  })

  const departments = Array.from(new Set((courses || []).map((course) => course.department)))

  const handleAddCourse = () => {
    setFormMode("create")
    setSelectedCourse(undefined)
    setShowCourseForm(true)
  }

  const handleEditCourse = (course: CourseDetail) => {
    setFormMode("edit")
    setSelectedCourse(course)
    setShowCourseForm(true)
  }

  const handleViewDetails = (course: CourseDetail) => {
    toast({
      title: "Course Details",
      description: `${course.name} (${course.code}) - ${course.credits} credits, ${course.enrolledStudents}/${course.maxCapacity} students enrolled.`,
    })
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Course Management</h1>
            <p className="text-muted-foreground">Manage academic courses and curriculum</p>
          </div>
          <Button onClick={handleAddCourse} className="gap-2">
            <Plus className="h-4 w-4" />
            Add Course
          </Button>
        </div>

        <div className="flex gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search courses..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <select
            value={selectedDepartment}
            onChange={(e) => setSelectedDepartment(e.target.value)}
            className="px-3 py-2 border rounded-md"
          >
            <option value="all">All Departments</option>
            {departments.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>
        </div>

        <Tabs defaultValue="grid" className="space-y-4">
          <TabsList>
            <TabsTrigger value="grid">Grid View</TabsTrigger>
            <TabsTrigger value="list">List View</TabsTrigger>
          </TabsList>

          <TabsContent value="grid" className="space-y-4">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredCourses.map((course) => (
                <Card key={course.id} className="hover:shadow-md transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg">{course.name}</CardTitle>
                        <CardDescription>{course.code}</CardDescription>
                      </div>
                      <Badge variant="secondary">{course.department}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center gap-4 text-sm">
                      <div className="flex items-center gap-1">
                        <BookOpen className="h-4 w-4" />
                        <span>{course.credits} Credits</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="h-4 w-4" />
                        <span>{course.enrolledStudents} Students</span>
                      </div>
                    </div>

                    <div className="text-sm">
                      <p>
                        <strong>Type:</strong> {course.type}
                      </p>
                      <p>
                        <strong>Semester:</strong> {course.semester}
                      </p>
                      <p>
                        <strong>Capacity:</strong> {course.enrolledStudents}/{course.maxCapacity}
                      </p>
                    </div>

                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1 bg-transparent gap-1"
                        onClick={() => handleEditCourse(course)}
                      >
                        <Edit className="h-3 w-3" />
                        Edit
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1 bg-transparent gap-1"
                        onClick={() => handleViewDetails(course)}
                      >
                        <Eye className="h-3 w-3" />
                        Details
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="list" className="space-y-4">
            <div className="space-y-2">
              {filteredCourses.map((course) => (
                <Card key={course.id}>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div>
                          <h3 className="font-semibold">{course.name}</h3>
                          <p className="text-sm text-muted-foreground">
                            {course.code} • {course.department}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 text-sm">
                        <span>{course.credits} Credits</span>
                        <span>{course.enrolledStudents} Students</span>
                        <span>Sem {course.semester}</span>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm" onClick={() => handleEditCourse(course)}>
                            <Edit className="h-3 w-3 mr-1" />
                            Edit
                          </Button>
                          <Button variant="outline" size="sm" onClick={() => handleViewDetails(course)}>
                            <Eye className="h-3 w-3 mr-1" />
                            View
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        <CourseForm open={showCourseForm} onOpenChange={setShowCourseForm} course={selectedCourse} mode={formMode} />
      </div>
    </DashboardLayout>
  )
}
