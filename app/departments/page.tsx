"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { useToast } from "@/hooks/use-toast"
import { Plus, Edit, Trash2, Users, BookOpen, GraduationCap } from "lucide-react"

interface Department {
  id: string
  name: string
  code: string
  head: string
  faculty: number
  students: number
  courses: number
  established: string
  description: string
}

export default function DepartmentsPage() {
  const { toast } = useToast()
  const [departments, setDepartments] = useState<Department[]>([
    {
      id: "1",
      name: "Computer Science & Engineering",
      code: "CSE",
      head: "Dr. Rajesh Kumar",
      faculty: 15,
      students: 480,
      courses: 24,
      established: "1995",
      description: "Leading department in computer science and software engineering",
    },
    {
      id: "2",
      name: "Electronics & Communication",
      code: "ECE",
      head: "Dr. Priya Sharma",
      faculty: 12,
      students: 360,
      courses: 20,
      established: "1998",
      description: "Excellence in electronics and communication technologies",
    },
    {
      id: "3",
      name: "Mechanical Engineering",
      code: "MECH",
      head: "Dr. Amit Singh",
      faculty: 10,
      students: 320,
      courses: 18,
      established: "1992",
      description: "Traditional mechanical engineering with modern applications",
    },
  ])

  const [isAddOpen, setIsAddOpen] = useState(false)
  const [newDept, setNewDept] = useState({
    name: "",
    code: "",
    head: "",
    description: "",
  })

  const handleAddDepartment = () => {
    if (!newDept.name || !newDept.code || !newDept.head) {
      toast({
        title: "Validation Error",
        description: "Please fill in all required fields",
        variant: "destructive",
      })
      return
    }

    const department: Department = {
      id: Date.now().toString(),
      ...newDept,
      faculty: 0,
      students: 0,
      courses: 0,
      established: new Date().getFullYear().toString(),
    }

    setDepartments((prev) => [...prev, department])
    setIsAddOpen(false)
    setNewDept({ name: "", code: "", head: "", description: "" })

    toast({
      title: "Success",
      description: "Department added successfully",
    })
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Department Management</h1>
            <p className="text-muted-foreground mt-1">Manage academic departments and their information.</p>
          </div>
          <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
            <DialogTrigger asChild>
              <Button className="gap-2">
                <Plus className="h-4 w-4" />
                Add Department
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Department</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="name">Department Name *</Label>
                  <Input
                    id="name"
                    value={newDept.name}
                    onChange={(e) => setNewDept((prev) => ({ ...prev, name: e.target.value }))}
                    placeholder="e.g., Computer Science & Engineering"
                  />
                </div>
                <div>
                  <Label htmlFor="code">Department Code *</Label>
                  <Input
                    id="code"
                    value={newDept.code}
                    onChange={(e) => setNewDept((prev) => ({ ...prev, code: e.target.value.toUpperCase() }))}
                    placeholder="e.g., CSE"
                  />
                </div>
                <div>
                  <Label htmlFor="head">Department Head *</Label>
                  <Input
                    id="head"
                    value={newDept.head}
                    onChange={(e) => setNewDept((prev) => ({ ...prev, head: e.target.value }))}
                    placeholder="e.g., Dr. John Smith"
                  />
                </div>
                <div>
                  <Label htmlFor="description">Description</Label>
                  <Input
                    id="description"
                    value={newDept.description}
                    onChange={(e) => setNewDept((prev) => ({ ...prev, description: e.target.value }))}
                    placeholder="Brief description of the department"
                  />
                </div>
                <div className="flex justify-end gap-2 pt-4">
                  <Button variant="outline" onClick={() => setIsAddOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleAddDepartment}>Add Department</Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {departments.map((dept) => (
            <Card key={dept.id}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-lg">{dept.name}</CardTitle>
                    <Badge variant="secondary" className="mt-1">
                      {dept.code}
                    </Badge>
                  </div>
                  <div className="flex gap-1">
                    <Button variant="ghost" size="sm">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <p className="text-sm text-muted-foreground">{dept.description}</p>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="flex items-center gap-2">
                        <GraduationCap className="h-4 w-4" />
                        Head
                      </span>
                      <span className="font-medium">{dept.head}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="flex items-center gap-2">
                        <Users className="h-4 w-4" />
                        Faculty
                      </span>
                      <span className="font-medium">{dept.faculty}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="flex items-center gap-2">
                        <Users className="h-4 w-4" />
                        Students
                      </span>
                      <span className="font-medium">{dept.students}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="flex items-center gap-2">
                        <BookOpen className="h-4 w-4" />
                        Courses
                      </span>
                      <span className="font-medium">{dept.courses}</span>
                    </div>
                  </div>
                  <div className="pt-2 border-t">
                    <p className="text-xs text-muted-foreground">Established: {dept.established}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  )
}
