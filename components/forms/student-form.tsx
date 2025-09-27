"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { useDataStore } from "@/lib/data-store"
import { useAsync } from "@/hooks/use-async"
import type { Student } from "@/lib/types"
import { Loader2, AlertCircle } from "lucide-react"

interface StudentFormProps {
  student?: Student
  onSubmit?: (student: Student) => void
  onCancel?: () => void
}

export function StudentForm({ student, onSubmit, onCancel }: StudentFormProps) {
  const { addStudent, updateStudent } = useDataStore()

  const { loading, error, execute } = useAsync({
    showErrorToast: true,
    showSuccessToast: true,
    successMessage: student ? "Student updated successfully" : "Student added successfully",
  })

  const [formData, setFormData] = useState({
    // Personal Info
    firstName: student?.personalInfo.firstName || "",
    lastName: student?.personalInfo.lastName || "",
    dateOfBirth: student?.personalInfo.dateOfBirth?.toISOString().split("T")[0] || "",
    gender: student?.personalInfo.gender || "",
    email: student?.personalInfo.email || "",
    phone: student?.personalInfo.phone || "",
    address: student?.personalInfo.address || "",

    // Academic Info
    rollNumber: student?.rollNumber || "",
    admissionNumber: student?.admissionNumber || "",
    department: student?.department || "",
    semester: student?.semester?.toString() || "",
    batch: student?.batch || "",

    // Guardian Info
    guardianName: student?.guardianInfo.name || "",
    guardianPhone: student?.guardianInfo.phone || "",
    guardianEmail: student?.guardianInfo.email || "",
    guardianRelation: student?.guardianInfo.relation || "",
  })

  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({})

  const validateForm = (): boolean => {
    const errors: Record<string, string> = {}

    // Personal Info validation
    if (!formData.firstName.trim()) errors.firstName = "First name is required"
    if (!formData.lastName.trim()) errors.lastName = "Last name is required"
    if (!formData.dateOfBirth) errors.dateOfBirth = "Date of birth is required"
    if (!formData.gender) errors.gender = "Gender is required"
    if (!formData.email.trim()) errors.email = "Email is required"
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = "Please enter a valid email address"
    }
    if (!formData.phone.trim()) errors.phone = "Phone number is required"
    else if (!/^\d{10}$/.test(formData.phone.replace(/\D/g, ""))) {
      errors.phone = "Please enter a valid 10-digit phone number"
    }
    if (!formData.address.trim()) errors.address = "Address is required"

    // Academic Info validation
    if (!formData.rollNumber.trim()) errors.rollNumber = "Roll number is required"
    if (!formData.admissionNumber.trim()) errors.admissionNumber = "Admission number is required"
    if (!formData.department) errors.department = "Department is required"
    if (!formData.semester) errors.semester = "Semester is required"
    if (!formData.batch.trim()) errors.batch = "Batch is required"

    // Guardian Info validation
    if (!formData.guardianName.trim()) errors.guardianName = "Guardian name is required"
    if (!formData.guardianPhone.trim()) errors.guardianPhone = "Guardian phone is required"
    if (!formData.guardianRelation) errors.guardianRelation = "Guardian relation is required"

    setValidationErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Clear previous validation errors
    setValidationErrors({})

    // Validate form
    if (!validateForm()) {
      return
    }

    const studentData: Student = {
      id: student?.id || Date.now().toString(),
      personalInfo: {
        firstName: formData.firstName.trim(),
        lastName: formData.lastName.trim(),
        dateOfBirth: new Date(formData.dateOfBirth),
        gender: formData.gender as "male" | "female" | "other",
        email: formData.email.trim().toLowerCase(),
        phone: formData.phone.trim(),
        address: formData.address.trim(),
      },
      rollNumber: formData.rollNumber.trim(),
      admissionNumber: formData.admissionNumber.trim(),
      department: formData.department,
      semester: Number.parseInt(formData.semester),
      batch: formData.batch.trim(),
      academicInfo: student?.academicInfo || {
        cgpa: 0,
        sgpa: [],
        backlogs: 0,
        credits: 0,
      },
      financialInfo: student?.financialInfo || {
        totalFee: 150000,
        paidAmount: 0,
        pendingAmount: 150000,
        scholarshipAmount: 0,
      },
      guardianInfo: {
        name: formData.guardianName.trim(),
        phone: formData.guardianPhone.trim(),
        email: formData.guardianEmail.trim(),
        relation: formData.guardianRelation,
      },
      enrollmentDate: student?.enrollmentDate || new Date(),
      status: student?.status || "active",
    }

    try {
      await execute(async () => {
        if (student) {
          await updateStudent(student.id, studentData)
        } else {
          await addStudent(studentData)
        }
        return studentData
      })

      // Only call onSubmit if the operation was successful
      onSubmit?.(studentData)
    } catch (error) {
      // Error is already handled by useAsync hook
      console.error("Form submission failed:", error)
    }
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    // Clear validation error when user starts typing
    if (validationErrors[field]) {
      setValidationErrors((prev) => {
        const newErrors = { ...prev }
        delete newErrors[field]
        return newErrors
      })
    }
  }

  const getFieldError = (field: string) => validationErrors[field]

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error.message}</AlertDescription>
        </Alert>
      )}

      <Tabs defaultValue="personal" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="personal">Personal Info</TabsTrigger>
          <TabsTrigger value="academic">Academic Info</TabsTrigger>
          <TabsTrigger value="guardian">Guardian Info</TabsTrigger>
        </TabsList>

        <TabsContent value="personal" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Personal Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name *</Label>
                  <Input
                    id="firstName"
                    value={formData.firstName}
                    onChange={(e) => handleInputChange("firstName", e.target.value)}
                    disabled={loading}
                    className={getFieldError("firstName") ? "border-destructive" : ""}
                  />
                  {getFieldError("firstName") && (
                    <p className="text-sm text-destructive">{getFieldError("firstName")}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name *</Label>
                  <Input
                    id="lastName"
                    value={formData.lastName}
                    onChange={(e) => handleInputChange("lastName", e.target.value)}
                    disabled={loading}
                    className={getFieldError("lastName") ? "border-destructive" : ""}
                  />
                  {getFieldError("lastName") && <p className="text-sm text-destructive">{getFieldError("lastName")}</p>}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="dateOfBirth">Date of Birth *</Label>
                  <Input
                    id="dateOfBirth"
                    type="date"
                    value={formData.dateOfBirth}
                    onChange={(e) => handleInputChange("dateOfBirth", e.target.value)}
                    disabled={loading}
                    className={getFieldError("dateOfBirth") ? "border-destructive" : ""}
                  />
                  {getFieldError("dateOfBirth") && (
                    <p className="text-sm text-destructive">{getFieldError("dateOfBirth")}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="gender">Gender *</Label>
                  <Select
                    value={formData.gender}
                    onValueChange={(value) => handleInputChange("gender", value)}
                    disabled={loading}
                  >
                    <SelectTrigger className={getFieldError("gender") ? "border-destructive" : ""}>
                      <SelectValue placeholder="Select gender" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                  {getFieldError("gender") && <p className="text-sm text-destructive">{getFieldError("gender")}</p>}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    disabled={loading}
                    className={getFieldError("email") ? "border-destructive" : ""}
                  />
                  {getFieldError("email") && <p className="text-sm text-destructive">{getFieldError("email")}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone *</Label>
                  <Input
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => handleInputChange("phone", e.target.value)}
                    disabled={loading}
                    className={getFieldError("phone") ? "border-destructive" : ""}
                  />
                  {getFieldError("phone") && <p className="text-sm text-destructive">{getFieldError("phone")}</p>}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="address">Address *</Label>
                <Textarea
                  id="address"
                  value={formData.address}
                  onChange={(e) => handleInputChange("address", e.target.value)}
                  disabled={loading}
                  className={getFieldError("address") ? "border-destructive" : ""}
                />
                {getFieldError("address") && <p className="text-sm text-destructive">{getFieldError("address")}</p>}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="academic" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Academic Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="rollNumber">Roll Number *</Label>
                  <Input
                    id="rollNumber"
                    value={formData.rollNumber}
                    onChange={(e) => handleInputChange("rollNumber", e.target.value)}
                    disabled={loading}
                    className={getFieldError("rollNumber") ? "border-destructive" : ""}
                  />
                  {getFieldError("rollNumber") && (
                    <p className="text-sm text-destructive">{getFieldError("rollNumber")}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="admissionNumber">Admission Number *</Label>
                  <Input
                    id="admissionNumber"
                    value={formData.admissionNumber}
                    onChange={(e) => handleInputChange("admissionNumber", e.target.value)}
                    disabled={loading}
                    className={getFieldError("admissionNumber") ? "border-destructive" : ""}
                  />
                  {getFieldError("admissionNumber") && (
                    <p className="text-sm text-destructive">{getFieldError("admissionNumber")}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="department">Department *</Label>
                  <Select
                    value={formData.department}
                    onValueChange={(value) => handleInputChange("department", value)}
                    disabled={loading}
                  >
                    <SelectTrigger className={getFieldError("department") ? "border-destructive" : ""}>
                      <SelectValue placeholder="Select department" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="CSE">Computer Science</SelectItem>
                      <SelectItem value="ECE">Electronics & Communication</SelectItem>
                      <SelectItem value="MECH">Mechanical</SelectItem>
                      <SelectItem value="CIVIL">Civil</SelectItem>
                      <SelectItem value="EEE">Electrical & Electronics</SelectItem>
                    </SelectContent>
                  </Select>
                  {getFieldError("department") && (
                    <p className="text-sm text-destructive">{getFieldError("department")}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="semester">Semester *</Label>
                  <Select
                    value={formData.semester}
                    onValueChange={(value) => handleInputChange("semester", value)}
                    disabled={loading}
                  >
                    <SelectTrigger className={getFieldError("semester") ? "border-destructive" : ""}>
                      <SelectValue placeholder="Select semester" />
                    </SelectTrigger>
                    <SelectContent>
                      {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => (
                        <SelectItem key={sem} value={sem.toString()}>
                          Semester {sem}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {getFieldError("semester") && <p className="text-sm text-destructive">{getFieldError("semester")}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="batch">Batch *</Label>
                  <Input
                    id="batch"
                    placeholder="e.g., 2021-2025"
                    value={formData.batch}
                    onChange={(e) => handleInputChange("batch", e.target.value)}
                    disabled={loading}
                    className={getFieldError("batch") ? "border-destructive" : ""}
                  />
                  {getFieldError("batch") && <p className="text-sm text-destructive">{getFieldError("batch")}</p>}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="guardian" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Guardian Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="guardianName">Guardian Name *</Label>
                  <Input
                    id="guardianName"
                    value={formData.guardianName}
                    onChange={(e) => handleInputChange("guardianName", e.target.value)}
                    disabled={loading}
                    className={getFieldError("guardianName") ? "border-destructive" : ""}
                  />
                  {getFieldError("guardianName") && (
                    <p className="text-sm text-destructive">{getFieldError("guardianName")}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="guardianRelation">Relation *</Label>
                  <Select
                    value={formData.guardianRelation}
                    onValueChange={(value) => handleInputChange("guardianRelation", value)}
                    disabled={loading}
                  >
                    <SelectTrigger className={getFieldError("guardianRelation") ? "border-destructive" : ""}>
                      <SelectValue placeholder="Select relation" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="father">Father</SelectItem>
                      <SelectItem value="mother">Mother</SelectItem>
                      <SelectItem value="guardian">Guardian</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                  {getFieldError("guardianRelation") && (
                    <p className="text-sm text-destructive">{getFieldError("guardianRelation")}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="guardianPhone">Guardian Phone *</Label>
                  <Input
                    id="guardianPhone"
                    value={formData.guardianPhone}
                    onChange={(e) => handleInputChange("guardianPhone", e.target.value)}
                    disabled={loading}
                    className={getFieldError("guardianPhone") ? "border-destructive" : ""}
                  />
                  {getFieldError("guardianPhone") && (
                    <p className="text-sm text-destructive">{getFieldError("guardianPhone")}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="guardianEmail">Guardian Email</Label>
                  <Input
                    id="guardianEmail"
                    type="email"
                    value={formData.guardianEmail}
                    onChange={(e) => handleInputChange("guardianEmail", e.target.value)}
                    disabled={loading}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <div className="flex justify-end gap-2">
        {onCancel && (
          <Button type="button" variant="outline" onClick={onCancel} disabled={loading}>
            Cancel
          </Button>
        )}
        <Button type="submit" disabled={loading}>
          {loading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              {student ? "Updating..." : "Adding..."}
            </>
          ) : student ? (
            "Update Student"
          ) : (
            "Add Student"
          )}
        </Button>
      </div>
    </form>
  )
}
