"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { mockCourses, mockTimetable, mockAssignments } from "@/lib/mock-data"
import { BookOpen, Clock, Users, Calendar, Plus, FileText, Award } from "lucide-react"

export default function AcademicsPage() {
  const [courses] = useState(mockCourses)
  const [timetable] = useState(mockTimetable)
  const [assignments] = useState(mockAssignments)

  const getDepartmentColor = (dept: string) => {
    const colors: Record<string, string> = {
      CSE: "bg-blue-100 text-blue-800",
      ECE: "bg-green-100 text-green-800",
      MECH: "bg-orange-100 text-orange-800",
      CIVIL: "bg-purple-100 text-purple-800",
      EEE: "bg-yellow-100 text-yellow-800",
    }
    return colors[dept] || "bg-gray-100 text-gray-800"
  }

  const getTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      theory: "bg-blue-100 text-blue-800",
      practical: "bg-green-100 text-green-800",
      project: "bg-purple-100 text-purple-800",
    }
    return colors[type] || "bg-gray-100 text-gray-800"
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Academic Management</h1>
            <p className="text-muted-foreground mt-1">Manage courses, timetables, and academic content.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <FileText className="h-4 w-4 mr-2" />
              Reports
            </Button>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              Add Course
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-primary">{courses.length}</div>
              <p className="text-xs text-muted-foreground">Active Courses</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-green-600">
                {courses.reduce((sum, course) => sum + course.enrolledStudents, 0)}
              </div>
              <p className="text-xs text-muted-foreground">Total Enrollments</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-blue-600">{timetable.length}</div>
              <p className="text-xs text-muted-foreground">Scheduled Classes</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-orange-600">{assignments.length}</div>
              <p className="text-xs text-muted-foreground">Active Assignments</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="courses" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="courses">Courses</TabsTrigger>
            <TabsTrigger value="timetable">Timetable</TabsTrigger>
            <TabsTrigger value="assignments">Assignments</TabsTrigger>
            <TabsTrigger value="materials">Materials</TabsTrigger>
          </TabsList>

          <TabsContent value="courses" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {courses.map((course) => (
                <Card key={course.id} className="hover:shadow-md transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg">{course.name}</CardTitle>
                        <p className="text-sm text-muted-foreground font-mono">{course.code}</p>
                      </div>
                      <div className="flex flex-col gap-1">
                        <Badge variant="secondary" className={getDepartmentColor(course.department)}>
                          {course.department}
                        </Badge>
                        <Badge variant="outline" className={getTypeColor(course.type)}>
                          {course.type}
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="flex items-center gap-2">
                        <Award className="h-4 w-4 text-muted-foreground" />
                        <span>{course.credits} Credits</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <span>Sem {course.semester}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4 text-muted-foreground" />
                        <span>
                          {course.enrolledStudents}/{course.maxCapacity}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <BookOpen className="h-4 w-4 text-muted-foreground" />
                        <span>{course.materials.length} Materials</span>
                      </div>
                    </div>

                    {course.prerequisites.length > 0 && (
                      <div>
                        <p className="text-xs font-medium text-muted-foreground mb-2">Prerequisites:</p>
                        <div className="flex flex-wrap gap-1">
                          {course.prerequisites.map((prereq, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {prereq}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                        View Details
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                        Edit Course
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="timetable" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  Weekly Timetable
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left p-3 font-medium">Time</th>
                        <th className="text-left p-3 font-medium">Monday</th>
                        <th className="text-left p-3 font-medium">Tuesday</th>
                        <th className="text-left p-3 font-medium">Wednesday</th>
                        <th className="text-left p-3 font-medium">Thursday</th>
                        <th className="text-left p-3 font-medium">Friday</th>
                        <th className="text-left p-3 font-medium">Saturday</th>
                      </tr>
                    </thead>
                    <tbody>
                      {["09:00-10:00", "10:00-11:00", "11:00-12:00", "14:00-15:00", "15:00-16:00", "16:00-17:00"].map(
                        (timeSlot) => (
                          <tr key={timeSlot} className="border-b hover:bg-muted/30">
                            <td className="p-3 font-medium text-sm">{timeSlot}</td>
                            {["monday", "tuesday", "wednesday", "thursday", "friday", "saturday"].map((day) => {
                              const classItem = timetable.find(
                                (item) => item.day === day && `${item.startTime}-${item.endTime}` === timeSlot,
                              )
                              return (
                                <td key={day} className="p-3">
                                  {classItem ? (
                                    <div className="bg-primary/10 p-2 rounded text-xs">
                                      <div className="font-medium">
                                        {courses.find((c) => c.id === classItem.subjectId)?.code}
                                      </div>
                                      <div className="text-muted-foreground">{classItem.venue}</div>
                                      <Badge variant="outline" className="mt-1 text-xs">
                                        {classItem.type}
                                      </Badge>
                                    </div>
                                  ) : (
                                    <div className="h-16"></div>
                                  )}
                                </td>
                              )
                            })}
                          </tr>
                        ),
                      )}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="assignments" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {assignments.map((assignment) => (
                <Card key={assignment.id}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg">{assignment.title}</CardTitle>
                        <p className="text-sm text-muted-foreground">
                          {courses.find((c) => c.id === assignment.subjectId)?.name}
                        </p>
                      </div>
                      <Badge variant="outline">{assignment.maxMarks} marks</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground">{assignment.description}</p>

                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <span>Due: {assignment.dueDate.toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4 text-muted-foreground" />
                        <span>{assignment.submissions.length} submissions</span>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                        View Submissions
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                        Edit Assignment
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="materials" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  Course Materials
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">Course materials management coming soon</p>
                  <Button variant="outline" className="mt-4 bg-transparent">
                    Upload Materials
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}
