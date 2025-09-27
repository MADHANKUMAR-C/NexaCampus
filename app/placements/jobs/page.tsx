"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Building2, MapPin, Calendar, Users, DollarSign, Plus } from "lucide-react"

const jobOpenings = [
  {
    id: 1,
    title: "Software Engineer",
    company: "TechCorp Solutions",
    location: "Bangalore",
    salary: "₹8-12 LPA",
    type: "Full-time",
    experience: "0-2 years",
    skills: ["React", "Node.js", "MongoDB"],
    postedDate: "2024-01-15",
    deadline: "2024-02-15",
    applicants: 45,
    status: "Active",
  },
  {
    id: 2,
    title: "Data Analyst",
    company: "DataViz Inc",
    location: "Mumbai",
    salary: "₹6-9 LPA",
    type: "Full-time",
    experience: "0-1 years",
    skills: ["Python", "SQL", "Tableau"],
    postedDate: "2024-01-10",
    deadline: "2024-02-10",
    applicants: 32,
    status: "Active",
  },
  {
    id: 3,
    title: "Marketing Executive",
    company: "BrandMax Agency",
    location: "Delhi",
    salary: "₹4-6 LPA",
    type: "Full-time",
    experience: "0-2 years",
    skills: ["Digital Marketing", "SEO", "Content Writing"],
    postedDate: "2024-01-08",
    deadline: "2024-02-08",
    applicants: 28,
    status: "Active",
  },
  {
    id: 4,
    title: "UI/UX Designer",
    company: "DesignStudio Pro",
    location: "Pune",
    salary: "₹5-8 LPA",
    type: "Full-time",
    experience: "1-3 years",
    skills: ["Figma", "Adobe XD", "Prototyping"],
    postedDate: "2024-01-05",
    deadline: "2024-02-05",
    applicants: 19,
    status: "Closed",
  },
]

export default function JobsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterCompany, setFilterCompany] = useState("all")
  const [filterStatus, setFilterStatus] = useState("all")

  const filteredJobs = jobOpenings.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.company.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCompany = filterCompany === "all" || job.company === filterCompany
    const matchesStatus = filterStatus === "all" || job.status.toLowerCase() === filterStatus

    return matchesSearch && matchesCompany && matchesStatus
  })

  const companies = [...new Set(jobOpenings.map((job) => job.company))]

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Job Openings</h1>
          <p className="text-muted-foreground">Manage and track job opportunities for students</p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Add Job Opening
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Jobs</CardTitle>
            <Building2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{jobOpenings.length}</div>
            <p className="text-xs text-muted-foreground">+2 from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Jobs</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{jobOpenings.filter((j) => j.status === "Active").length}</div>
            <p className="text-xs text-muted-foreground">Currently accepting applications</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Applications</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{jobOpenings.reduce((sum, job) => sum + job.applicants, 0)}</div>
            <p className="text-xs text-muted-foreground">Across all job openings</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Salary</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹7.2 LPA</div>
            <p className="text-xs text-muted-foreground">Average package offered</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search jobs or companies..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-8"
          />
        </div>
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
        <Select value={filterStatus} onValueChange={setFilterStatus}>
          <SelectTrigger className="w-[150px]">
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="closed">Closed</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Job Listings */}
      <div className="grid gap-4">
        {filteredJobs.map((job) => (
          <Card key={job.id}>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-xl">{job.title}</CardTitle>
                  <CardDescription className="flex items-center gap-4 mt-2">
                    <span className="flex items-center gap-1">
                      <Building2 className="h-4 w-4" />
                      {job.company}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      {job.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <DollarSign className="h-4 w-4" />
                      {job.salary}
                    </span>
                  </CardDescription>
                </div>
                <Badge variant={job.status === "Active" ? "default" : "secondary"}>{job.status}</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Required Skills:</p>
                  <div className="flex gap-2 flex-wrap">
                    {job.skills.map((skill) => (
                      <Badge key={skill} variant="outline">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div className="flex justify-between items-center text-sm text-muted-foreground">
                  <span>Experience: {job.experience}</span>
                  <span>Applications: {job.applicants}</span>
                  <span>Deadline: {new Date(job.deadline).toLocaleDateString()}</span>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    View Details
                  </Button>
                  <Button variant="outline" size="sm">
                    View Applications
                  </Button>
                  <Button size="sm">Edit Job</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
