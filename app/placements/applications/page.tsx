"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, FileText, User, Building2, Calendar, CheckCircle, XCircle, Clock } from "lucide-react"

const applications = [
  {
    id: 1,
    studentName: "Rahul Sharma",
    studentId: "CS2021001",
    jobTitle: "Software Engineer",
    company: "TechCorp Solutions",
    appliedDate: "2024-01-20",
    status: "Under Review",
    cgpa: 8.5,
    resume: "rahul_sharma_resume.pdf",
    coverLetter: "Yes",
  },
  {
    id: 2,
    studentName: "Priya Patel",
    studentId: "CS2021002",
    jobTitle: "Data Analyst",
    company: "DataViz Inc",
    appliedDate: "2024-01-18",
    status: "Shortlisted",
    cgpa: 9.1,
    resume: "priya_patel_resume.pdf",
    coverLetter: "Yes",
  },
  {
    id: 3,
    studentName: "Amit Kumar",
    studentId: "CS2021003",
    jobTitle: "Software Engineer",
    company: "TechCorp Solutions",
    appliedDate: "2024-01-15",
    status: "Rejected",
    cgpa: 7.8,
    resume: "amit_kumar_resume.pdf",
    coverLetter: "No",
  },
  {
    id: 4,
    studentName: "Sneha Reddy",
    studentId: "CS2021004",
    jobTitle: "UI/UX Designer",
    company: "DesignStudio Pro",
    appliedDate: "2024-01-12",
    status: "Selected",
    cgpa: 8.9,
    resume: "sneha_reddy_resume.pdf",
    coverLetter: "Yes",
  },
]

export default function ApplicationsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")
  const [filterCompany, setFilterCompany] = useState("all")

  const filteredApplications = applications.filter((app) => {
    const matchesSearch =
      app.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.studentId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.jobTitle.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === "all" || app.status.toLowerCase().replace(" ", "-") === filterStatus
    const matchesCompany = filterCompany === "all" || app.company === filterCompany

    return matchesSearch && matchesStatus && matchesCompany
  })

  const companies = [...new Set(applications.map((app) => app.company))]

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Selected":
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case "Rejected":
        return <XCircle className="h-4 w-4 text-red-500" />
      case "Shortlisted":
        return <CheckCircle className="h-4 w-4 text-blue-500" />
      default:
        return <Clock className="h-4 w-4 text-yellow-500" />
    }
  }

  const getStatusVariant = (status: string) => {
    switch (status) {
      case "Selected":
        return "default"
      case "Rejected":
        return "destructive"
      case "Shortlisted":
        return "secondary"
      default:
        return "outline"
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Job Applications</h1>
          <p className="text-muted-foreground">Track and manage student job applications</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Applications</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{applications.length}</div>
            <p className="text-xs text-muted-foreground">+5 from last week</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Under Review</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{applications.filter((a) => a.status === "Under Review").length}</div>
            <p className="text-xs text-muted-foreground">Pending review</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Shortlisted</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{applications.filter((a) => a.status === "Shortlisted").length}</div>
            <p className="text-xs text-muted-foreground">Selected for interview</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Success Rate</CardTitle>
            <User className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">25%</div>
            <p className="text-xs text-muted-foreground">Applications to selections</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search applications..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-8"
          />
        </div>
        <Select value={filterStatus} onValueChange={setFilterStatus}>
          <SelectTrigger className="w-[200px]">
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="under-review">Under Review</SelectItem>
            <SelectItem value="shortlisted">Shortlisted</SelectItem>
            <SelectItem value="selected">Selected</SelectItem>
            <SelectItem value="rejected">Rejected</SelectItem>
          </SelectContent>
        </Select>
        <Select value={filterCompany} onValueChange={setFilterCompany}>
          <SelectTrigger className="w-[200px]">
            <SelectValue placeholder="Filter by company" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Companies</SelectItem>
            {companies.map((company) => (
              <SelectItem key={company} value={company}>
                {company}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Applications List */}
      <div className="grid gap-4">
        {filteredApplications.map((application) => (
          <Card key={application.id}>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-lg">{application.studentName}</CardTitle>
                  <CardDescription className="flex items-center gap-4 mt-1">
                    <span>ID: {application.studentId}</span>
                    <span>CGPA: {application.cgpa}</span>
                  </CardDescription>
                </div>
                <Badge variant={getStatusVariant(application.status)}>
                  <div className="flex items-center gap-1">
                    {getStatusIcon(application.status)}
                    {application.status}
                  </div>
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Building2 className="h-4 w-4" />
                    {application.company}
                  </span>
                  <span>{application.jobTitle}</span>
                  <span className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    Applied: {new Date(application.appliedDate).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex items-center gap-4 text-sm">
                  <span>
                    Resume: <strong>{application.resume}</strong>
                  </span>
                  <span>
                    Cover Letter: <strong>{application.coverLetter}</strong>
                  </span>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    View Profile
                  </Button>
                  <Button variant="outline" size="sm">
                    Download Resume
                  </Button>
                  <Button variant="outline" size="sm">
                    Contact Student
                  </Button>
                  <Button size="sm">Update Status</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
