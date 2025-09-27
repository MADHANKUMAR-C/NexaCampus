"use client"

import React from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { FileManager } from "@/components/ui/file-manager"
import { useDataStore } from "@/lib/data-store"
import { useToast } from "@/hooks/use-toast"
import { FileText, Download, Upload, Search, Eye, Trash2 } from "lucide-react"

export default function MaterialsPage() {
  const { courses } = useDataStore()
  const { toast } = useToast()
  const [searchTerm, setSearchTerm] = React.useState("")
  const [selectedCourse, setSelectedCourse] = React.useState("all")

  const [materials, setMaterials] = React.useState([
    {
      id: "1",
      name: "Introduction to Programming.pdf",
      type: "application/pdf",
      size: 2621440, // 2.5 MB
      uploadedBy: "Dr. Smith",
      uploadedAt: new Date("2024-01-15"),
      category: "Documents",
      course: "Computer Science Fundamentals",
      courseCode: "CS101",
    },
    {
      id: "2",
      name: "Data Structures Lecture Notes.pdf",
      type: "application/pdf",
      size: 3355443, // 3.2 MB
      uploadedBy: "Dr. Johnson",
      uploadedAt: new Date("2024-01-20"),
      category: "Documents",
      course: "Data Structures",
      courseCode: "CS201",
    },
    {
      id: "3",
      name: "Algorithm Analysis Video.mp4",
      type: "video/mp4",
      size: 131072000, // 125 MB
      uploadedBy: "Dr. Brown",
      uploadedAt: new Date("2024-01-25"),
      category: "Videos",
      course: "Algorithms",
      courseCode: "CS301",
    },
    {
      id: "4",
      name: "Database Design Assignment.docx",
      type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      size: 1887437, // 1.8 MB
      uploadedBy: "Dr. Wilson",
      uploadedAt: new Date("2024-01-30"),
      category: "Documents",
      course: "Database Systems",
      courseCode: "CS202",
    },
  ])

  const filteredMaterials = materials.filter((material) => {
    const matchesSearch =
      material.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      material.courseCode.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCourse = selectedCourse === "all" || material.courseCode === selectedCourse
    return matchesSearch && matchesCourse
  })

  const handleUpload = (files: File[]) => {
    const newMaterials = files.map((file) => ({
      id: Date.now().toString() + Math.random().toString(),
      name: file.name,
      type: file.type,
      size: file.size,
      uploadedBy: "Current User", // This would come from auth context
      uploadedAt: new Date(),
      category: file.type.startsWith("image/") ? "Images" : file.type.startsWith("video/") ? "Videos" : "Documents",
      course: "General",
      courseCode: "GEN",
    }))

    setMaterials((prev) => [...prev, ...newMaterials])
    toast({
      title: "Files Uploaded",
      description: `${files.length} file(s) uploaded successfully.`,
    })
  }

  const handleDelete = (fileId: string) => {
    setMaterials((prev) => prev.filter((material) => material.id !== fileId))
  }

  const handleDownload = (file: any) => {
    toast({
      title: "Download Started",
      description: `Downloading ${file.name}...`,
    })
  }

  const handlePreview = (file: any) => {
    toast({
      title: "Preview",
      description: `Opening preview for ${file.name}`,
    })
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Course Materials</h1>
            <p className="text-muted-foreground">Manage and access course materials and resources</p>
          </div>
          <Button onClick={() => handleUpload([])} className="gap-2">
            <Upload className="h-4 w-4" />
            Upload Material
          </Button>
        </div>

        <Tabs defaultValue="manager" className="space-y-4">
          <TabsList>
            <TabsTrigger value="manager">File Manager</TabsTrigger>
            <TabsTrigger value="grid">Grid View</TabsTrigger>
            <TabsTrigger value="list">List View</TabsTrigger>
            <TabsTrigger value="recent">Recent Uploads</TabsTrigger>
          </TabsList>

          <TabsContent value="manager" className="space-y-4">
            <FileManager
              files={materials}
              onUpload={handleUpload}
              onDelete={handleDelete}
              onDownload={handleDownload}
              onPreview={handlePreview}
              categories={["Documents", "Images", "Videos", "Audio", "Others"]}
              maxFiles={20}
              maxSize={50}
              acceptedTypes={["application/pdf", "image/*", "video/*", ".docx", ".pptx", ".xlsx"]}
            />
          </TabsContent>

          <TabsContent value="grid" className="space-y-4">
            <div className="flex gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search materials..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <select
                value={selectedCourse}
                onChange={(e) => setSelectedCourse(e.target.value)}
                className="px-3 py-2 border rounded-md"
              >
                <option value="all">All Courses</option>
                {courses.map((course) => (
                  <option key={course.code} value={course.code}>
                    {course.code} - {course.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredMaterials.map((material) => (
                <Card key={material.id} className="hover:shadow-md transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="text-lg line-clamp-2">{material.name}</CardTitle>
                        <CardDescription>
                          {material.courseCode} - {material.course}
                        </CardDescription>
                      </div>
                      <Badge
                        variant={
                          material.type.includes("pdf")
                            ? "default"
                            : material.type.startsWith("video/")
                              ? "destructive"
                              : "secondary"
                        }
                      >
                        {material.type.split("/")[1]?.toUpperCase() || "FILE"}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="text-sm space-y-1">
                      <p>
                        <strong>Uploaded by:</strong> {material.uploadedBy}
                      </p>
                      <p>
                        <strong>Date:</strong> {material.uploadedAt.toLocaleDateString()}
                      </p>
                      <p>
                        <strong>Size:</strong> {(material.size / (1024 * 1024)).toFixed(2)} MB
                      </p>
                    </div>

                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1 gap-1 bg-transparent"
                        onClick={() => handleDownload(material)}
                      >
                        <Download className="h-3 w-3" />
                        Download
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="gap-1 bg-transparent"
                        onClick={() => handlePreview(material)}
                      >
                        <Eye className="h-3 w-3" />
                        Preview
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="list" className="space-y-4">
            <div className="space-y-2">
              {filteredMaterials.map((material) => (
                <Card key={material.id}>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="p-2 bg-muted rounded">
                          <FileText className="h-5 w-5" />
                        </div>
                        <div>
                          <h3 className="font-semibold">{material.name}</h3>
                          <p className="text-sm text-muted-foreground">
                            {material.courseCode} • {material.uploadedBy} • {material.uploadedAt.toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-sm text-muted-foreground">
                          <span>{(material.size / (1024 * 1024)).toFixed(2)} MB</span>
                          <span className="mx-2">•</span>
                          <span>{material.uploadedBy}</span>
                        </div>
                        <Badge
                          variant={
                            material.type.includes("pdf")
                              ? "default"
                              : material.type.startsWith("video/")
                                ? "destructive"
                                : "secondary"
                          }
                        >
                          {material.type.split("/")[1]?.toUpperCase() || "FILE"}
                        </Badge>
                        <div className="flex gap-1">
                          <Button variant="outline" size="sm" onClick={() => handleDownload(material)}>
                            <Download className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm" onClick={() => handlePreview(material)}>
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm" onClick={() => handleDelete(material.id)}>
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="recent" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Recent Uploads</CardTitle>
                <CardDescription>Materials uploaded in the last 30 days</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {materials.slice(0, 5).map((material) => (
                    <div key={material.id} className="flex items-center gap-4 p-3 border rounded-lg">
                      <div className="p-2 bg-muted rounded">
                        <FileText className="h-4 w-4" />
                      </div>
                      <div className="flex-1">
                        <div className="font-medium">{material.name}</div>
                        <div className="text-sm text-muted-foreground">
                          {material.courseCode} • {material.uploadedBy}
                        </div>
                      </div>
                      <div className="text-sm text-muted-foreground">{material.uploadedAt.toLocaleDateString()}</div>
                      <Button variant="outline" size="sm" onClick={() => handleDownload(material)}>
                        <Download className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}
