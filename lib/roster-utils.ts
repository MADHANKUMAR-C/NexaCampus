import type { UserRole, Department, Timetable } from "./types"
import { hasPermission, PERMISSIONS } from "./permissions"

export interface ClassRoster {
  id: string
  subjectId: string
  subjectName: string
  subjectCode: string
  facultyId: string
  facultyName: string
  department: Department
  semester: number
  academicYear: string
  students: RosterStudent[]
  timetable: Timetable[]
  maxCapacity: number
  currentEnrollment: number
}

export interface RosterStudent {
  id: string
  rollNumber: string
  name: string
  department: Department
  semester: number
  attendancePercentage: number
  isActive: boolean
}

export interface FacultyAssignment {
  facultyId: string
  facultyName: string
  subjectId: string
  subjectName: string
  department: Department
  semester: number
  workloadHours: number
  studentCount: number
}

// Permission-based roster access control
export function canViewRoster(userRole: UserRole, userId: string, roster: ClassRoster): boolean {
  // Admin and Principal can view all rosters
  if (userRole === "admin" || userRole === "principal") {
    return true
  }

  // HOD can view rosters in their department
  if (userRole === "hod" && hasPermission(userRole, PERMISSIONS.VIEW_ROSTERS)) {
    // Note: In real implementation, check if HOD's department matches roster department
    return true
  }

  // Faculty can only view rosters for subjects they're assigned to
  if (userRole === "faculty" && hasPermission(userRole, PERMISSIONS.VIEW_ROSTERS)) {
    return roster.facultyId === userId
  }

  // Students can view rosters for subjects they're enrolled in
  if (userRole === "student") {
    return roster.students.some((student) => student.id === userId)
  }

  return false
}

export function canManageRoster(userRole: UserRole, userId: string, roster: ClassRoster): boolean {
  // Only Admin, Principal, and HOD can manage rosters
  if (!hasPermission(userRole, PERMISSIONS.MANAGE_ROSTERS)) {
    return false
  }

  // Admin can manage all rosters
  if (userRole === "admin") {
    return true
  }

  // HOD can manage rosters in their department
  if (userRole === "hod") {
    // Note: In real implementation, check if HOD's department matches roster department
    return true
  }

  return false
}

export function canAssignFaculty(userRole: UserRole): boolean {
  return hasPermission(userRole, PERMISSIONS.ASSIGN_FACULTY)
}

export function canMarkAttendance(userRole: UserRole, userId: string, roster: ClassRoster): boolean {
  if (!hasPermission(userRole, PERMISSIONS.MARK_ATTENDANCE)) {
    return false
  }

  // Faculty can only mark attendance for their assigned classes
  if (userRole === "faculty") {
    return roster.facultyId === userId
  }

  return false
}

// Data filtering based on role permissions
export function filterRosterData(userRole: UserRole, userId: string, rosters: ClassRoster[]): ClassRoster[] {
  return rosters.filter((roster) => canViewRoster(userRole, userId, roster))
}

export function filterStudentData(userRole: UserRole, students: RosterStudent[]): RosterStudent[] {
  // Different roles see different levels of student data
  switch (userRole) {
    case "admin":
    case "principal":
      return students // Full access

    case "faculty":
    case "hod":
      // Remove sensitive information, keep academic data
      return students.map((student) => ({
        ...student,
        // In real implementation, filter out sensitive fields
      }))

    case "student":
      // Students can only see basic info of classmates
      return students.map((student) => ({
        id: student.id,
        rollNumber: student.rollNumber,
        name: student.name,
        department: student.department,
        semester: student.semester,
        attendancePercentage: 0, // Hide attendance of others
        isActive: student.isActive,
      }))

    default:
      return []
  }
}

// Faculty workload calculation
export function calculateFacultyWorkload(assignments: FacultyAssignment[]): number {
  return assignments.reduce((total, assignment) => total + assignment.workloadHours, 0)
}

// Roster validation
export function validateRosterCapacity(roster: ClassRoster): boolean {
  return roster.currentEnrollment <= roster.maxCapacity
}

export function validateFacultyAssignment(
  facultyId: string,
  subjectId: string,
  existingAssignments: FacultyAssignment[],
): boolean {
  // Check if faculty is already assigned to this subject
  return !existingAssignments.some(
    (assignment) => assignment.facultyId === facultyId && assignment.subjectId === subjectId,
  )
}

// Roster analytics
export interface RosterAnalytics {
  totalRosters: number
  totalStudents: number
  averageClassSize: number
  departmentWiseDistribution: Record<Department, number>
  facultyWorkloadDistribution: Record<string, number>
  capacityUtilization: number
}

export function generateRosterAnalytics(rosters: ClassRoster[]): RosterAnalytics {
  const totalRosters = rosters.length
  const totalStudents = rosters.reduce((sum, roster) => sum + roster.currentEnrollment, 0)
  const averageClassSize = totalStudents / totalRosters || 0

  const departmentWiseDistribution: Record<Department, number> = {} as Record<Department, number>
  const facultyWorkloadDistribution: Record<string, number> = {}

  let totalCapacity = 0

  rosters.forEach((roster) => {
    // Department distribution
    departmentWiseDistribution[roster.department] =
      (departmentWiseDistribution[roster.department] || 0) + roster.currentEnrollment

    // Faculty workload
    facultyWorkloadDistribution[roster.facultyName] =
      (facultyWorkloadDistribution[roster.facultyName] || 0) + roster.currentEnrollment

    totalCapacity += roster.maxCapacity
  })

  const capacityUtilization = totalCapacity > 0 ? (totalStudents / totalCapacity) * 100 : 0

  return {
    totalRosters,
    totalStudents,
    averageClassSize,
    departmentWiseDistribution,
    facultyWorkloadDistribution,
    capacityUtilization,
  }
}
