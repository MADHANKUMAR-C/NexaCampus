"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Progress } from "@/components/ui/progress"
import { Building2, TrendingUp, Users, Briefcase, Search, Plus, Eye, ExternalLink } from "lucide-react"
import {
  mockCompanies,
  mockJobPostings,
  mockPlacementApplications,
  mockPlacementStats,
  mockStudents,
} from "@/lib/mock-data"

export default function PlacementsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedJobType, setSelectedJobType] = useState("all")

  const filteredJobs = mockJobPostings.filter((job) => {
    const company = mockCompanies.find((c) => c.id === job.companyId)
    const matchesSearch =
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      company?.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = selectedJobType === "all" || job.jobType === selectedJobType
    return matchesSearch && matchesType
  })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Placement Management</h1>
          <p className="text-muted-foreground">Manage companies, job postings, and student placements</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Add Company
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Placement Rate</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockPlacementStats.placementPercentage}%</div>
            <p className="text-xs text-muted-foreground">
              {mockPlacementStats.placedStudents} of {mockPlacementStats.totalStudents} students
            </p>
            <Progress value={mockPlacementStats.placementPercentage} className="mt-2" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Average Package</CardTitle>
            <Briefcase className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹{(mockPlacementStats.averagePackage / 100000).toFixed(1)}L</div>
            <p className="text-xs text-muted-foreground">
              Highest: ₹{(mockPlacementStats.highestPackage / 100000).toFixed(1)}L
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Partner Companies</CardTitle>
            <Building2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockPlacementStats.totalCompanies}</div>
            <p className="text-xs text-muted-foreground">{mockCompanies.length} active partnerships</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Jobs</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockPlacementStats.activeJobPostings}</div>
            <p className="text-xs text-muted-foreground">Open positions</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="jobs" className="space-y-4">
        <TabsList>
          <TabsTrigger value="jobs">Job Postings</TabsTrigger>
          <TabsTrigger value="companies">Companies</TabsTrigger>
          <TabsTrigger value="applications">Applications</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="jobs" className="space-y-4">
          <div className="flex items-center space-x-2">
            <div className="relative flex-1">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search jobs or companies..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-8"
              />
            </div>
            <Select value={selectedJobType} onValueChange={setSelectedJobType}>
              <SelectTrigger className="w-[200px]">
                <SelectValue placeholder="Job type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="full-time">Full Time</SelectItem>
                <SelectItem value="internship">Internship</SelectItem>
                <SelectItem value="part-time">Part Time</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredJobs.map((job) => {
              const company = mockCompanies.find((c) => c.id === job.companyId)
              return (
                <Card key={job.id}>
                  <CardHeader>
                    <CardTitle className="line-clamp-2">{job.title}</CardTitle>
                    <CardDescription>{company?.name}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <Badge variant="outline" className="capitalize">
                        {job.jobType}
                      </Badge>
                      <Badge variant={job.status === "open" ? "default" : "secondary"}>{job.status}</Badge>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">Package</p>
                        <p className="font-medium">₹{(job.packageOffered / 100000).toFixed(1)}L</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Location</p>
                        <p className="font-medium">{job.location}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Min CGPA</p>
                        <p className="font-medium">{job.minCGPA}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Applications</p>
                        <p className="font-medium">{job.totalApplications}</p>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-2">Eligible Departments</p>
                      <div className="flex flex-wrap gap-1">
                        {job.eligibleDepartments.map((dept) => (
                          <Badge key={dept} variant="outline" className="text-xs">
                            {dept}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Deadline</p>
                      <p className="text-sm font-medium">{job.applicationDeadline.toLocaleDateString()}</p>
                    </div>
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                        <Eye className="mr-2 h-4 w-4" />
                        View
                      </Button>
                      <Button size="sm" className="flex-1">
                        Manage
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </TabsContent>

        <TabsContent value="companies" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {mockCompanies.map((company) => (
              <Card key={company.id}>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    {company.name}
                    <Badge variant={company.isActive ? "default" : "secondary"}>
                      {company.isActive ? "Active" : "Inactive"}
                    </Badge>
                  </CardTitle>
                  <CardDescription>{company.industry}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground line-clamp-3">{company.description}</p>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Contact Person</span>
                      <span className="font-medium">{company.contactPerson}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Email</span>
                      <span className="font-medium">{company.contactEmail}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Registered</span>
                      <span className="font-medium">{company.registeredDate.toLocaleDateString()}</span>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                      <ExternalLink className="mr-2 h-4 w-4" />
                      Website
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                      <Eye className="mr-2 h-4 w-4" />
                      Details
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="applications" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Student Applications</CardTitle>
              <CardDescription>Track student job applications and interview status</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Student</TableHead>
                    <TableHead>Job Title</TableHead>
                    <TableHead>Company</TableHead>
                    <TableHead>Applied Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Interview Date</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockPlacementApplications.map((application) => {
                    const job = mockJobPostings.find((j) => j.id === application.jobId)
                    const company = mockCompanies.find((c) => c.id === job?.companyId)
                    const student = mockStudents.find((s) => s.id === application.studentId)
                    return (
                      <TableRow key={application.id}>
                        <TableCell className="font-medium">
                          {student?.personalInfo.firstName} {student?.personalInfo.lastName}
                        </TableCell>
                        <TableCell>{job?.title}</TableCell>
                        <TableCell>{company?.name}</TableCell>
                        <TableCell>{application.applicationDate.toLocaleDateString()}</TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              application.status === "selected"
                                ? "default"
                                : application.status === "shortlisted"
                                  ? "secondary"
                                  : application.status === "rejected"
                                    ? "destructive"
                                    : "outline"
                            }
                          >
                            {application.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          {application.interviewDate ? application.interviewDate.toLocaleDateString() : "TBD"}
                        </TableCell>
                        <TableCell>
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    )
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Department-wise Placement</CardTitle>
                <CardDescription>Placement statistics by department</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {Object.entries(mockPlacementStats.departmentWisePlacement).map(([dept, count]) => {
                    const percentage = Math.round((count / 100) * 100)
                    return (
                      <div key={dept} className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="font-medium">{dept}</span>
                          <span className="text-muted-foreground">
                            {count} students ({percentage}%)
                          </span>
                        </div>
                        <Progress value={percentage} className="h-2" />
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Placement Trends</CardTitle>
                <CardDescription>Monthly placement statistics</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div className="space-y-2">
                      <p className="text-2xl font-bold text-emerald-600">{mockPlacementStats.placedStudents}</p>
                      <p className="text-sm text-muted-foreground">Students Placed</p>
                    </div>
                    <div className="space-y-2">
                      <p className="text-2xl font-bold text-blue-600">
                        ₹{(mockPlacementStats.averagePackage / 100000).toFixed(1)}L
                      </p>
                      <p className="text-sm text-muted-foreground">Average Package</p>
                    </div>
                  </div>
                  <div className="pt-4 border-t">
                    <div className="flex items-center justify-between text-sm">
                      <span>Placement Target</span>
                      <span className="font-medium">80%</span>
                    </div>
                    <Progress value={mockPlacementStats.placementPercentage} className="mt-2" />
                    <p className="text-xs text-muted-foreground mt-1">
                      {(80 - mockPlacementStats.placementPercentage).toFixed(1)}% to reach target
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
