import { Suspense } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Search, Download, Eye, FileText, Video, Headphones, ImageIcon } from "lucide-react"

// Mock data for digital resources
const digitalResources = [
  {
    id: "DR001",
    title: "Advanced Computer Science Lectures",
    type: "video",
    category: "Computer Science",
    format: "MP4",
    size: "2.5 GB",
    uploadDate: "2024-01-15",
    downloads: 234,
    views: 1250,
    description: "Complete lecture series on advanced computer science topics",
  },
  {
    id: "DR002",
    title: "Mathematics Reference Manual",
    type: "document",
    category: "Mathematics",
    format: "PDF",
    size: "45 MB",
    uploadDate: "2024-01-10",
    downloads: 567,
    views: 890,
    description: "Comprehensive mathematics reference for engineering students",
  },
  {
    id: "DR003",
    title: "Physics Lab Audio Guide",
    type: "audio",
    category: "Physics",
    format: "MP3",
    size: "120 MB",
    uploadDate: "2024-01-20",
    downloads: 123,
    views: 456,
    description: "Audio instructions for physics laboratory experiments",
  },
  {
    id: "DR004",
    title: "Engineering Diagrams Collection",
    type: "image",
    category: "Engineering",
    format: "PNG/JPG",
    size: "890 MB",
    uploadDate: "2024-01-12",
    downloads: 345,
    views: 678,
    description: "Collection of engineering diagrams and schematics",
  },
  {
    id: "DR005",
    title: "Chemistry Research Papers",
    type: "document",
    category: "Chemistry",
    format: "PDF",
    size: "156 MB",
    uploadDate: "2024-01-08",
    downloads: 789,
    views: 1123,
    description: "Latest research papers in chemistry and related fields",
  },
]

const stats = [
  { title: "Total Resources", value: "2,456", icon: FileText },
  { title: "Total Downloads", value: "12,345", icon: Download },
  { title: "Total Views", value: "45,678", icon: Eye },
  { title: "Storage Used", value: "1.2 TB", icon: FileText },
]

function getResourceIcon(type: string) {
  switch (type) {
    case "video":
      return Video
    case "audio":
      return Headphones
    case "image":
      return ImageIcon
    default:
      return FileText
  }
}

function DigitalResourcesContent() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Digital Resources</h1>
          <p className="text-muted-foreground">Access digital books, videos, and learning materials</p>
        </div>
        <div className="flex gap-2">
          <Button>Upload Resource</Button>
          <Button variant="outline">Manage Categories</Button>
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

      {/* Search and Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Digital Library</CardTitle>
          <CardDescription>Browse and access digital learning resources</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-2 mb-4">
            <div className="relative flex-1">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search resources by title, category, or type..." className="pl-8" />
            </div>
            <Button variant="outline">Filter by Type</Button>
            <Button variant="outline">Filter by Category</Button>
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Resource</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Format</TableHead>
                <TableHead>Size</TableHead>
                <TableHead>Upload Date</TableHead>
                <TableHead>Downloads</TableHead>
                <TableHead>Views</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {digitalResources.map((resource) => {
                const ResourceIcon = getResourceIcon(resource.type)
                return (
                  <TableRow key={resource.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <ResourceIcon className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <div className="font-medium">{resource.title}</div>
                          <div className="text-sm text-muted-foreground">{resource.description}</div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="capitalize">
                        {resource.type}
                      </Badge>
                    </TableCell>
                    <TableCell>{resource.category}</TableCell>
                    <TableCell>{resource.format}</TableCell>
                    <TableCell>{resource.size}</TableCell>
                    <TableCell>{resource.uploadDate}</TableCell>
                    <TableCell>{resource.downloads}</TableCell>
                    <TableCell>{resource.views}</TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">
                          <Eye className="h-3 w-3 mr-1" />
                          View
                        </Button>
                        <Button size="sm" variant="outline">
                          <Download className="h-3 w-3 mr-1" />
                          Download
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
  )
}

export default function DigitalResourcesPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <DigitalResourcesContent />
    </Suspense>
  )
}
