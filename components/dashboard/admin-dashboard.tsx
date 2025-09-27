"use client"

import { useState } from "react"
import { useAuth } from "@/components/auth/auth-provider"
import { useDataStore } from "@/lib/data-store"
import { LiveStatsCards } from "@/components/dashboard/live-stats-cards"
import { LiveRecentActivities } from "@/components/dashboard/live-recent-activities"
import { UpcomingEvents } from "@/components/dashboard/upcoming-events"
import { mockUpcomingEvents } from "@/lib/mock-data"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"
import { Plus, FileText, Users, Calendar, Settings, BarChart3, Download } from "lucide-react"
import type { User } from "@/lib/types"

export function AdminDashboard() {
  const { user } = useAuth()
  const { addUser, students, payments, users, libraryBooks } = useDataStore()
  const { toast } = useToast()
  const [isAddUserOpen, setIsAddUserOpen] = useState(false)
  const [isGeneratingReport, setIsGeneratingReport] = useState(false)
  const [newUser, setNewUser] = useState({
    firstName: "",
    lastName: "",
    email: "",
    role: "student" as const,
    department: "",
  })

  const getWelcomeMessage = () => {
    const hour = new Date().getHours()
    const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening"
    return `${greeting}, ${user?.firstName || "Admin"}!`
  }

  const handleAddUser = async () => {
    try {
      if (!newUser.firstName || !newUser.lastName || !newUser.email) {
        toast({
          title: "Validation Error",
          description: "Please fill in all required fields",
          variant: "destructive",
        })
        return
      }

      const userToAdd: User = {
        id: Date.now().toString(),
        firstName: newUser.firstName,
        lastName: newUser.lastName,
        name: `${newUser.firstName} ${newUser.lastName}`,
        email: newUser.email,
        role: newUser.role,
        department: newUser.department,
        isActive: true,
        createdAt: new Date(),
        lastLogin: new Date(),
      }

      await addUser(userToAdd)

      toast({
        title: "Success",
        description: "User added successfully",
      })

      setIsAddUserOpen(false)
      setNewUser({ firstName: "", lastName: "", email: "", role: "student", department: "" })
    } catch (error) {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to add user",
        variant: "destructive",
      })
    }
  }

  const handleGenerateReport = async () => {
    try {
      setIsGeneratingReport(true)

      // Simulate report generation
      await new Promise((resolve) => setTimeout(resolve, 2000))

      const reportData = {
        totalStudents: students.length,
        totalPayments: payments.reduce((sum, p) => sum + p.amount, 0),
        totalUsers: users.length,
        totalBooks: libraryBooks.length,
        generatedAt: new Date().toISOString(),
      }

      // Create and download report
      const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: "application/json" })
      const url = URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = `admin-report-${new Date().toISOString().split("T")[0]}.json`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)

      toast({
        title: "Success",
        description: "Report generated and downloaded successfully",
      })
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to generate report",
        variant: "destructive",
      })
    } finally {
      setIsGeneratingReport(false)
    }
  }

  const adminActions = [
    {
      label: "Add New User",
      icon: Plus,
      action: () => setIsAddUserOpen(true),
      description: "Create new user account",
    },
    {
      label: "Generate Report",
      icon: FileText,
      action: handleGenerateReport,
      description: "Download system report",
    },
    {
      label: "Manage Departments",
      icon: Users,
      action: () => (window.location.href = "/departments"),
      description: "Department management",
    },
    {
      label: "System Settings",
      icon: Settings,
      action: () => (window.location.href = "/settings"),
      description: "Configure system settings",
    },
    {
      label: "View Analytics",
      icon: BarChart3,
      action: () => (window.location.href = "/analytics"),
      description: "System analytics dashboard",
    },
    {
      label: "Schedule Event",
      icon: Calendar,
      action: () => (window.location.href = "/events/new"),
      description: "Create new event",
    },
  ]

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">{getWelcomeMessage()}</h1>
          <p className="text-muted-foreground mt-1">Manage your institution with comprehensive oversight.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2 bg-transparent" onClick={() => setIsAddUserOpen(true)}>
            <Plus className="h-4 w-4" />
            Add New User
          </Button>
          <Button
            variant="outline"
            className="gap-2 bg-transparent"
            onClick={handleGenerateReport}
            disabled={isGeneratingReport}
          >
            {isGeneratingReport ? <Download className="h-4 w-4 animate-spin" /> : <FileText className="h-4 w-4" />}
            {isGeneratingReport ? "Generating..." : "Generate Report"}
          </Button>
        </div>
      </div>

      {/* Live Stats Cards */}
      <LiveStatsCards role="admin" />

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <LiveRecentActivities />
        </div>
        <div className="lg:col-span-1">
          <UpcomingEvents events={mockUpcomingEvents} />
        </div>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Administrative Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {adminActions.map((action, index) => (
              <Button
                key={index}
                variant="outline"
                className="h-20 flex-col gap-2 bg-transparent hover:bg-muted/50"
                onClick={action.action}
                disabled={action.label === "Generate Report" && isGeneratingReport}
              >
                <action.icon className="h-6 w-6" />
                <span className="text-sm text-center">{action.label}</span>
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Add User Dialog */}
      <Dialog open={isAddUserOpen} onOpenChange={setIsAddUserOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Add New User</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="firstName">First Name *</Label>
                <Input
                  id="firstName"
                  value={newUser.firstName}
                  onChange={(e) => setNewUser((prev) => ({ ...prev, firstName: e.target.value }))}
                  placeholder="Enter first name"
                />
              </div>
              <div>
                <Label htmlFor="lastName">Last Name *</Label>
                <Input
                  id="lastName"
                  value={newUser.lastName}
                  onChange={(e) => setNewUser((prev) => ({ ...prev, lastName: e.target.value }))}
                  placeholder="Enter last name"
                />
              </div>
            </div>
            <div>
              <Label htmlFor="email">Email *</Label>
              <Input
                id="email"
                type="email"
                value={newUser.email}
                onChange={(e) => setNewUser((prev) => ({ ...prev, email: e.target.value }))}
                placeholder="Enter email address"
              />
            </div>
            <div>
              <Label htmlFor="role">Role *</Label>
              <Select
                value={newUser.role}
                onValueChange={(value: any) => setNewUser((prev) => ({ ...prev, role: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="student">Student</SelectItem>
                  <SelectItem value="faculty">Faculty</SelectItem>
                  <SelectItem value="staff">Staff</SelectItem>
                  <SelectItem value="hod">HOD</SelectItem>
                  <SelectItem value="admin">Admin</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="department">Department</Label>
              <Select
                value={newUser.department}
                onValueChange={(value) => setNewUser((prev) => ({ ...prev, department: value }))}
              >
                <SelectTrigger>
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
            </div>
            <div className="flex justify-end gap-2 pt-4">
              <Button variant="outline" onClick={() => setIsAddUserOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleAddUser}>Add User</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
