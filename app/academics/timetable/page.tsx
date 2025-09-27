"use client"

import React from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useDataStore } from "@/lib/data-store"
import { Calendar, Clock, MapPin, User, Download, Plus, Filter } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export default function TimetablePage() {
  const { courses } = useDataStore()
  const { toast } = useToast()
  const [selectedDepartment, setSelectedDepartment] = React.useState("all")
  const [selectedSemester, setSelectedSemester] = React.useState("all")

  const timeSlots = [
    "9:00 AM",
    "10:00 AM",
    "11:00 AM",
    "12:00 PM",
    "1:00 PM",
    "2:00 PM",
    "3:00 PM",
    "4:00 PM",
    "5:00 PM",
  ]

  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]

  // Get unique departments from courses
  const departments = Array.from(new Set(courses.map((course) => course.department)))

  // Get unique semesters from courses
  const semesters = Array.from(new Set(courses.map((course) => course.semester))).sort()

  // Filter courses based on selected department and semester
  const filteredCourses = courses.filter((course) => {
    const matchesDepartment = selectedDepartment === "all" || course.department === selectedDepartment
    const matchesSemester = selectedSemester === "all" || course.semester.toString() === selectedSemester
    return matchesDepartment && matchesSemester
  })

  // Generate timetable data based on filtered courses
  const generateTimetable = () => {
    const timetable: any = {}
    days.forEach((day) => {
      timetable[day] = {}
      timeSlots.forEach((slot, index) => {
        if (Math.random() > 0.4 && filteredCourses.length > 0) {
          // 60% chance of having a class from filtered courses
          const course = filteredCourses[Math.floor(Math.random() * filteredCourses.length)]
          timetable[day][slot] = {
            course: course.name,
            code: course.code,
            department: course.department,
            semester: course.semester,
            faculty: course.faculty.length > 0 ? course.faculty[0] : "Dr. Faculty",
            room: `${course.department}-${Math.floor(Math.random() * 50) + 100}`,
            type: course.type === "lab" ? "Lab" : course.type === "practical" ? "Practical" : "Lecture",
            credits: course.credits,
          }
        }
      })
    })
    return timetable
  }

  const [timetable, setTimetable] = React.useState(generateTimetable())

  // Regenerate timetable when filters change
  React.useEffect(() => {
    setTimetable(generateTimetable())
  }, [selectedDepartment, selectedSemester, filteredCourses.length])

  const handleExportTimetable = () => {
    const departmentText = selectedDepartment === "all" ? "All Departments" : selectedDepartment
    const semesterText = selectedSemester === "all" ? "All Semesters" : `Semester ${selectedSemester}`

    toast({
      title: "Timetable Export",
      description: `Exporting timetable for ${departmentText}, ${semesterText}`,
    })
  }

  const handleAddClass = () => {
    toast({
      title: "Add Class",
      description: "Class scheduling form will be implemented",
    })
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Timetable Management</h1>
            <p className="text-muted-foreground">Manage class schedules and timetables</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="gap-2 bg-transparent" onClick={handleExportTimetable}>
              <Download className="h-4 w-4" />
              Export
            </Button>
            <Button className="gap-2" onClick={handleAddClass}>
              <Plus className="h-4 w-4" />
              Add Class
            </Button>
          </div>
        </div>

        <Card>
          <CardContent className="pt-6">
            <div className="flex gap-4 items-center">
              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4" />
                <span className="font-medium">Filters:</span>
              </div>
              <div className="flex gap-4">
                <div className="space-y-1">
                  <label className="text-sm font-medium">Department</label>
                  <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
                    <SelectTrigger className="w-48">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Departments</SelectItem>
                      {departments.map((dept) => (
                        <SelectItem key={dept} value={dept}>
                          {dept}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-medium">Semester</label>
                  <Select value={selectedSemester} onValueChange={setSelectedSemester}>
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All</SelectItem>
                      {semesters.map((sem) => (
                        <SelectItem key={sem} value={sem.toString()}>
                          Sem {sem}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="ml-auto text-sm text-muted-foreground">Showing {filteredCourses.length} courses</div>
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="weekly" className="space-y-4">
          <TabsList>
            <TabsTrigger value="weekly">Weekly View</TabsTrigger>
            <TabsTrigger value="daily">Daily View</TabsTrigger>
            <TabsTrigger value="faculty">Faculty View</TabsTrigger>
          </TabsList>

          <TabsContent value="weekly" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Weekly Timetable</CardTitle>
                <CardDescription>
                  {selectedDepartment === "all" ? "All Departments" : selectedDepartment} -
                  {selectedSemester === "all" ? " All Semesters" : ` Semester ${selectedSemester}`}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr>
                        <th className="border p-2 bg-muted text-left font-medium">Time</th>
                        {days.map((day) => (
                          <th key={day} className="border p-2 bg-muted text-left font-medium min-w-[150px]">
                            {day}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {timeSlots.map((slot) => (
                        <tr key={slot}>
                          <td className="border p-2 font-medium bg-muted/50">{slot}</td>
                          {days.map((day) => (
                            <td key={`${day}-${slot}`} className="border p-2 h-20 align-top">
                              {timetable[day][slot] && (
                                <div className="space-y-1">
                                  <div className="font-semibold text-sm">{timetable[day][slot].course}</div>
                                  <div className="text-xs text-muted-foreground">
                                    {timetable[day][slot].code} • {timetable[day][slot].department}
                                  </div>
                                  <div className="flex items-center gap-1 text-xs">
                                    <User className="h-3 w-3" />
                                    {timetable[day][slot].faculty}
                                  </div>
                                  <div className="flex items-center gap-1 text-xs">
                                    <MapPin className="h-3 w-3" />
                                    {timetable[day][slot].room}
                                  </div>
                                  <div className="flex items-center gap-1">
                                    <Badge
                                      variant={
                                        timetable[day][slot].type === "Lab"
                                          ? "destructive"
                                          : timetable[day][slot].type === "Practical"
                                            ? "secondary"
                                            : "default"
                                      }
                                      className="text-xs"
                                    >
                                      {timetable[day][slot].type}
                                    </Badge>
                                    <span className="text-xs text-muted-foreground">
                                      Sem {timetable[day][slot].semester}
                                    </span>
                                  </div>
                                </div>
                              )}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="daily" className="space-y-4">
            <div className="grid gap-4">
              {days.map((day) => (
                <Card key={day}>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Calendar className="h-5 w-5" />
                      {day}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {timeSlots.map((slot) => {
                        const classInfo = timetable[day][slot]
                        if (!classInfo) return null

                        return (
                          <div key={slot} className="flex items-center gap-4 p-3 border rounded-lg">
                            <div className="flex items-center gap-2 text-sm font-medium min-w-[80px]">
                              <Clock className="h-4 w-4" />
                              {slot}
                            </div>
                            <div className="flex-1">
                              <div className="font-semibold">{classInfo.course}</div>
                              <div className="text-sm text-muted-foreground">
                                {classInfo.code} • {classInfo.department} • Sem {classInfo.semester}
                              </div>
                            </div>
                            <div className="text-sm">
                              <div className="flex items-center gap-1">
                                <User className="h-3 w-3" />
                                {classInfo.faculty}
                              </div>
                              <div className="flex items-center gap-1">
                                <MapPin className="h-3 w-3" />
                                {classInfo.room}
                              </div>
                            </div>
                            <Badge
                              variant={
                                classInfo.type === "Lab"
                                  ? "destructive"
                                  : classInfo.type === "Practical"
                                    ? "secondary"
                                    : "default"
                              }
                            >
                              {classInfo.type}
                            </Badge>
                          </div>
                        )
                      })}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="faculty" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              {Array.from(
                new Set(
                  Object.values(timetable).flatMap((day) =>
                    Object.values(day as any)
                      .map((cls: any) => cls?.faculty)
                      .filter(Boolean),
                  ),
                ),
              ).map((faculty) => (
                <Card key={faculty}>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <User className="h-5 w-5" />
                      {faculty}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {days.map((day) => {
                        const facultyClasses = timeSlots.filter((slot) => timetable[day][slot]?.faculty === faculty)

                        if (facultyClasses.length === 0) return null

                        return (
                          <div key={day} className="text-sm">
                            <div className="font-medium">{day}:</div>
                            <div className="ml-4 space-y-1">
                              {facultyClasses.map((slot) => (
                                <div key={slot} className="flex items-center gap-2">
                                  <span className="text-muted-foreground">{slot}</span>
                                  <span>{timetable[day][slot].course}</span>
                                  <span className="text-muted-foreground">({timetable[day][slot].room})</span>
                                  <Badge variant="outline" className="text-xs">
                                    {timetable[day][slot].department}
                                  </Badge>
                                </div>
                              ))}
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}
