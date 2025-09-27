"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { FileUpload } from "@/components/ui/file-upload"
import { ConfirmationDialog } from "@/components/ui/confirmation-dialog"
import { useToast } from "@/hooks/use-toast"
import {
  Search,
  Download,
  Eye,
  Trash2,
  Upload,
  File,
  ImageIcon,
  FileText,
  Video,
  Music,
  Archive,
  Grid3X3,
  List,
  SortAsc,
  SortDesc,
} from "lucide-react"

interface FileItem {
  id: string
  name: string
  type: string
  size: number
  uploadedBy: string
  uploadedAt: Date
  category: string
  url?: string
  thumbnail?: string
}

interface FileManagerProps {
  files: FileItem[]
  onUpload: (files: File[]) => void
  onDelete: (fileId: string) => void
  onDownload: (file: FileItem) => void
  onPreview: (file: FileItem) => void
  categories?: string[]
  allowUpload?: boolean
  maxFiles?: number
  maxSize?: number
  acceptedTypes?: string[]
}

export function FileManager({
  files,
  onUpload,
  onDelete,
  onDownload,
  onPreview,
  categories = ["Documents", "Images", "Videos", "Audio", "Others"],
  allowUpload = true,
  maxFiles = 10,
  maxSize = 10,
  acceptedTypes = ["*"],
}: FileManagerProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [sortBy, setSortBy] = useState<"name" | "date" | "size">("date")
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc")
  const [isUploadDialogOpen, setIsUploadDialogOpen] = useState(false)
  const [deletingFile, setDeletingFile] = useState<FileItem | null>(null)

  const { toast } = useToast()

  const filteredAndSortedFiles = files
    .filter((file) => {
      const matchesSearch = file.name.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesCategory = selectedCategory === "all" || file.category === selectedCategory
      return matchesSearch && matchesCategory
    })
    .sort((a, b) => {
      let comparison = 0
      switch (sortBy) {
        case "name":
          comparison = a.name.localeCompare(b.name)
          break
        case "date":
          comparison = a.uploadedAt.getTime() - b.uploadedAt.getTime()
          break
        case "size":
          comparison = a.size - b.size
          break
      }
      return sortOrder === "asc" ? comparison : -comparison
    })

  const getFileIcon = (type: string) => {
    if (type.startsWith("image/")) return <ImageIcon className="h-5 w-5" />
    if (type.startsWith("video/")) return <Video className="h-5 w-5" />
    if (type.startsWith("audio/")) return <Music className="h-5 w-5" />
    if (type.includes("pdf") || type.includes("document")) return <FileText className="h-5 w-5" />
    if (type.includes("zip") || type.includes("rar")) return <Archive className="h-5 w-5" />
    return <File className="h-5 w-5" />
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes"
    const k = 1024
    const sizes = ["Bytes", "KB", "MB", "GB"]
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Number.parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
  }

  const getFileTypeColor = (type: string) => {
    if (type.startsWith("image/")) return "bg-blue-100 text-blue-800"
    if (type.startsWith("video/")) return "bg-purple-100 text-purple-800"
    if (type.startsWith("audio/")) return "bg-green-100 text-green-800"
    if (type.includes("pdf")) return "bg-red-100 text-red-800"
    if (type.includes("document")) return "bg-orange-100 text-orange-800"
    return "bg-gray-100 text-gray-800"
  }

  const handleUpload = (uploadedFiles: File[]) => {
    onUpload(uploadedFiles)
    setIsUploadDialogOpen(false)
    toast({
      title: "Files Uploaded",
      description: `${uploadedFiles.length} file(s) uploaded successfully.`,
    })
  }

  const handleDelete = (file: FileItem) => {
    setDeletingFile(file)
  }

  const confirmDelete = () => {
    if (deletingFile) {
      onDelete(deletingFile.id)
      toast({
        title: "File Deleted",
        description: `${deletingFile.name} has been deleted.`,
      })
      setDeletingFile(null)
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">File Manager</h2>
          <p className="text-muted-foreground">Manage and organize your files</p>
        </div>
        {allowUpload && (
          <Dialog open={isUploadDialogOpen} onOpenChange={setIsUploadDialogOpen}>
            <DialogTrigger asChild>
              <Button className="gap-2">
                <Upload className="h-4 w-4" />
                Upload Files
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Upload Files</DialogTitle>
              </DialogHeader>
              <FileUpload
                onFilesSelected={handleUpload}
                maxFiles={maxFiles}
                maxSize={maxSize}
                acceptedTypes={acceptedTypes}
              />
            </DialogContent>
          </Dialog>
        )}
      </div>

      {/* Filters and Controls */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search files..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={sortBy} onValueChange={(value: "name" | "date" | "size") => setSortBy(value)}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="name">Name</SelectItem>
                <SelectItem value="date">Date</SelectItem>
                <SelectItem value="size">Size</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" size="icon" onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")}>
              {sortOrder === "asc" ? <SortAsc className="h-4 w-4" /> : <SortDesc className="h-4 w-4" />}
            </Button>
            <div className="flex gap-1">
              <Button
                variant={viewMode === "grid" ? "default" : "outline"}
                size="icon"
                onClick={() => setViewMode("grid")}
              >
                <Grid3X3 className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === "list" ? "default" : "outline"}
                size="icon"
                onClick={() => setViewMode("list")}
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Files Display */}
      {filteredAndSortedFiles.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <File className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-lg font-medium">No files found</p>
            <p className="text-muted-foreground">
              {searchTerm || selectedCategory !== "all"
                ? "Try adjusting your filters"
                : "Upload some files to get started"}
            </p>
          </CardContent>
        </Card>
      ) : viewMode === "grid" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredAndSortedFiles.map((file) => (
            <Card key={file.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    {getFileIcon(file.type)}
                    <Badge variant="secondary" className={getFileTypeColor(file.type)}>
                      {file.type.split("/")[1]?.toUpperCase() || "FILE"}
                    </Badge>
                  </div>
                </div>
                <div className="space-y-2">
                  <h4 className="font-medium text-sm line-clamp-2" title={file.name}>
                    {file.name}
                  </h4>
                  <div className="text-xs text-muted-foreground space-y-1">
                    <p>Size: {formatFileSize(file.size)}</p>
                    <p>By: {file.uploadedBy}</p>
                    <p>Date: {file.uploadedAt.toLocaleDateString()}</p>
                  </div>
                  <div className="flex gap-1 pt-2">
                    <Button variant="outline" size="sm" onClick={() => onPreview(file)}>
                      <Eye className="h-3 w-3" />
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => onDownload(file)}>
                      <Download className="h-3 w-3" />
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => handleDelete(file)}>
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="p-0">
            <div className="divide-y">
              {filteredAndSortedFiles.map((file) => (
                <div key={file.id} className="flex items-center justify-between p-4 hover:bg-muted/50">
                  <div className="flex items-center gap-4 flex-1 min-w-0">
                    {getFileIcon(file.type)}
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium truncate">{file.name}</h4>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span>{formatFileSize(file.size)}</span>
                        <span>{file.uploadedBy}</span>
                        <span>{file.uploadedAt.toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary" className={getFileTypeColor(file.type)}>
                      {file.type.split("/")[1]?.toUpperCase() || "FILE"}
                    </Badge>
                    <Button variant="outline" size="sm" onClick={() => onPreview(file)}>
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => onDownload(file)}>
                      <Download className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => handleDelete(file)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Delete Confirmation Dialog */}
      <ConfirmationDialog
        open={!!deletingFile}
        onOpenChange={() => setDeletingFile(null)}
        title="Delete File"
        description={`Are you sure you want to delete "${deletingFile?.name}"? This action cannot be undone.`}
        confirmText="Delete"
        onConfirm={confirmDelete}
        variant="destructive"
      />
    </div>
  )
}
