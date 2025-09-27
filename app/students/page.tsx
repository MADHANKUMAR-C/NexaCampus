"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { StudentAnalyticsCharts } from "@/components/charts/student-analytics-charts"
import { StudentForm } from "@/components/forms/student-form"
import { ConfirmationDialog } from "@/components/ui/confirmation-dialog"
import { useDataStore } from "@/lib/data-store"
import { useToast } from "@/hooks/use-toast"
import { Plus, Search, MoreHorizontal, Edit, Eye, FileText, Filter, Download, Trash2 } from "lucide-react"

export default function StudentsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [departmentFilter, setDepartmentFilter] = useState("all")
  const [semesterFilter, setSemesterFilter] = useState("all")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [editingStudent, setEditingStudent] = useState<any>(null)
  const [deletingStudent, setDeletingStudent] = useState<any>(null)

  const { students, deleteStudent } = useDataStore()
  const { toast } = useToast()

  const filteredStudents = students.filter((student) => {
    const matchesSearch =
      student.personalInfo.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.personalInfo.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.rollNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.admissionNumber.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesDepartment = departmentFilter === "all" || student.department === departmentFilter
    const matchesSemester = semesterFilter === "all" || student.semester.toString() === semesterFilter

    return matchesSearch && matchesDepartment && matchesSemester
  })

  const handleAddStudent = () => {
    setIsAddDialogOpen(true)
  }

  const handleEditStudent = (studentId: string) => {
    const student = students.find((s) => s.id === studentId)
    setEditingStudent(student)
  }

  const handleDeleteStudent = (studentId: string) => {
    const student = students.find((s) => s.id === studentId)
    setDeletingStudent(student)
  }

  const confirmDelete = () => {
    if (deletingStudent) {
      deleteStudent(deletingStudent.id)
      toast({
        title: "Student Deleted",
        description: `${deletingStudent.personalInfo.firstName} ${deletingStudent.personalInfo.lastName} has been removed from the system.`,
      })
      setDeletingStudent(null)
    }
  }

  const handleExportData = () => {
    const csvData = filteredStudents.map((student) => ({
      Name: `${student.personalInfo.firstName} ${student.personalInfo.lastName}`,
      RollNumber: student.rollNumber,
      Department: student.department,
      Semester: student.semester,
      CGPA: student.academicInfo.cgpa,
      PendingFees: student.financialInfo.pendingAmount,
    }))

    toast({
      title: "Export Successful",
      description: `Exported ${csvData.length} student records to CSV.`,
    })
  }

  const handleViewProfile = (studentId: string) => {
    const student = students.find((s) => s.id === studentId)
    toast({
      title: "View Profile",
      description: `Opening profile for ${student?.personalInfo.firstName} ${student?.personalInfo.lastName}`,
    })
  }

  const handleViewAcademicRecord = (studentId: string) => {
    const student = students.find((s) => s.id === studentId)
    toast({
      title: "Academic Record",
      description: `Opening academic record for ${student?.personalInfo.firstName} ${student?.personalInfo.lastName}`,
    })
  }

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

  const getStatusColor = (pendingAmount: number) => {
    if (pendingAmount === 0) return "bg-green-100 text-green-800"
    if (pendingAmount <= 5000) return "bg-yellow-100 text-yellow-800"
    return "bg-red-100 text-red-800"
  }

  const getStatusText = (pendingAmount: number) => {
    if (pendingAmount === 0) return "Clear"
    if (pendingAmount <= 5000) return "Partial"
    return "Pending"
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Student Management</h1>
            <p className="text-muted-foreground mt-1">Manage student profiles, admissions, and academic records.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleExportData}>
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button className="gap-2">
                  <Plus className="h-4 w-4" />
                  Add Student
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Add New Student</DialogTitle>
                </DialogHeader>
                <StudentForm onSubmit={() => setIsAddDialogOpen(false)} onCancel={() => setIsAddDialogOpen(false)} />
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Interactive Analytics Charts */}
        <StudentAnalyticsCharts />

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-primary">{students.length}</div>
              <p className="text-xs text-muted-foreground">Total Students</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-green-600">
                {students.filter((s) => s.financialInfo.pendingAmount === 0).length}
              </div>
              <p className="text-xs text-muted-foreground">Fees Clear</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-blue-600">
                {students.filter((s) => s.academicInfo.cgpa >= 8.0).length}
              </div>
              <p className="text-xs text-muted-foreground">High Performers</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-orange-600">
                {students.filter((s) => s.academicInfo.backlogs > 0).length}
              </div>
              <p className="text-xs text-muted-foreground">With Backlogs</p>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filters */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="relative flex-1 max-w-sm">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search students..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Department" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Departments</SelectItem>
                  <SelectItem value="CSE">CSE</SelectItem>
                  <SelectItem value="ECE">ECE</SelectItem>
                  <SelectItem value="MECH">MECH</SelectItem>
                  <SelectItem value="CIVIL">CIVIL</SelectItem>
                  <SelectItem value="EEE">EEE</SelectItem>
                </SelectContent>
              </Select>
              <Select value={semesterFilter} onValueChange={setSemesterFilter}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Semester" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Semesters</SelectItem>
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => (
                    <SelectItem key={sem} value={sem.toString()}>
                      Semester {sem}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button variant="outline">
                <Filter className="h-4 w-4 mr-2" />
                More Filters
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Students Table */}
        <Card>
          <CardHeader>
            <CardTitle>Students ({filteredStudents.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student</TableHead>
                  <TableHead>Roll Number</TableHead>
                  <TableHead>Department</TableHead>
                  <TableHead>Semester</TableHead>
                  <TableHead>CGPA</TableHead>
                  <TableHead>Fee Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredStudents.map((student) => (
                  <TableRow key={student.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                          <span className="text-sm font-medium text-primary">
                            {student.personalInfo.firstName.charAt(0)}
                            {student.personalInfo.lastName.charAt(0)}
                          </span>
                        </div>
                        <div>
                          <div className="font-medium">
                            {student.personalInfo.firstName} {student.personalInfo.lastName}
                          </div>
                          <div className="text-sm text-muted-foreground">{student.admissionNumber}</div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="font-mono text-sm">{student.rollNumber}</TableCell>
                    <TableCell>
                      <Badge variant="secondary" className={getDepartmentColor(student.department)}>
                        {student.department}
                      </Badge>
                    </TableCell>
                    <TableCell>{student.semester}</TableCell>
                    <TableCell>
                      <span
                        className={`font-medium ${
                          student.academicInfo.cgpa >= 8.0
                            ? "text-green-600"
                            : student.academicInfo.cgpa >= 6.0
                              ? "text-yellow-600"
                              : "text-red-600"
                        }`}
                      >
                        {student.academicInfo.cgpa}
                      </span>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary" className={getStatusColor(student.financialInfo.pendingAmount)}>
                        {getStatusText(student.financialInfo.pendingAmount)}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => handleViewProfile(student.id)}>
                            <Eye className="mr-2 h-4 w-4" />
                            View Profile
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleEditStudent(student.id)}>
                            <Edit className="mr-2 h-4 w-4" />
                            Edit Student
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleViewAcademicRecord(student.id)}>
                            <FileText className="mr-2 h-4 w-4" />
                            Academic Record
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleDeleteStudent(student.id)} className="text-red-600">
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete Student
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Edit Dialog */}
        <Dialog open={!!editingStudent} onOpenChange={() => setEditingStudent(null)}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Edit Student</DialogTitle>
            </DialogHeader>
            {editingStudent && (
              <StudentForm
                student={editingStudent}
                onSubmit={() => setEditingStudent(null)}
                onCancel={() => setEditingStudent(null)}
              />
            )}
          </DialogContent>
        </Dialog>

        {/* Confirmation Dialog for Delete */}
        <ConfirmationDialog
          open={!!deletingStudent}
          onOpenChange={() => setDeletingStudent(null)}
          title="Delete Student"
          description={`Are you sure you want to delete ${deletingStudent?.personalInfo.firstName} ${deletingStudent?.personalInfo.lastName}? This action cannot be undone.`}
          confirmText="Delete"
          onConfirm={confirmDelete}
          variant="destructive"
        />
      </div>
    </DashboardLayout>
  )
}
