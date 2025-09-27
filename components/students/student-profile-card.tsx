"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import type { Student } from "@/lib/types"
import { Mail, Phone, MapPin, Calendar, Award, Edit, FileText } from "lucide-react"
import { format } from "date-fns"

interface StudentProfileCardProps {
  student: Student
}

export function StudentProfileCard({ student }: StudentProfileCardProps) {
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

  return (
    <Card className="w-full">
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-4">
            <Avatar className="h-16 w-16">
              <AvatarImage
                src="/placeholder.svg"
                alt={`${student.personalInfo.firstName} ${student.personalInfo.lastName}`}
              />
              <AvatarFallback className="text-lg bg-primary/10 text-primary">
                {student.personalInfo.firstName.charAt(0)}
                {student.personalInfo.lastName.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <div>
              <CardTitle className="text-xl">
                {student.personalInfo.firstName} {student.personalInfo.lastName}
              </CardTitle>
              <p className="text-muted-foreground">{student.rollNumber}</p>
              <div className="flex items-center gap-2 mt-2">
                <Badge variant="secondary" className={getDepartmentColor(student.department)}>
                  {student.department}
                </Badge>
                <Badge variant="outline">Semester {student.semester}</Badge>
                <Badge variant="outline">Year {student.year}</Badge>
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Edit className="h-4 w-4 mr-2" />
              Edit
            </Button>
            <Button variant="outline" size="sm">
              <FileText className="h-4 w-4 mr-2" />
              Documents
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Contact Information */}
        <div>
          <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide mb-3">
            Contact Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center gap-3">
              <Mail className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm">{student.personalInfo.parentInfo?.guardianEmail || "Not provided"}</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm">{student.personalInfo.phone}</span>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm">
                {student.personalInfo.address.city}, {student.personalInfo.address.state}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm">{format(student.personalInfo.dateOfBirth, "MMM d, yyyy")}</span>
            </div>
          </div>
        </div>

        <Separator />

        {/* Academic Information */}
        <div>
          <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide mb-3">
            Academic Performance
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-3 bg-muted/30 rounded-lg">
              <div className="text-2xl font-bold text-primary">{student.academicInfo.cgpa}</div>
              <div className="text-xs text-muted-foreground">CGPA</div>
            </div>
            <div className="text-center p-3 bg-muted/30 rounded-lg">
              <div className="text-2xl font-bold text-green-600">{student.academicInfo.totalCredits}</div>
              <div className="text-xs text-muted-foreground">Credits</div>
            </div>
            <div className="text-center p-3 bg-muted/30 rounded-lg">
              <div className="text-2xl font-bold text-orange-600">{student.academicInfo.backlogs}</div>
              <div className="text-xs text-muted-foreground">Backlogs</div>
            </div>
            <div className="text-center p-3 bg-muted/30 rounded-lg">
              <div className="text-2xl font-bold text-purple-600">{student.academicInfo.achievements.length}</div>
              <div className="text-xs text-muted-foreground">Awards</div>
            </div>
          </div>
        </div>

        <Separator />

        {/* Financial Information */}
        <div>
          <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide mb-3">Financial Status</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-3 bg-blue-50 rounded-lg">
              <div className="text-lg font-bold text-blue-600">₹{student.financialInfo.totalFees.toLocaleString()}</div>
              <div className="text-xs text-muted-foreground">Total Fees</div>
            </div>
            <div className="text-center p-3 bg-green-50 rounded-lg">
              <div className="text-lg font-bold text-green-600">
                ₹{student.financialInfo.paidAmount.toLocaleString()}
              </div>
              <div className="text-xs text-muted-foreground">Paid Amount</div>
            </div>
            <div className="text-center p-3 bg-red-50 rounded-lg">
              <div className="text-lg font-bold text-red-600">
                ₹{student.financialInfo.pendingAmount.toLocaleString()}
              </div>
              <div className="text-xs text-muted-foreground">Pending</div>
            </div>
          </div>
        </div>

        {/* Achievements */}
        {student.academicInfo.achievements.length > 0 && (
          <>
            <Separator />
            <div>
              <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide mb-3">Achievements</h3>
              <div className="flex flex-wrap gap-2">
                {student.academicInfo.achievements.map((achievement, index) => (
                  <Badge key={index} variant="secondary" className="bg-yellow-100 text-yellow-800">
                    <Award className="h-3 w-3 mr-1" />
                    {achievement}
                  </Badge>
                ))}
              </div>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  )
}
