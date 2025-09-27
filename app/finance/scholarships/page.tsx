"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Progress } from "@/components/ui/progress"
import { mockScholarshipPrograms, mockScholarshipApplications } from "@/lib/mock-data"
import { Award, Users, Calendar, Plus, Eye, Edit } from "lucide-react"
import { format } from "date-fns"

export default function ScholarshipsPage() {
  const [programs] = useState(mockScholarshipPrograms)
  const [applications] = useState(mockScholarshipApplications)

  const getTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      merit: "bg-blue-100 text-blue-800",
      need: "bg-green-100 text-green-800",
      sports: "bg-orange-100 text-orange-800",
      minority: "bg-purple-100 text-purple-800",
      government: "bg-red-100 text-red-800",
    }
    return colors[type] || "bg-gray-100 text-gray-800"
  }

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      pending: "bg-yellow-100 text-yellow-800",
      approved: "bg-green-100 text-green-800",
      rejected: "bg-red-100 text-red-800",
      waitlisted: "bg-blue-100 text-blue-800",
    }
    return colors[status] || "bg-gray-100 text-gray-800"
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Scholarship Management</h1>
            <p className="text-muted-foreground mt-1">Manage scholarship programs and applications.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <Eye className="h-4 w-4 mr-2" />
              View Reports
            </Button>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              Add Program
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-primary">{programs.length}</div>
              <p className="text-xs text-muted-foreground">Active Programs</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-green-600">
                {programs.reduce((sum, p) => sum + p.currentRecipients, 0)}
              </div>
              <p className="text-xs text-muted-foreground">Recipients</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-blue-600">
                ₹{(programs.reduce((sum, p) => sum + p.amount * p.currentRecipients, 0) / 100000).toFixed(1)}L
              </div>
              <p className="text-xs text-muted-foreground">Total Disbursed</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-orange-600">{applications.length}</div>
              <p className="text-xs text-muted-foreground">Applications</p>
            </CardContent>
          </Card>
        </div>

        {/* Scholarship Programs */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="h-5 w-5" />
              Scholarship Programs
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {programs.map((program) => {
                const utilizationPercentage = Math.round((program.currentRecipients / program.maxRecipients) * 100)
                return (
                  <Card key={program.id} className="hover:shadow-md transition-shadow">
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle className="text-lg">{program.name}</CardTitle>
                          <p className="text-sm text-muted-foreground">{program.provider}</p>
                        </div>
                        <Badge variant="secondary" className={getTypeColor(program.type)}>
                          {program.type}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="text-center p-3 bg-primary/5 rounded-lg">
                        <div className="text-2xl font-bold text-primary">₹{program.amount.toLocaleString()}</div>
                        <div className="text-xs text-muted-foreground">Award Amount</div>
                      </div>

                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Recipients</span>
                          <span className="font-medium">
                            {program.currentRecipients}/{program.maxRecipients}
                          </span>
                        </div>
                        <Progress value={utilizationPercentage} className="h-2" />
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm">
                          <Calendar className="h-4 w-4 text-muted-foreground" />
                          <span>Deadline: {format(program.applicationDeadline, "MMM d, yyyy")}</span>
                        </div>
                      </div>

                      <div>
                        <p className="text-xs font-medium text-muted-foreground mb-2">Eligibility:</p>
                        <ul className="text-xs text-muted-foreground space-y-1">
                          {program.eligibilityCriteria.slice(0, 2).map((criteria, index) => (
                            <li key={index} className="flex items-start gap-2">
                              <span className="text-primary mt-1">•</span>
                              <span>{criteria}</span>
                            </li>
                          ))}
                          {program.eligibilityCriteria.length > 2 && (
                            <li className="text-primary">+{program.eligibilityCriteria.length - 2} more...</li>
                          )}
                        </ul>
                      </div>

                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                          <Eye className="h-3 w-3 mr-1" />
                          View
                        </Button>
                        <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                          <Edit className="h-3 w-3 mr-1" />
                          Edit
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Recent Applications */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Recent Applications
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student</TableHead>
                  <TableHead>Scholarship</TableHead>
                  <TableHead>Applied Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Reviewed By</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {applications.map((application) => {
                  const program = programs.find((p) => p.id === application.scholarshipId)
                  return (
                    <TableRow key={application.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                            <span className="text-sm font-medium text-primary">S</span>
                          </div>
                          <span>Student {application.studentId}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">{program?.name}</div>
                          <div className="text-sm text-muted-foreground">₹{program?.amount.toLocaleString()}</div>
                        </div>
                      </TableCell>
                      <TableCell>{format(application.applicationDate, "MMM d, yyyy")}</TableCell>
                      <TableCell>
                        <Badge variant="secondary" className={getStatusColor(application.status)}>
                          {application.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {application.reviewedBy || "Pending"}
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-1">
                          <Button variant="outline" size="sm" className="bg-transparent">
                            <Eye className="h-3 w-3" />
                          </Button>
                          <Button variant="outline" size="sm" className="bg-transparent">
                            <Edit className="h-3 w-3" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
