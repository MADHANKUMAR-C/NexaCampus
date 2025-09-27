"use client"
import { useAuth } from "@/components/auth/auth-provider"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Briefcase, Building, Users, TrendingUp, Calendar, FileText } from "lucide-react"

export function PlacementOfficerDashboard() {
  const { user } = useAuth()

  const getWelcomeMessage = () => {
    const hour = new Date().getHours()
    const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening"
    return `${greeting}, ${user?.name}!`
  }

  const placementStats = [
    { title: "Active Jobs", value: "25", icon: Briefcase, color: "text-blue-600" },
    { title: "Partner Companies", value: "45", icon: Building, color: "text-green-600" },
    { title: "Applications", value: "180", icon: Users, color: "text-purple-600" },
    { title: "Placement Rate", value: "88%", icon: TrendingUp, color: "text-orange-600" },
  ]

  const recentJobs = [
    { company: "TechCorp", position: "Software Engineer", applications: 25, status: "active", posted: "2 days ago" },
    { company: "DataSys", position: "Data Analyst", applications: 18, status: "active", posted: "1 day ago" },
    { company: "WebFlow", position: "Frontend Developer", applications: 32, status: "closed", posted: "1 week ago" },
  ]

  const upcomingDrives = [
    { company: "Microsoft", date: "Feb 25, 2024", positions: 5, registered: 45 },
    { company: "Google", date: "Mar 2, 2024", positions: 3, registered: 38 },
    { company: "Amazon", date: "Mar 8, 2024", positions: 8, registered: 52 },
  ]

  const quickActions = [
    {
      label: "Post New Job",
      icon: Briefcase,
      href: "/placements/jobs/new",
      color: "bg-blue-50 hover:bg-blue-100 text-blue-700",
    },
    {
      label: "Manage Companies",
      icon: Building,
      href: "/placements/companies",
      color: "bg-green-50 hover:bg-green-100 text-green-700",
    },
    {
      label: "Schedule Drive",
      icon: Calendar,
      href: "/placements/drives",
      color: "bg-purple-50 hover:bg-purple-100 text-purple-700",
    },
    {
      label: "Placement Report",
      icon: FileText,
      href: "/placements/reports",
      color: "bg-orange-50 hover:bg-orange-100 text-orange-700",
    },
  ]

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">{getWelcomeMessage()}</h1>
          <p className="text-muted-foreground mt-1">Manage student placements and company partnerships.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2 bg-transparent">
            <Briefcase className="h-4 w-4" />
            Post New Job
          </Button>
          <Button variant="outline" className="gap-2 bg-transparent">
            <Calendar className="h-4 w-4" />
            Schedule Drive
          </Button>
        </div>
      </div>

      {/* Placement Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {placementStats.map((stat, index) => (
          <Card key={index}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                  <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
                </div>
                <stat.icon className={`h-8 w-8 ${stat.color}`} />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Job Postings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Briefcase className="h-5 w-5" />
              Recent Job Postings
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentJobs.map((job, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <div>
                    <p className="font-medium">
                      {job.company} - {job.position}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {job.applications} applications • {job.posted}
                    </p>
                  </div>
                  <Badge variant={job.status === "active" ? "default" : "secondary"}>{job.status}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Drives */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Upcoming Drives
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingDrives.map((drive, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <div>
                    <p className="font-medium">{drive.company}</p>
                    <p className="text-sm text-muted-foreground">
                      {drive.date} • {drive.positions} positions
                    </p>
                  </div>
                  <Badge variant="outline">{drive.registered} registered</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Placement Management</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {quickActions.map((action, index) => (
              <Button key={index} variant="outline" className={`h-20 flex-col gap-2 ${action.color}`}>
                <action.icon className="h-6 w-6" />
                <span className="text-sm">{action.label}</span>
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
