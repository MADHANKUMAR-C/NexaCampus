import { Suspense } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Search, MessageSquare, Calendar, Eye, Edit, Trash2, Plus } from "lucide-react"

// Mock data for announcements
const announcements = [
  {
    id: "A001",
    title: "Annual Sports Day 2024",
    content:
      "Annual sports day will be conducted on March 15th, 2024. All students are encouraged to participate in various sporting events.",
    category: "events",
    priority: "high",
    publishDate: "2024-02-15",
    expiryDate: "2024-03-15",
    status: "active",
    views: 1250,
    createdBy: "Sports Committee",
    lastModified: "2024-02-15",
  },
  {
    id: "A002",
    title: "Guest Lecture Series",
    content:
      "Industry experts will conduct guest lectures on emerging technologies next week. Attendance is mandatory for final year students.",
    category: "academic",
    priority: "medium",
    publishDate: "2024-02-14",
    expiryDate: "2024-02-28",
    status: "active",
    views: 890,
    createdBy: "Academic Office",
    lastModified: "2024-02-14",
  },
  {
    id: "A003",
    title: "Library Renovation Notice",
    content:
      "The main library will be under renovation from March 1st to March 31st. Alternative study spaces will be available.",
    category: "infrastructure",
    priority: "medium",
    publishDate: "2024-02-13",
    expiryDate: "2024-03-31",
    status: "active",
    views: 567,
    createdBy: "Library",
    lastModified: "2024-02-13",
  },
  {
    id: "A004",
    title: "Scholarship Applications Open",
    content:
      "Applications for merit-based scholarships are now open. Eligible students can apply through the student portal.",
    category: "finance",
    priority: "high",
    publishDate: "2024-02-12",
    expiryDate: "2024-03-12",
    status: "active",
    views: 1456,
    createdBy: "Finance Office",
    lastModified: "2024-02-12",
  },
  {
    id: "A005",
    title: "Placement Drive Schedule",
    content:
      "Campus placement drives for final year students will begin from March 20th. Companies include TCS, Infosys, and Wipro.",
    category: "placements",
    priority: "high",
    publishDate: "2024-02-10",
    expiryDate: "2024-04-30",
    status: "active",
    views: 2100,
    createdBy: "Placement Cell",
    lastModified: "2024-02-11",
  },
]

const stats = [
  { title: "Total Announcements", value: "45", icon: MessageSquare },
  { title: "Active", value: "23", icon: Eye },
  { title: "Total Views", value: "12,345", icon: Eye },
  { title: "This Month", value: "8", icon: Calendar },
]

function AnnouncementsContent() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Announcements</h1>
          <p className="text-muted-foreground">Create and manage public announcements</p>
        </div>
        <div className="flex gap-2">
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Create Announcement
          </Button>
          <Button variant="outline">Templates</Button>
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

      {/* Announcements Management */}
      <Card>
        <CardHeader>
          <CardTitle>All Announcements</CardTitle>
          <CardDescription>Manage public announcements and notices</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-2 mb-4">
            <div className="relative flex-1">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search announcements by title, category, or content..." className="pl-8" />
            </div>
            <Button variant="outline">Filter by Category</Button>
            <Button variant="outline">Filter by Status</Button>
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Announcement</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead>Publish Date</TableHead>
                <TableHead>Expiry Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Views</TableHead>
                <TableHead>Created By</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {announcements.map((announcement) => (
                <TableRow key={announcement.id}>
                  <TableCell>
                    <div className="max-w-xs">
                      <div className="font-medium">{announcement.title}</div>
                      <div className="text-sm text-muted-foreground truncate">{announcement.content}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="capitalize">
                      {announcement.category}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        announcement.priority === "high"
                          ? "destructive"
                          : announcement.priority === "medium"
                            ? "default"
                            : "secondary"
                      }
                    >
                      {announcement.priority}
                    </Badge>
                  </TableCell>
                  <TableCell>{announcement.publishDate}</TableCell>
                  <TableCell>{announcement.expiryDate}</TableCell>
                  <TableCell>
                    <Badge variant={announcement.status === "active" ? "default" : "secondary"}>
                      {announcement.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{announcement.views}</TableCell>
                  <TableCell>{announcement.createdBy}</TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">
                        <Eye className="h-3 w-3 mr-1" />
                        View
                      </Button>
                      <Button size="sm" variant="outline">
                        <Edit className="h-3 w-3 mr-1" />
                        Edit
                      </Button>
                      <Button size="sm" variant="outline">
                        <Trash2 className="h-3 w-3 mr-1" />
                        Delete
                      </Button>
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

export default function AnnouncementsPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <AnnouncementsContent />
    </Suspense>
  )
}
