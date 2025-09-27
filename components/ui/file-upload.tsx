"use client"

import type React from "react"

import { useState, useCallback, useRef } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/utils"
import { Upload, X, File, ImageIcon, FileText, Video, Music, Archive, AlertCircle, Check } from "lucide-react"

interface FileUploadProps {
  onFilesSelected: (files: File[]) => void
  maxFiles?: number
  maxSize?: number // in MB
  acceptedTypes?: string[]
  className?: string
  disabled?: boolean
}

interface UploadedFile {
  file: File
  id: string
  progress: number
  status: "uploading" | "success" | "error"
  error?: string
}

export function FileUpload({
  onFilesSelected,
  maxFiles = 10,
  maxSize = 10,
  acceptedTypes = ["*"],
  className,
  disabled = false,
}: FileUploadProps) {
  const [isDragOver, setIsDragOver] = useState(false)
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([])
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleDragOver = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      if (!disabled) {
        setIsDragOver(true)
      }
    },
    [disabled],
  )

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
  }, [])

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      setIsDragOver(false)

      if (disabled) return

      const files = Array.from(e.dataTransfer.files)
      handleFiles(files)
    },
    [disabled],
  )

  const validateFile = (file: File): string | null => {
    // Check file size
    if (file.size > maxSize * 1024 * 1024) {
      return `File size exceeds ${maxSize}MB limit`
    }

    // Check file type
    if (acceptedTypes.length > 0 && !acceptedTypes.includes("*")) {
      const fileExtension = file.name.split(".").pop()?.toLowerCase()
      const mimeType = file.type.toLowerCase()

      const isAccepted = acceptedTypes.some((type) => {
        if (type.startsWith(".")) {
          return fileExtension === type.slice(1)
        }
        if (type.includes("/")) {
          return mimeType === type || mimeType.startsWith(type.replace("*", ""))
        }
        return false
      })

      if (!isAccepted) {
        return `File type not supported. Accepted types: ${acceptedTypes.join(", ")}`
      }
    }

    return null
  }

  const handleFiles = (files: File[]) => {
    if (uploadedFiles.length + files.length > maxFiles) {
      alert(`Maximum ${maxFiles} files allowed`)
      return
    }

    const validFiles: File[] = []
    const newUploadedFiles: UploadedFile[] = []

    files.forEach((file) => {
      const error = validateFile(file)
      const fileId = `${Date.now()}-${Math.random()}`

      if (error) {
        newUploadedFiles.push({
          file,
          id: fileId,
          progress: 0,
          status: "error",
          error,
        })
      } else {
        validFiles.push(file)
        newUploadedFiles.push({
          file,
          id: fileId,
          progress: 0,
          status: "uploading",
        })
      }
    })

    setUploadedFiles((prev) => [...prev, ...newUploadedFiles])

    // Simulate upload progress for valid files
    validFiles.forEach((file, index) => {
      const fileId = newUploadedFiles.find((f) => f.file === file && !f.error)?.id
      if (fileId) {
        simulateUpload(fileId)
      }
    })

    if (validFiles.length > 0) {
      onFilesSelected(validFiles)
    }
  }

  const simulateUpload = (fileId: string) => {
    let progress = 0
    const interval = setInterval(() => {
      progress += Math.random() * 30
      if (progress >= 100) {
        progress = 100
        clearInterval(interval)
        setUploadedFiles((prev) =>
          prev.map((file) => (file.id === fileId ? { ...file, progress: 100, status: "success" } : file)),
        )
      } else {
        setUploadedFiles((prev) => prev.map((file) => (file.id === fileId ? { ...file, progress } : file)))
      }
    }, 200)
  }

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    handleFiles(files)
  }

  const removeFile = (fileId: string) => {
    setUploadedFiles((prev) => prev.filter((file) => file.id !== fileId))
  }

  const getFileIcon = (file: File) => {
    const type = file.type.toLowerCase()
    if (type.startsWith("image/")) return <ImageIcon className="h-4 w-4" />
    if (type.startsWith("video/")) return <Video className="h-4 w-4" />
    if (type.startsWith("audio/")) return <Music className="h-4 w-4" />
    if (type.includes("pdf") || type.includes("document")) return <FileText className="h-4 w-4" />
    if (type.includes("zip") || type.includes("rar")) return <Archive className="h-4 w-4" />
    return <File className="h-4 w-4" />
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes"
    const k = 1024
    const sizes = ["Bytes", "KB", "MB", "GB"]
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Number.parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
  }

  return (
    <div className={cn("space-y-4", className)}>
      {/* Drop Zone */}
      <Card
        className={cn(
          "border-2 border-dashed transition-colors cursor-pointer",
          isDragOver ? "border-primary bg-primary/5" : "border-muted-foreground/25",
          disabled && "opacity-50 cursor-not-allowed",
        )}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => !disabled && fileInputRef.current?.click()}
      >
        <CardContent className="flex flex-col items-center justify-center py-8 text-center">
          <Upload className={cn("h-10 w-10 mb-4", isDragOver ? "text-primary" : "text-muted-foreground")} />
          <div className="space-y-2">
            <p className="text-lg font-medium">
              {isDragOver ? "Drop files here" : "Drag & drop files here, or click to select"}
            </p>
            <p className="text-sm text-muted-foreground">
              Maximum {maxFiles} files, up to {maxSize}MB each
            </p>
            {acceptedTypes.length > 0 && !acceptedTypes.includes("*") && (
              <p className="text-xs text-muted-foreground">Accepted: {acceptedTypes.join(", ")}</p>
            )}
          </div>
          <Button variant="outline" className="mt-4 bg-transparent" disabled={disabled}>
            Select Files
          </Button>
        </CardContent>
      </Card>

      {/* Hidden File Input */}
      <input
        ref={fileInputRef}
        type="file"
        multiple
        className="hidden"
        onChange={handleFileInputChange}
        accept={acceptedTypes.includes("*") ? undefined : acceptedTypes.join(",")}
        disabled={disabled}
      />

      {/* Uploaded Files List */}
      {uploadedFiles.length > 0 && (
        <div className="space-y-2">
          <h4 className="text-sm font-medium">Uploaded Files ({uploadedFiles.length})</h4>
          <div className="space-y-2">
            {uploadedFiles.map((uploadedFile) => (
              <Card key={uploadedFile.id} className="p-3">
                <div className="flex items-center gap-3">
                  <div className="flex-shrink-0">{getFileIcon(uploadedFile.file)}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <p className="text-sm font-medium truncate">{uploadedFile.file.name}</p>
                      <div className="flex items-center gap-2">
                        {uploadedFile.status === "success" && <Check className="h-4 w-4 text-green-600" />}
                        {uploadedFile.status === "error" && <AlertCircle className="h-4 w-4 text-red-600" />}
                        <Button variant="ghost" size="sm" onClick={() => removeFile(uploadedFile.id)}>
                          <X className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <span>{formatFileSize(uploadedFile.file.size)}</span>
                      <Badge
                        variant={
                          uploadedFile.status === "success"
                            ? "default"
                            : uploadedFile.status === "error"
                              ? "destructive"
                              : "secondary"
                        }
                        className="text-xs"
                      >
                        {uploadedFile.status}
                      </Badge>
                    </div>
                    {uploadedFile.status === "uploading" && (
                      <Progress value={uploadedFile.progress} className="mt-2 h-1" />
                    )}
                    {uploadedFile.error && <p className="text-xs text-red-600 mt-1">{uploadedFile.error}</p>}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
