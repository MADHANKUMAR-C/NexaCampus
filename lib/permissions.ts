import type { UserRole } from "./types"

// Comprehensive permission system based on detailed role specifications
export const PERMISSIONS = {
  // User Management
  MANAGE_USERS: "manage_users",
  VIEW_USERS: "view_users",
  CREATE_USERS: "create_users",
  DELETE_USERS: "delete_users",
  ASSIGN_ROLES: "assign_roles",

  // Student Management - with role-specific filters
  MANAGE_STUDENTS: "manage_students",
  VIEW_STUDENTS: "view_students", // Role-filtered: Faculty sees only assigned classes
  VIEW_STUDENT_FULL_PROFILE: "view_student_full_profile", // Admin/Principal only
  VIEW_OWN_PROFILE: "view_own_profile",
  VIEW_CHILD_PROFILE: "view_child_profile", // Parent specific

  // Academic Management
  MANAGE_COURSES: "manage_courses",
  VIEW_COURSES: "view_courses",
  MANAGE_EXAMS: "manage_exams",
  VIEW_EXAMS: "view_exams",
  ENTER_MARKS: "enter_marks",
  LOCK_UNLOCK_MARKS: "lock_unlock_marks", // Exam Cell only
  PROCESS_REVALUATION: "process_revaluation", // Exam Cell only

  // Financial Management - with masking levels
  MANAGE_FEES: "manage_fees",
  VIEW_FEES: "view_fees",
  VIEW_FEES_FULL: "view_fees_full", // Accounts Officer - full ledgers
  VIEW_FEES_SUMMARY: "view_fees_summary", // Students/Parents - summary only
  PROCESS_PAYMENTS: "process_payments",
  APPROVE_CONCESSIONS: "approve_concessions",
  VIEW_BANK_DETAILS: "view_bank_details", // Admin/Accounts only
  GENERATE_RECEIPTS: "generate_receipts",

  // Payroll & HR - highly restricted
  MANAGE_PAYROLL: "manage_payroll", // HR + Admin only
  VIEW_PAYROLL: "view_payroll", // HR + Admin only
  VIEW_SALARY_DETAILS: "view_salary_details", // HR + Admin only
  MANAGE_HR: "manage_hr",
  VIEW_HR: "view_hr",

  // Hostel Management
  MANAGE_HOSTEL: "manage_hostel",
  VIEW_HOSTEL: "view_hostel",
  ALLOCATE_ROOMS: "allocate_rooms", // Warden specific
  MANAGE_MESS: "manage_mess", // Warden specific
  APPROVE_HOSTEL_LEAVE: "approve_hostel_leave", // Warden specific

  // Library Management
  MANAGE_LIBRARY: "manage_library",
  VIEW_LIBRARY: "view_library",
  ISSUE_BOOKS: "issue_books", // Librarian specific
  PROCESS_FINES: "process_fines", // Librarian specific

  // Placement Management
  MANAGE_PLACEMENTS: "manage_placements",
  VIEW_PLACEMENTS: "view_placements",
  POST_JOBS: "post_jobs", // Placement Officer + Company HR
  SCHEDULE_INTERVIEWS: "schedule_interviews",
  VIEW_APPLICANT_RESUMES: "view_applicant_resumes", // Company HR limited access

  // Transport Management
  MANAGE_TRANSPORT: "manage_transport",
  VIEW_TRANSPORT: "view_transport",
  ALLOCATE_ROUTES: "allocate_routes", // Transport Officer specific
  COLLECT_TRANSPORT_FEES: "collect_transport_fees",

  // Attendance
  MARK_ATTENDANCE: "mark_attendance", // Faculty for assigned classes only
  VIEW_ATTENDANCE: "view_attendance",
  VIEW_CHILD_ATTENDANCE: "view_child_attendance", // Parent specific

  // Admission Management
  MANAGE_ADMISSIONS: "manage_admissions",
  VIEW_ADMISSIONS: "view_admissions",
  PROCESS_APPLICATIONS: "process_applications", // Admissions staff

  // Exam Cell Specific
  SCHEDULE_EXAMS: "schedule_exams",
  GENERATE_HALL_TICKETS: "generate_hall_tickets",
  PUBLISH_RESULTS: "publish_results",
  MANAGE_EXAM_REGISTRATIONS: "manage_exam_registrations",

  // Communication
  SEND_NOTIFICATIONS: "send_notifications",
  VIEW_NOTIFICATIONS: "view_notifications",
  MANAGE_ANNOUNCEMENTS: "manage_announcements",
  SEND_CLASS_ANNOUNCEMENTS: "send_class_announcements", // Faculty to assigned classes

  // Timetable & Roster Management
  MANAGE_TIMETABLE: "manage_timetable",
  VIEW_TIMETABLE: "view_timetable",
  MANAGE_ROSTERS: "manage_rosters", // HOD/Admin for class assignments
  VIEW_ROSTERS: "view_rosters",
  ASSIGN_FACULTY: "assign_faculty", // HOD/Admin specific

  // Reports and Analytics - with access levels
  VIEW_REPORTS: "view_reports",
  GENERATE_REPORTS: "generate_reports",
  VIEW_AUDIT_LOGS: "view_audit_logs", // Admin only
  VIEW_OWN_ACTIVITY_LOG: "view_own_activity_log", // Limited self-audit

  // Sensitive Data Access - with logging requirements
  VIEW_SENSITIVE_STUDENT_DATA: "view_sensitive_student_data", // Medical, disciplinary
  VIEW_NATIONAL_ID: "view_national_id", // Encrypted data access
  DOWNLOAD_CERTIFICATES: "download_certificates", // With logging
  OVERRIDE_SYSTEM_DATA: "override_system_data", // Admin with MFA

  // Department Specific (HOD)
  MANAGE_DEPARTMENT_COURSES: "manage_department_courses",
  VIEW_DEPARTMENT_STUDENTS: "view_department_students",
  APPROVE_LESSON_PLANS: "approve_lesson_plans",
  REQUEST_FACULTY_CHANGES: "request_faculty_changes",

  // Parent Specific
  VIEW_CHILD_RESULTS: "view_child_results",
  VIEW_CHILD_FEES: "view_child_fees",
  PAY_CHILD_FEES: "pay_child_fees",

  // Company HR (External) - Limited Access
  VIEW_OWN_JOB_POSTS: "view_own_job_posts",
  MANAGE_OWN_JOB_POSTS: "manage_own_job_posts",
  VIEW_JOB_APPLICANTS: "view_job_applicants", // Only for their jobs
} as const

// Role-Permission Matrix based on detailed specifications
export const ROLE_PERMISSIONS: Record<UserRole, string[]> = {
  // Admin - Super admin with full access
  admin: [
    // Full access to everything
    ...Object.values(PERMISSIONS),
  ],

  // Principal - High-level viewer with institutional oversight
  principal: [
    PERMISSIONS.VIEW_USERS,
    PERMISSIONS.VIEW_STUDENT_FULL_PROFILE,
    PERMISSIONS.MANAGE_STUDENTS,
    PERMISSIONS.VIEW_STUDENTS,
    PERMISSIONS.MANAGE_ADMISSIONS,
    PERMISSIONS.VIEW_ADMISSIONS,
    PERMISSIONS.VIEW_COURSES,
    PERMISSIONS.MANAGE_EXAMS,
    PERMISSIONS.VIEW_EXAMS,
    PERMISSIONS.VIEW_FEES_SUMMARY, // Masked financial data
    PERMISSIONS.VIEW_HOSTEL,
    PERMISSIONS.VIEW_LIBRARY,
    PERMISSIONS.VIEW_HR, // No salary details
    PERMISSIONS.VIEW_PLACEMENTS,
    PERMISSIONS.VIEW_TRANSPORT,
    PERMISSIONS.VIEW_ATTENDANCE,
    PERMISSIONS.SEND_NOTIFICATIONS,
    PERMISSIONS.MANAGE_ANNOUNCEMENTS,
    PERMISSIONS.VIEW_REPORTS,
    PERMISSIONS.GENERATE_REPORTS,
    PERMISSIONS.VIEW_TIMETABLE,
    PERMISSIONS.APPROVE_CONCESSIONS,
  ],

  // HOD - Department-level management
  hod: [
    PERMISSIONS.VIEW_DEPARTMENT_STUDENTS,
    PERMISSIONS.MANAGE_DEPARTMENT_COURSES,
    PERMISSIONS.VIEW_COURSES,
    PERMISSIONS.MANAGE_EXAMS,
    PERMISSIONS.VIEW_EXAMS,
    PERMISSIONS.VIEW_ATTENDANCE,
    PERMISSIONS.MANAGE_TIMETABLE,
    PERMISSIONS.VIEW_TIMETABLE,
    PERMISSIONS.MANAGE_ROSTERS,
    PERMISSIONS.VIEW_ROSTERS,
    PERMISSIONS.ASSIGN_FACULTY,
    PERMISSIONS.APPROVE_LESSON_PLANS,
    PERMISSIONS.REQUEST_FACULTY_CHANGES,
    PERMISSIONS.VIEW_OWN_PROFILE,
    PERMISSIONS.SEND_NOTIFICATIONS,
  ],

  // Faculty - Teaching staff with class-specific access
  faculty: [
    PERMISSIONS.VIEW_STUDENTS, // Only assigned classes
    PERMISSIONS.VIEW_COURSES,
    PERMISSIONS.VIEW_EXAMS,
    PERMISSIONS.ENTER_MARKS, // Only assigned subjects
    PERMISSIONS.MARK_ATTENDANCE, // Only assigned classes
    PERMISSIONS.VIEW_ATTENDANCE, // Only assigned classes
    PERMISSIONS.VIEW_OWN_PROFILE,
    PERMISSIONS.VIEW_TIMETABLE,
    PERMISSIONS.VIEW_ROSTERS, // Only assigned classes
    PERMISSIONS.SEND_CLASS_ANNOUNCEMENTS,
    PERMISSIONS.MANAGE_ANNOUNCEMENTS, // Class-specific
    PERMISSIONS.VIEW_LIBRARY,
  ],

  // Exam Cell - Examination management
  exam_cell: [
    PERMISSIONS.SCHEDULE_EXAMS,
    PERMISSIONS.GENERATE_HALL_TICKETS,
    PERMISSIONS.MANAGE_EXAM_REGISTRATIONS,
    PERMISSIONS.ENTER_MARKS,
    PERMISSIONS.LOCK_UNLOCK_MARKS,
    PERMISSIONS.PUBLISH_RESULTS,
    PERMISSIONS.PROCESS_REVALUATION,
    PERMISSIONS.VIEW_STUDENTS, // For exam registration
    PERMISSIONS.VIEW_EXAMS,
    PERMISSIONS.MANAGE_EXAMS,
    PERMISSIONS.VIEW_OWN_PROFILE,
    PERMISSIONS.VIEW_OWN_ACTIVITY_LOG,
  ],

  // Student - Self-service access
  student: [
    PERMISSIONS.VIEW_OWN_PROFILE,
    PERMISSIONS.VIEW_COURSES, // Only enrolled courses
    PERMISSIONS.VIEW_EXAMS, // Only own exam schedule and results
    PERMISSIONS.VIEW_FEES_SUMMARY, // Only own fees summary
    PERMISSIONS.VIEW_HOSTEL, // Only own hostel info
    PERMISSIONS.VIEW_LIBRARY, // Only own library records and borrowing
    PERMISSIONS.VIEW_PLACEMENTS, // Only available opportunities and own applications
    PERMISSIONS.VIEW_TRANSPORT, // Only own transport allocation
    PERMISSIONS.VIEW_ATTENDANCE, // Only own attendance
    PERMISSIONS.VIEW_TIMETABLE, // Only own class timetable
    PERMISSIONS.VIEW_NOTIFICATIONS, // Receive notifications
    PERMISSIONS.DOWNLOAD_CERTIFICATES, // Only own certificates
    PERMISSIONS.VIEW_CHILD_RESULTS, // Reusing for own results viewing
  ],

  // Parent - Child-specific access
  parent: [
    PERMISSIONS.VIEW_CHILD_PROFILE,
    PERMISSIONS.VIEW_CHILD_ATTENDANCE,
    PERMISSIONS.VIEW_CHILD_RESULTS,
    PERMISSIONS.VIEW_CHILD_FEES,
    PERMISSIONS.PAY_CHILD_FEES,
    PERMISSIONS.VIEW_NOTIFICATIONS,
  ],

  // Staff - General administrative staff
  staff: [
    PERMISSIONS.VIEW_OWN_PROFILE,
    PERMISSIONS.VIEW_STUDENTS, // Basic profile for verification
    PERMISSIONS.PROCESS_APPLICATIONS, // If admissions staff
    PERMISSIONS.VIEW_NOTIFICATIONS,
  ],

  // Librarian - Library management
  librarian: [
    PERMISSIONS.MANAGE_LIBRARY,
    PERMISSIONS.VIEW_LIBRARY,
    PERMISSIONS.ISSUE_BOOKS,
    PERMISSIONS.PROCESS_FINES,
    PERMISSIONS.VIEW_STUDENTS, // For book issuing
    PERMISSIONS.VIEW_OWN_PROFILE,
    PERMISSIONS.GENERATE_REPORTS, // Library reports
  ],

  // Warden - Hostel management
  warden: [
    PERMISSIONS.MANAGE_HOSTEL,
    PERMISSIONS.VIEW_HOSTEL,
    PERMISSIONS.ALLOCATE_ROOMS,
    PERMISSIONS.MANAGE_MESS,
    PERMISSIONS.APPROVE_HOSTEL_LEAVE,
    PERMISSIONS.VIEW_STUDENTS, // Hostel students
    PERMISSIONS.VIEW_OWN_PROFILE,
    PERMISSIONS.VIEW_FEES_SUMMARY, // Hostel fees only
  ],

  // Accounts - Financial management
  accounts: [
    PERMISSIONS.MANAGE_FEES,
    PERMISSIONS.VIEW_FEES_FULL, // Full financial ledgers
    PERMISSIONS.PROCESS_PAYMENTS,
    PERMISSIONS.GENERATE_RECEIPTS,
    PERMISSIONS.APPROVE_CONCESSIONS,
    PERMISSIONS.VIEW_BANK_DETAILS, // For reconciliation
    PERMISSIONS.VIEW_STUDENTS, // For fee processing
    PERMISSIONS.VIEW_OWN_PROFILE,
    PERMISSIONS.GENERATE_REPORTS, // Financial reports
    PERMISSIONS.VIEW_REPORTS,
  ],

  // Placement - Placement management
  placement: [
    PERMISSIONS.MANAGE_PLACEMENTS,
    PERMISSIONS.VIEW_PLACEMENTS,
    PERMISSIONS.POST_JOBS,
    PERMISSIONS.SCHEDULE_INTERVIEWS,
    PERMISSIONS.VIEW_APPLICANT_RESUMES,
    PERMISSIONS.VIEW_STUDENTS, // Eligible students
    PERMISSIONS.VIEW_OWN_PROFILE,
    PERMISSIONS.GENERATE_REPORTS, // Placement reports
  ],

  // Transport - Transport management
  transport: [
    PERMISSIONS.MANAGE_TRANSPORT,
    PERMISSIONS.VIEW_TRANSPORT,
    PERMISSIONS.ALLOCATE_ROUTES,
    PERMISSIONS.COLLECT_TRANSPORT_FEES,
    PERMISSIONS.VIEW_STUDENTS, // For route allocation
    PERMISSIONS.VIEW_OWN_PROFILE,
    PERMISSIONS.VIEW_FEES_SUMMARY, // Transport fees only
  ],
}

// Permission checking functions
export function hasPermission(userRole: UserRole, permission: string): boolean {
  return ROLE_PERMISSIONS[userRole]?.includes(permission) || false
}

export function getUserPermissions(userRole: UserRole): string[] {
  return ROLE_PERMISSIONS[userRole] || []
}

// Data access level checking
export function getDataAccessLevel(userRole: UserRole, dataType: string): "full" | "masked" | "summary" | "none" {
  switch (dataType) {
    case "student_financial":
      if (userRole === "accounts" || userRole === "admin") return "full"
      if (userRole === "student" || userRole === "parent") return "summary" // Only own/child data
      if (userRole === "warden" || userRole === "transport") return "masked"
      return "none"

    case "payroll":
      if (userRole === "admin") return "full"
      return "none" // Students have no access to payroll

    case "student_profile":
      if (userRole === "admin" || userRole === "principal") return "full"
      if (userRole === "faculty" || userRole === "hod") return "masked" // Only assigned students
      if (userRole === "student") return "summary" // Only own profile
      if (userRole === "parent") return "summary" // Only child profile
      return "none"

    case "exam_management":
      if (userRole === "admin" || userRole === "exam_cell") return "full"
      if (userRole === "faculty") return "masked" // Only mark entry for assigned subjects
      if (userRole === "student") return "summary" // Only view own exam schedule/results
      return "none"

    case "other_students":
      if (userRole === "admin" || userRole === "principal") return "full"
      if (userRole === "faculty" || userRole === "hod") return "masked" // Only assigned students
      if (userRole === "student") return "none" // Strictly prohibited
      return "none"

    default:
      return "none"
  }
}

// Sensitive data access with logging requirement
export function requiresAuditLog(permission: string): boolean {
  const sensitivePermissions = [
    PERMISSIONS.VIEW_SENSITIVE_STUDENT_DATA,
    PERMISSIONS.VIEW_NATIONAL_ID,
    PERMISSIONS.DOWNLOAD_CERTIFICATES,
    PERMISSIONS.OVERRIDE_SYSTEM_DATA,
    PERMISSIONS.VIEW_BANK_DETAILS,
    PERMISSIONS.MANAGE_PAYROLL,
    PERMISSIONS.VIEW_SALARY_DETAILS,
  ]

  return sensitivePermissions.includes(permission)
}

// MFA requirement check
export function requiresMFA(permission: string): boolean {
  const mfaRequiredPermissions = [
    PERMISSIONS.DELETE_USERS,
    PERMISSIONS.OVERRIDE_SYSTEM_DATA,
    PERMISSIONS.MANAGE_PAYROLL,
    PERMISSIONS.VIEW_SALARY_DETAILS,
  ]

  return mfaRequiredPermissions.includes(permission)
}
