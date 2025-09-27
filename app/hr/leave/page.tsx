import { Suspense } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Search, Calendar, Clock, CheckCircle, XCircle, AlertCircle } from "lucide-react"

// Mock data for leave applications
const leaveApplications = [
  {
    id: "LA001",
    employeeId: "EMP001",
    employeeName: "Dr. John Smith",
    department: "Computer Science",
    leaveType: "Annual Leave",
    startDate: "2024-02-15",
    endDate: "2024-02-20",
    days: 6,
    reason: "Family vacation",
    status: "approved",
    appliedDate: "2024-01-15",
    approvedBy: "Dr. Jane Wilson",
  },
  {
    id: "LA002",
    employeeId: "EMP002",
    employeeName: "Prof. Sarah Johnson",
    department: "Mathematics",
    leaveType: "Sick Leave",
    startDate: "2024-02-10",
    endDate: "2024-02-12",
    days: 3,
    reason: "Medical treatment",
    status: "pending",
    appliedDate: "2024-02-08",
    approvedBy: null,
  },
  {
    id: "LA003",
    employeeId: "EMP003",
    employeeName: "Dr. Mike Brown",
    department: "Physics",
    leaveType: "Casual Leave",
    startDate: "2024-02-05",
    endDate: "2024-02-05",\
    days: 1,```tsx file="app/hr/leave/page.tsx"\
import { Suspense } from "react"\
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"\
import { Button } from "@/components/ui/button"\
import { Input } from "@/components/ui/input"\
import { Badge } from "@/components/ui/badge"\
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"\
import { Search, Calendar, Clock, CheckCircle, XCircle, AlertCircle } from 'lucide-react'

// Mock data for leave applications\
const leaveApplications = [
  {
    id: "LA001",
    employeeId: "EMP001",
    employeeName: "Dr. John Smith",
    department: "Computer Science",
    leaveType: "Annual Leave",
    startDate: "2024-02-15",
    endDate: "2024-02-20",
    days: 6,
    reason: "Family vacation",
    status: "approved",
    appliedDate: "2024-01-15",
    approvedBy: "Dr. Jane Wilson",
  },
  {
    id: "LA002",
    employeeId: "EMP002",
    employeeName: "Prof. Sarah Johnson",
    department: "Mathematics",
    leaveType: "Sick Leave",
    startDate: "2024-02-10",
    endDate: "2024-02-12",
    days: 3,
    reason: "Medical treatment",
    status: "pending",
    appliedDate: "2024-02-08",
    approvedBy: null,
  },
  {
    id: "LA003",
    employeeId: "EMP003",
    employeeName: "Dr. Mike Brown",
    department: "Physics",
    leaveType: "Casual Leave",
    startDate: "2024-02-05",
    endDate: "2024-02-05",
    days: 1,
    reason: "Personal work",
    status: "rejected",
    appliedDate: "2024-02-04",
    approvedBy: "Dr. Jane Wilson",
  },
  {
    id: "LA004",
    employeeId: "EMP004",
    employeeName: "Prof. Lisa Davis",
    department: "Chemistry",
    leaveType: "Maternity Leave",
    startDate: "2024-03-01",
    endDate: "2024-05-30",
    days: 90,
    reason: "Maternity leave",
    status: "approved",
    appliedDate: "2024-01-20",
    approvedBy: "Dr. Jane Wilson",
  },
  {
    id: "LA005",
    employeeId: "EMP005",
    employeeName: "Dr. Robert Wilson",
    department: "Engineering",
    leaveType: "Conference Leave",
    startDate: "2024-02-25",
    endDate: "2024-02-28",
    days: 4,
    reason: "International conference attendance",
    status: "pending",
    appliedDate: "2024-02-01",
    approvedBy: null,
  },
]
\
const stats = [
  { title: "Total Applications", value: "156", icon: Calendar },
  { title: "Pending Approval", value: "23", icon: Clock },
  { title: "Approved", value: "98", icon: CheckCircle },
  { title: "Rejected", value: "35", icon: XCircle },
]
\
function LeaveManagementContent() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Leave Management</h1>
          <p className="text-muted-foreground">Manage employee leave applications and approvals</p>
        </div>
        <div className="flex gap-2">
          <Button>Apply Leave</Button>
          <Button variant="outline">Leave Policies</Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Leave Applications */}
      <Card>
        <CardHeader>
          <CardTitle>Leave Applications</CardTitle>
          <CardDescription>View and manage all leave applications</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-2 mb-4">
            <div className="relative flex-1">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search by employee name, department, or leave type..." className="pl-8" />
            </div>
            <Button variant="outline">Filter by Status</Button>
            <Button variant="outline">Filter by Department</Button>
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Application ID</TableHead>
                <TableHead>Employee</TableHead>
                <TableHead>Leave Type</TableHead>
                <TableHead>Duration</TableHead>
                <TableHead>Days</TableHead>
                <TableHead>Reason</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Applied Date</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {leaveApplications.map((application) => (
                <TableRow key={application.id}>
                  <TableCell className="font-medium">{application.id}</TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium">{application.employeeName}</div>
                      <div className="text-sm text-muted-foreground">{application.department}</div>
                    </div>
                  </TableCell>
                  <TableCell>{application.leaveType}</TableCell>
                  <TableCell>
                    <div className="text-sm">
                      <div>{application.startDate}</div>
                      <div className="text-muted-foreground">to {application.endDate}</div>
                    </div>
                  </TableCell>
                  <TableCell>{application.days}</TableCell>
                  <TableCell className="max-w-xs truncate">{application.reason}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        application.status === "approved"
                          ? "default"
                          : application.status === "rejected"
                          ? "destructive"
                          : "secondary"
                      }
                    >
                      {application.status === "approved" && <CheckCircle className="h-3 w-3 mr-1" />}
                      {application.status === "rejected" && <XCircle className="h-3 w-3 mr-1" />}
                      {application.status === "pending" && <AlertCircle className="h-3 w-3 mr-1" />}
                      {application.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{application.appliedDate}</TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      {application.status === "pending" ? (
                        <>
                          <Button size="sm" variant="outline">
                            Approve
                          </Button>
                          <Button size="sm" variant="outline">
                            Reject
                          </Button>
                        </>
                      ) : (
                        <Button size="sm" variant="ghost">
                          View
                        </Button>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
\
export default function LeaveManagementPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <LeaveManagementContent />
    </Suspense>
  )
}\
