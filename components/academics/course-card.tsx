"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import type { CourseDetail } from "@/lib/types"
import { Users, Award, BookOpen, Clock } from "lucide-react"

interface CourseCardProps {
  course: CourseDetail
}

export function CourseCard({ course }: CourseCardProps) {
  const enrollmentPercentage = Math.round((course.enrolledStudents / course.maxCapacity) * 100)

  const getDepartmentColor = (dept: string) => {
    const colors: Record<string, string> = {
      CSE: "bg-blue-100 text-blue-800",
      ECE: "bg-green-100 text-green-800",
      MECH: "bg-orange-100 text-orange-800",
      CIVIL: "bg-purple-100 text-purple-800",
      EEE: "bg-yellow-100 text-yellow-800",
    }
    return colors[dept] || "bg-gray-100 text-gray-800"
  }

  const getTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      theory: "bg-blue-100 text-blue-800",
      practical: "bg-green-100 text-green-800",
      project: "bg-purple-100 text-purple-800",
    }
    return colors[type] || "bg-gray-100 text-gray-800"
  }

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-lg leading-tight">{course.name}</CardTitle>
            <p className="text-sm text-muted-foreground font-mono mt-1">{course.code}</p>
          </div>
          <div className="flex flex-col gap-1 ml-3">
            <Badge variant="secondary" className={getDepartmentColor(course.department)}>
              {course.department}
            </Badge>
            <Badge variant="outline" className={getTypeColor(course.type)}>
              {course.type}
            </Badge>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Course Stats */}
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="flex items-center gap-2">
            <Award className="h-4 w-4 text-muted-foreground" />
            <span>{course.credits} Credits</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-muted-foreground" />
            <span>Sem {course.semester}</span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-muted-foreground" />
            <span>
              {course.enrolledStudents}/{course.maxCapacity}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-muted-foreground" />
            <span>{course.materials.length} Materials</span>
          </div>
        </div>

        {/* Enrollment Progress */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Enrollment</span>
            <span className="font-medium">{enrollmentPercentage}%</span>
          </div>
          <Progress value={enrollmentPercentage} className="h-2" />
        </div>

        {/* Prerequisites */}
        {course.prerequisites.length > 0 && (
          <div>
            <p className="text-xs font-medium text-muted-foreground mb-2">Prerequisites:</p>
            <div className="flex flex-wrap gap-1">
              {course.prerequisites.map((prereq, index) => (
                <Badge key={index} variant="outline" className="text-xs">
                  {prereq}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {/* Course Outcomes */}
        {course.outcomes.length > 0 && (
          <div>
            <p className="text-xs font-medium text-muted-foreground mb-2">Learning Outcomes:</p>
            <ul className="text-xs text-muted-foreground space-y-1">
              {course.outcomes.slice(0, 2).map((outcome, index) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>{outcome}</span>
                </li>
              ))}
              {course.outcomes.length > 2 && <li className="text-primary">+{course.outcomes.length - 2} more...</li>}
            </ul>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-2 pt-2">
          <Button variant="outline" size="sm" className="flex-1 bg-transparent">
            View Details
          </Button>
          <Button variant="outline" size="sm" className="flex-1 bg-transparent">
            Manage
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
