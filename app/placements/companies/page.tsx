"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Building2, Users, MapPin, Calendar, Plus, Star } from "lucide-react"

const companies = [
  {
    id: 1,
    name: "TechCorp Solutions",
    industry: "Technology",
    location: "Bangalore",
    size: "500-1000",
    rating: 4.5,
    activeJobs: 3,
    totalHires: 25,
    lastVisit: "2024-01-15",
    status: "Active",
    description: "Leading software development company specializing in enterprise solutions.",
  },
  {
    id: 2,
    name: "DataViz Inc",
    industry: "Analytics",
    location: "Mumbai",
    size: "100-500",
    rating: 4.2,
    activeJobs: 2,
    totalHires: 18,
    lastVisit: "2024-01-10",
    status: "Active",
    description: "Data analytics and visualization company serving Fortune 500 clients.",
  },
  {
    id: 3,
    name: "BrandMax Agency",
    industry: "Marketing",
    location: "Delhi",
    size: "50-100",
    rating: 4.0,
    activeJobs: 1,
    totalHires: 12,
    lastVisit: "2024-01-08",
    status: "Active",
    description: "Full-service digital marketing agency with global reach.",
  },
  {
    id: 4,
    name: "FinanceFlow Corp",
    industry: "Finance",
    location: "Mumbai",
    size: "1000+",
    rating: 4.7,
    activeJobs: 0,
    totalHires: 45,
    lastVisit: "2023-12-20",
    status: "Inactive",
    description: "Leading financial services company with nationwide presence.",
  },
]

export default function CompaniesPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterIndustry, setFilterIndustry] = useState("all")
  const [filterStatus, setFilterStatus] = useState("all")

  const filteredCompanies = companies.filter((company) => {
    const matchesSearch =
      company.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      company.industry.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesIndustry = filterIndustry === "all" || company.industry === filterIndustry
    const matchesStatus = filterStatus === "all" || company.status.toLowerCase() === filterStatus

    return matchesSearch && matchesIndustry && matchesStatus
  })

  const industries = [...new Set(companies.map((company) => company.industry))]

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Partner Companies</h1>
          <p className="text-muted-foreground">Manage recruitment partner companies and relationships</p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Add Company
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Companies</CardTitle>
            <Building2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{companies.length}</div>
            <p className="text-xs text-muted-foreground">+1 from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Partners</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{companies.filter((c) => c.status === "Active").length}</div>
            <p className="text-xs text-muted-foreground">Currently recruiting</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Hires</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{companies.reduce((sum, company) => sum + company.totalHires, 0)}</div>
            <p className="text-xs text-muted-foreground">Students placed this year</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Rating</CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4.4</div>
            <p className="text-xs text-muted-foreground">Company satisfaction rating</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search companies..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-8"
          />
        </div>
        <Select value={filterIndustry} onValueChange={setFilterIndustry}>
          <SelectTrigger className="w-[200px]">
            <SelectValue placeholder="Filter by industry" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Industries</SelectItem>
            {industries.map((industry) => (
              <SelectItem key={industry} value={industry}>
                {industry}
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
            <SelectItem value="inactive">Inactive</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Company Listings */}
      <div className="grid gap-4">
        {filteredCompanies.map((company) => (
          <Card key={company.id}>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-xl">{company.name}</CardTitle>
                  <CardDescription className="flex items-center gap-4 mt-2">
                    <span>{company.industry}</span>
                    <span className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      {company.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      {company.size} employees
                    </span>
                    <span className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      {company.rating}
                    </span>
                  </CardDescription>
                </div>
                <Badge variant={company.status === "Active" ? "default" : "secondary"}>{company.status}</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <p className="text-sm text-muted-foreground">{company.description}</p>
                <div className="flex justify-between items-center text-sm">
                  <span>
                    Active Jobs: <strong>{company.activeJobs}</strong>
                  </span>
                  <span>
                    Total Hires: <strong>{company.totalHires}</strong>
                  </span>
                  <span>
                    Last Visit: <strong>{new Date(company.lastVisit).toLocaleDateString()}</strong>
                  </span>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    View Profile
                  </Button>
                  <Button variant="outline" size="sm">
                    View Jobs
                  </Button>
                  <Button variant="outline" size="sm">
                    Contact
                  </Button>
                  <Button size="sm">Edit</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
