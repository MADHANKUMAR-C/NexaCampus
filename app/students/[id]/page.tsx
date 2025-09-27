"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { StudentProfileCard } from "@/components/students/student-profile-card"
import { AttendanceChart } from "@/components/students/attendance-chart"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { mockStudents, mockAttendanceData } from "@/lib/mock-data"
import { ArrowLeft, Download, FileText, DollarSign, Award } from "lucide-react"
import { useRouter } from "next/navigation"

interface StudentDetailPageProps {
  params: {
    id: string
  }
}

export default function StudentDetailPage({ params }: StudentDetailPageProps) {
  const router = useRouter()

  const [student] = useState(() => {
    // First try to find the student in mock data
    let foundStudent = mockStudents.find((s) => s.id === params.id)

    // If not found and ID is numeric, try to find by index or create fallback
    if (!foundStudent && params.id) {
      // Create a fallback student for demonstration
      foundStudent = {
        id: params.id,
        rollNumber: `STU${params.id.padStart(4, "0")}`,
        department: "Computer Science",
        semester: 3,
        personalInfo: {
          firstName: "Sample",
          lastName: "Student",
          email: `student${params.id}@college.edu`,
          phone: "+91 9876543210",
          dateOfBirth: new Date("2002-05-15"),
          address: "123 Student Street, College City",
          bloodGroup: "O+",
          gender: "Male",
          nationality: "Indian",
          religion: "Hindu",
          category: "General",
          fatherName: "Father Name",
          motherName: "Mother Name",
          guardianPhone: "+91 9876543211",
        },
        academicInfo: {
          admissionDate: new Date("2021-08-15"),
          currentCGPA: 8.5,
          totalCredits: 120,
          projects: [
            {
              title: "Web Development Project",
              description: "Full-stack web application using React and Node.js",
              guide: "Dr. Smith",
              status: "completed",
              marks: 85,
            },
          ],
          achievements: ["Dean's List 2023", "Best Project Award"],
        },
        financialInfo: {
          totalFees: 150000,
          paidAmount: 100000,
          pendingAmount: 50000,
          scholarships: [],
        },
        hostelInfo: {
          block: "A",
          roomNumber: "101",
          checkInDate: new Date("2021-08-20"),
          messSubscription: true,
        },
      }
    }

    return foundStudent
  })

  if (!student) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-muted-foreground">Student Not Found</h2>
            <p className="text-muted-foreground mt-2">The requested student profile could not be found.</p>
            <Button onClick={() => router.back()} className="mt-4">
              Go Back
            </Button>
          </div>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="outline" size="icon" onClick={() => router.back()}>
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-foreground">
                {student.personalInfo.firstName} {student.personalInfo.lastName}
              </h1>
              <p className="text-muted-foreground mt-1">
                {student.rollNumber} • {student.department} • Semester {student.semester}
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Export Profile
            </Button>
            <Button variant="outline">
              <FileText className="h-4 w-4 mr-2" />
              Generate Report
            </Button>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Profile */}
          <div className="lg:col-span-2">
            <StudentProfileCard student={student} />
          </div>

          {/* Right Column - Attendance */}
          <div className="lg:col-span-1">
            <AttendanceChart attendanceData={mockAttendanceData} studentId={student.id} />
          </div>
        </div>

        {/* Detailed Tabs */}
        <Tabs defaultValue="academic" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="academic">Academic</TabsTrigger>
            <TabsTrigger value="financial">Financial</TabsTrigger>
            <TabsTrigger value="hostel">Hostel</TabsTrigger>
            <TabsTrigger value="documents">Documents</TabsTrigger>
          </TabsList>

          <TabsContent value="academic" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Projects */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="h-5 w-5" />
                    Projects
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {student.academicInfo.projects.map((project, index) => (
                    <div key={index} className="p-4 border rounded-lg">
                      <h4 className="font-semibold">{project.title}</h4>
                      <p className="text-sm text-muted-foreground mt-1">{project.description}</p>
                      <div className="flex items-center justify-between mt-3">
                        <span className="text-sm">Guide: {project.guide}</span>
                        <div className="flex items-center gap-2">
                          <Badge variant={project.status === "completed" ? "default" : "secondary"}>
                            {project.status}
                          </Badge>
                          {project.marks && <Badge variant="outline">{project.marks}/100</Badge>}
                        </div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Achievements */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Award className="h-5 w-5" />
                    Achievements
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {student.academicInfo.achievements.map((achievement, index) => (
                      <div key={index} className="flex items-center gap-3 p-3 bg-yellow-50 rounded-lg">
                        <Award className="h-4 w-4 text-yellow-600" />
                        <span className="font-medium">{achievement}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="financial" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Fee Breakdown */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <DollarSign className="h-5 w-5" />
                    Fee Breakdown
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                      <span>Total Fees</span>
                      <span className="font-bold">₹{student.financialInfo.totalFees.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                      <span>Paid Amount</span>
                      <span className="font-bold text-green-600">
                        ₹{student.financialInfo.paidAmount.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-red-50 rounded-lg">
                      <span>Pending Amount</span>
                      <span className="font-bold text-red-600">
                        ₹{student.financialInfo.pendingAmount.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Scholarships */}
              <Card>
                <CardHeader>
                  <CardTitle>Scholarships</CardTitle>
                </CardHeader>
                <CardContent>
                  {student.financialInfo.scholarships.length > 0 ? (
                    <div className="space-y-3">
                      {student.financialInfo.scholarships.map((scholarship, index) => (
                        <div key={index} className="p-3 border rounded-lg">
                          <h4 className="font-semibold">{scholarship.name}</h4>
                          <p className="text-sm text-muted-foreground">Provider: {scholarship.provider}</p>
                          <div className="flex justify-between items-center mt-2">
                            <span className="text-sm">AY: {scholarship.academicYear}</span>
                            <Badge variant="default">₹{scholarship.amount.toLocaleString()}</Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-muted-foreground text-center py-8">No scholarships awarded</p>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="hostel" className="space-y-6">
            {student.hostelInfo ? (
              <Card>
                <CardHeader>
                  <CardTitle>Hostel Information</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium text-muted-foreground">Block & Room</label>
                        <p className="text-lg font-semibold">
                          Block {student.hostelInfo.block} - Room {student.hostelInfo.roomNumber}
                        </p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-muted-foreground">Check-in Date</label>
                        <p>{student.hostelInfo.checkInDate.toLocaleDateString()}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-muted-foreground">Mess Subscription</label>
                        <Badge variant={student.hostelInfo.messSubscription ? "default" : "secondary"}>
                          {student.hostelInfo.messSubscription ? "Active" : "Inactive"}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Card>
                <CardContent className="text-center py-8">
                  <p className="text-muted-foreground">Student is not allocated to any hostel</p>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="documents" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Document Management</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">Document management system coming soon</p>
                  <Button variant="outline" className="mt-4 bg-transparent">
                    Upload Documents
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
