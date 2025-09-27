import type { User, UserRole } from "./types"
import { mockUsers } from "./mock-data"
import { hasPermission as checkPermission, getUserPermissions as getRolePermissions } from "./permissions"

export interface AuthUser extends User {
  permissions: string[]
}

export interface AuthContextType {
  user: AuthUser | null
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  isLoading: boolean
}

// Role-based permissions
export const PERMISSIONS = {
  // User Management
  MANAGE_USERS: "manage_users",
  VIEW_USERS: "view_users",

  // Student Management
  MANAGE_STUDENTS: "manage_students",
  VIEW_STUDENTS: "view_students",
  VIEW_OWN_PROFILE: "view_own_profile",

  // Academic Management
  MANAGE_COURSES: "manage_courses",
  VIEW_COURSES: "view_courses",
  MANAGE_EXAMS: "manage_exams",
  VIEW_EXAMS: "view_exams",
  ENTER_MARKS: "enter_marks",

  // Financial Management
  MANAGE_FEES: "manage_fees",
  VIEW_FEES: "view_fees",
  PROCESS_PAYMENTS: "process_payments",

  // Hostel Management
  MANAGE_HOSTEL: "manage_hostel",
  VIEW_HOSTEL: "view_hostel",

  // Library Management
  MANAGE_LIBRARY: "manage_library",
  VIEW_LIBRARY: "view_library",

  // HR Management
  MANAGE_HR: "manage_hr",
  VIEW_HR: "view_hr",

  // Placement Management
  MANAGE_PLACEMENTS: "manage_placements",
  VIEW_PLACEMENTS: "view_placements",

  // Transport Management
  MANAGE_TRANSPORT: "manage_transport",
  VIEW_TRANSPORT: "view_transport",

  // Attendance
  MARK_ATTENDANCE: "mark_attendance",
  VIEW_ATTENDANCE: "view_attendance",

  // Admission Management
  MANAGE_ADMISSIONS: "manage_admissions",
  VIEW_ADMISSIONS: "view_admissions",

  // Exam Cell Specific
  SCHEDULE_EXAMS: "schedule_exams",
  GENERATE_HALL_TICKETS: "generate_hall_tickets",
  PUBLISH_RESULTS: "publish_results",
  MANAGE_EXAM_REGISTRATIONS: "manage_exam_registrations",

  // Communication
  SEND_NOTIFICATIONS: "send_notifications",
  VIEW_NOTIFICATIONS: "view_notifications",
  MANAGE_ANNOUNCEMENTS: "manage_announcements",

  // Timetable Management
  MANAGE_TIMETABLE: "manage_timetable",
  VIEW_TIMETABLE: "view_timetable",

  // Reports and Analytics
  VIEW_REPORTS: "view_reports",
  GENERATE_REPORTS: "generate_reports",

  // Parent Specific
  VIEW_CHILD_PROFILE: "view_child_profile",
  VIEW_CHILD_ATTENDANCE: "view_child_attendance",
  VIEW_CHILD_RESULTS: "view_child_results",
  VIEW_CHILD_FEES: "view_child_fees",
} as const

// Mock authentication functions (replace with actual implementation)
export async function authenticateUser(email: string, password: string): Promise<AuthUser> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 1000))

  const demoCredentials: Record<string, { password: string; userId: string }> = {
    "admin@college.edu": { password: "admin123", userId: "1" },
    "principal@college.edu": { password: "principal123", userId: "2" },
    "hod.cse@college.edu": { password: "hod123", userId: "3" },
    "faculty@college.edu": { password: "faculty123", userId: "4" },
    "student@college.edu": { password: "student123", userId: "5" },
    "librarian@college.edu": { password: "librarian123", userId: "6" },
    "warden@college.edu": { password: "warden123", userId: "7" },
    "accounts@college.edu": { password: "accounts123", userId: "8" },
    "placement@college.edu": { password: "placement123", userId: "9" },
    "transport@college.edu": { password: "transport123", userId: "10" },
    "examcell@college.edu": { password: "examcell123", userId: "11" },
    "parent@college.edu": { password: "parent123", userId: "12" },
  }

  const credentials = demoCredentials[email]
  if (!credentials || credentials.password !== password) {
    throw new Error("Invalid email or password")
  }

  // Find user in mock data
  const user = mockUsers.find((u) => u.id === credentials.userId)
  if (!user) {
    throw new Error("User not found")
  }

  const authUser: AuthUser = {
    ...user,
    permissions: getUserPermissions(user.role),
  }

  return authUser
}

export function getStoredUser(): AuthUser | null {
  if (typeof window === "undefined") return null

  const stored = localStorage.getItem("erp_user")
  return stored ? JSON.parse(stored) : null
}

export function storeUser(user: AuthUser): void {
  if (typeof window === "undefined") return

  localStorage.setItem("erp_user", JSON.stringify(user))
}

export function removeStoredUser(): void {
  if (typeof window === "undefined") return

  localStorage.removeItem("erp_user")
}

export function hasPermission(userRole: UserRole, permission: string): boolean {
  return checkPermission(userRole, permission)
}

export function getUserPermissions(userRole: UserRole): string[] {
  return getRolePermissions(userRole)
}
