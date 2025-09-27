import { create } from "zustand"
import { subscribeWithSelector } from "zustand/middleware"
import type {
  Student,
  Payment,
  User,
  LibraryBook,
  BookIssue,
  HostelRoom,
  Employee,
  Company,
  JobPosting,
  PlacementApplication,
  Exam,
  ExamResult,
  AttendanceData,
  CourseDetail,
} from "./types"
import {
  mockStudents,
  mockPayments,
  mockUsers,
  mockLibraryBooks,
  mockHostelRooms,
  mockEmployees,
  mockCompanies,
  mockJobPostings,
  mockPlacementApplications,
  mockExams,
  mockExamResults,
  mockAttendanceData,
  mockCourses,
} from "./mock-data"
import { ErrorHandler } from "./error-handler"

interface DataStore {
  // Data
  students: Student[]
  payments: Payment[]
  users: User[]
  libraryBooks: LibraryBook[]
  bookIssues: BookIssue[]
  hostelRooms: HostelRoom[]
  employees: Employee[]
  companies: Company[]
  jobPostings: JobPosting[]
  placementApplications: PlacementApplication[]
  exams: Exam[]
  examResults: ExamResult[]
  attendanceData: AttendanceData[]
  courses: CourseDetail[]

  // Actions
  addStudent: (student: Student) => Promise<void>
  updateStudent: (id: string, updates: Partial<Student>) => Promise<void>
  deleteStudent: (id: string) => Promise<void>

  addPayment: (payment: Payment) => Promise<void>
  updatePayment: (id: string, updates: Partial<Payment>) => Promise<void>

  addUser: (user: User) => Promise<void>
  updateUser: (id: string, updates: Partial<User>) => Promise<void>
  deleteUser: (id: string) => Promise<void>

  addBook: (book: LibraryBook) => Promise<void>
  updateBook: (id: string, updates: Partial<LibraryBook>) => Promise<void>
  deleteBook: (id: string) => Promise<void>
  renewBook: (bookId: string, studentId: string) => Promise<void>
  issueBook: (bookId: string, studentId: string) => Promise<void>
  returnBook: (bookId: string, studentId: string) => Promise<void>

  allocateRoom: (roomId: string, studentId: string) => Promise<void>
  deallocateRoom: (roomId: string, studentId: string) => Promise<void>

  addEmployee: (employee: Employee) => Promise<void>
  updateEmployee: (id: string, updates: Partial<Employee>) => Promise<void>

  addCompany: (company: Company) => Promise<void>
  addJobPosting: (jobPosting: JobPosting) => Promise<void>
  applyForJob: (jobId: string, studentId: string) => Promise<void>

  scheduleExam: (exam: Exam) => Promise<void>
  enterMarks: (examId: string, studentId: string, marks: number) => Promise<void>

  markAttendance: (studentId: string, subjectId: string, status: "present" | "absent") => Promise<void>

  addCourse: (course: CourseDetail) => Promise<void>
  updateCourse: (id: string, updates: Partial<CourseDetail>) => Promise<void>

  exportAuditLogs: (filters?: { startDate?: Date; endDate?: Date; actionType?: string }) => Promise<string>
  exportFinanceReport: (academicYear: string, reportType: string) => Promise<string>
  exportLibraryReport: (reportPeriod: string) => Promise<string>
}

export const useDataStore = create<DataStore>()(
  subscribeWithSelector((set, get) => ({
    // Initial data
    students: [...mockStudents],
    payments: [...mockPayments],
    users: [...mockUsers],
    libraryBooks: [...mockLibraryBooks],
    bookIssues: [],
    hostelRooms: [...mockHostelRooms],
    employees: mockEmployees || [],
    companies: mockCompanies || [],
    jobPostings: mockJobPostings || [],
    placementApplications: mockPlacementApplications || [],
    exams: [...mockExams],
    examResults: [...mockExamResults],
    attendanceData: [...mockAttendanceData],
    courses: [...mockCourses],

    // Student actions
    addStudent: async (student) => {
      try {
        // Validate required fields
        if (!student.personalInfo.firstName || !student.personalInfo.lastName) {
          throw ErrorHandler.handleValidationError("Name", "First name and last name are required")
        }
        if (!student.rollNumber) {
          throw ErrorHandler.handleValidationError("Roll Number", "Roll number is required")
        }

        // Check for duplicate roll number
        const existingStudent = get().students.find((s) => s.rollNumber === student.rollNumber)
        if (existingStudent) {
          throw ErrorHandler.handleValidationError("Roll Number", "Roll number already exists")
        }

        // Simulate API delay
        await new Promise((resolve) => setTimeout(resolve, 500))

        set((state) => ({
          students: [...state.students, student],
        }))
      } catch (error) {
        console.error("Error adding student:", error)
        throw error
      }
    },

    updateStudent: async (id, updates) => {
      try {
        const existingStudent = get().students.find((s) => s.id === id)
        if (!existingStudent) {
          throw ErrorHandler.createError("NOT_FOUND", "Student not found")
        }

        // Simulate API delay
        await new Promise((resolve) => setTimeout(resolve, 300))

        set((state) => ({
          students: state.students.map((s) => (s.id === id ? { ...s, ...updates } : s)),
        }))
      } catch (error) {
        console.error("Error updating student:", error)
        throw error
      }
    },

    deleteStudent: async (id) => {
      try {
        const existingStudent = get().students.find((s) => s.id === id)
        if (!existingStudent) {
          throw ErrorHandler.createError("NOT_FOUND", "Student not found")
        }

        // Check for dependencies
        const hasPayments = get().payments.some((p) => p.studentId === id)
        const hasBookIssues = get().bookIssues.some((i) => i.studentId === id && i.status === "issued")

        if (hasPayments || hasBookIssues) {
          throw ErrorHandler.createError("DEPENDENCY_ERROR", "Cannot delete student with existing records")
        }

        // Simulate API delay
        await new Promise((resolve) => setTimeout(resolve, 300))

        set((state) => ({
          students: state.students.filter((s) => s.id !== id),
        }))
      } catch (error) {
        console.error("Error deleting student:", error)
        throw error
      }
    },

    // Payment actions
    addPayment: async (payment) => {
      try {
        if (payment.amount <= 0) {
          throw ErrorHandler.handleValidationError("Amount", "Payment amount must be greater than 0")
        }

        const student = get().students.find((s) => s.id === payment.studentId)
        if (!student) {
          throw ErrorHandler.createError("NOT_FOUND", "Student not found")
        }

        await new Promise((resolve) => setTimeout(resolve, 400))

        set((state) => {
          const newPayments = [...state.payments, payment]
          const updatedStudents = state.students.map((student) => {
            if (student.id === payment.studentId) {
              return {
                ...student,
                financialInfo: {
                  ...student.financialInfo,
                  paidAmount: student.financialInfo.paidAmount + payment.amount,
                  pendingAmount: Math.max(0, student.financialInfo.pendingAmount - payment.amount),
                },
              }
            }
            return student
          })

          return { payments: newPayments, students: updatedStudents }
        })
      } catch (error) {
        console.error("Error adding payment:", error)
        throw error
      }
    },

    updatePayment: async (id, updates) => {
      try {
        const existingPayment = get().payments.find((p) => p.id === id)
        if (!existingPayment) {
          throw ErrorHandler.createError("NOT_FOUND", "Payment not found")
        }

        await new Promise((resolve) => setTimeout(resolve, 300))

        set((state) => ({
          payments: state.payments.map((p) => (p.id === id ? { ...p, ...updates } : p)),
        }))
      } catch (error) {
        console.error("Error updating payment:", error)
        throw error
      }
    },

    // User actions
    addUser: async (user) => {
      try {
        if (!user.email || !user.email.includes("@")) {
          throw ErrorHandler.handleValidationError("Email", "Valid email is required")
        }

        const existingUser = get().users.find((u) => u.email === user.email)
        if (existingUser) {
          throw ErrorHandler.handleValidationError("Email", "Email already exists")
        }

        await new Promise((resolve) => setTimeout(resolve, 400))

        set((state) => ({
          users: [...state.users, user],
        }))
      } catch (error) {
        console.error("Error adding user:", error)
        throw error
      }
    },

    updateUser: async (id, updates) => {
      try {
        const existingUser = get().users.find((u) => u.id === id)
        if (!existingUser) {
          throw ErrorHandler.createError("NOT_FOUND", "User not found")
        }

        await new Promise((resolve) => setTimeout(resolve, 300))

        set((state) => ({
          users: state.users.map((u) => (u.id === id ? { ...u, ...updates } : u)),
        }))
      } catch (error) {
        console.error("Error updating user:", error)
        throw error
      }
    },

    deleteUser: async (id) => {
      try {
        const existingUser = get().users.find((u) => u.id === id)
        if (!existingUser) {
          throw ErrorHandler.createError("NOT_FOUND", "User not found")
        }

        await new Promise((resolve) => setTimeout(resolve, 300))

        set((state) => ({
          users: state.users.filter((u) => u.id !== id),
        }))
      } catch (error) {
        console.error("Error deleting user:", error)
        throw error
      }
    },

    // Library actions
    addBook: async (book) => {
      try {
        if (!book.title || !book.author) {
          throw ErrorHandler.handleValidationError("Book Details", "Title and author are required")
        }
        if (!book.isbn) {
          throw ErrorHandler.handleValidationError("ISBN", "ISBN is required")
        }

        // Check for duplicate ISBN
        const existingBook = get().libraryBooks.find((b) => b.isbn === book.isbn)
        if (existingBook) {
          throw ErrorHandler.handleValidationError("ISBN", "Book with this ISBN already exists")
        }

        await new Promise((resolve) => setTimeout(resolve, 400))

        const newBook: LibraryBook = {
          ...book,
          id: Date.now().toString(),
          addedDate: new Date(),
          status: "available",
        }

        set((state) => ({
          libraryBooks: [...state.libraryBooks, newBook],
        }))
      } catch (error) {
        console.error("Error adding book:", error)
        throw error
      }
    },

    updateBook: async (id, updates) => {
      try {
        const existingBook = get().libraryBooks.find((b) => b.id === id)
        if (!existingBook) {
          throw ErrorHandler.createError("NOT_FOUND", "Book not found")
        }

        // If ISBN is being updated, check for duplicates
        if (updates.isbn && updates.isbn !== existingBook.isbn) {
          const duplicateBook = get().libraryBooks.find((b) => b.isbn === updates.isbn && b.id !== id)
          if (duplicateBook) {
            throw ErrorHandler.handleValidationError("ISBN", "Book with this ISBN already exists")
          }
        }

        await new Promise((resolve) => setTimeout(resolve, 300))

        set((state) => ({
          libraryBooks: state.libraryBooks.map((b) => (b.id === id ? { ...b, ...updates } : b)),
        }))
      } catch (error) {
        console.error("Error updating book:", error)
        throw error
      }
    },

    deleteBook: async (id) => {
      try {
        const existingBook = get().libraryBooks.find((b) => b.id === id)
        if (!existingBook) {
          throw ErrorHandler.createError("NOT_FOUND", "Book not found")
        }

        // Check if book is currently issued
        const activeIssues = get().bookIssues.some((i) => i.bookId === id && i.status === "issued")
        if (activeIssues) {
          throw ErrorHandler.createError("DEPENDENCY_ERROR", "Cannot delete book with active issues")
        }

        await new Promise((resolve) => setTimeout(resolve, 300))

        set((state) => ({
          libraryBooks: state.libraryBooks.filter((b) => b.id !== id),
        }))
      } catch (error) {
        console.error("Error deleting book:", error)
        throw error
      }
    },

    renewBook: async (bookId, studentId) => {
      try {
        const issue = get().bookIssues.find(
          (i) => i.bookId === bookId && i.studentId === studentId && i.status === "issued",
        )
        if (!issue) {
          throw ErrorHandler.createError("NOT_FOUND", "No active book issue found")
        }

        if (issue.renewalCount && issue.renewalCount >= 2) {
          throw ErrorHandler.createError("LIMIT_EXCEEDED", "Maximum renewal limit reached")
        }

        await new Promise((resolve) => setTimeout(resolve, 300))

        const newDueDate = new Date(issue.dueDate)
        newDueDate.setDate(newDueDate.getDate() + 14) // Extend by 14 days

        set((state) => ({
          bookIssues: state.bookIssues.map((i) =>
            i.id === issue.id
              ? {
                  ...i,
                  dueDate: newDueDate,
                  renewalCount: (i.renewalCount || 0) + 1,
                  status: "issued",
                }
              : i,
          ),
        }))
      } catch (error) {
        console.error("Error renewing book:", error)
        throw error
      }
    },

    issueBook: async (bookId, studentId) => {
      try {
        const book = get().libraryBooks.find((b) => b.id === bookId)
        const student = get().students.find((s) => s.id === studentId)

        if (!book) {
          throw ErrorHandler.createError("NOT_FOUND", "Book not found")
        }
        if (!student) {
          throw ErrorHandler.createError("NOT_FOUND", "Student not found")
        }
        if (book.availableCopies <= 0) {
          throw ErrorHandler.createError("UNAVAILABLE", "No copies available for this book")
        }

        // Check if student already has this book
        const existingIssue = get().bookIssues.find(
          (i) => i.bookId === bookId && i.studentId === studentId && i.status === "issued",
        )
        if (existingIssue) {
          throw ErrorHandler.createError("DUPLICATE", "Student already has this book issued")
        }

        await new Promise((resolve) => setTimeout(resolve, 400))

        const newIssue: BookIssue = {
          id: Date.now().toString(),
          bookId,
          studentId,
          issueDate: new Date(),
          dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
          status: "issued",
          renewalCount: 0,
          fineAmount: 0,
        }

        set((state) => ({
          libraryBooks: state.libraryBooks.map((b) =>
            b.id === bookId ? { ...b, availableCopies: b.availableCopies - 1 } : b,
          ),
          bookIssues: [...state.bookIssues, newIssue],
        }))
      } catch (error) {
        console.error("Error issuing book:", error)
        throw error
      }
    },

    returnBook: async (bookId, studentId) => {
      try {
        const issue = get().bookIssues.find(
          (i) => i.bookId === bookId && i.studentId === studentId && i.status === "issued",
        )
        if (!issue) {
          throw ErrorHandler.createError("NOT_FOUND", "No active book issue found")
        }

        await new Promise((resolve) => setTimeout(resolve, 400))

        // Calculate fine if overdue
        const today = new Date()
        const dueDate = new Date(issue.dueDate)
        const isOverdue = today > dueDate
        const daysOverdue = isOverdue ? Math.ceil((today.getTime() - dueDate.getTime()) / (1000 * 60 * 60 * 24)) : 0
        const fineAmount = daysOverdue * 5 // ₹5 per day fine

        set((state) => ({
          libraryBooks: state.libraryBooks.map((b) =>
            b.id === bookId ? { ...b, availableCopies: b.availableCopies + 1 } : b,
          ),
          bookIssues: state.bookIssues.map((i) =>
            i.id === issue.id
              ? {
                  ...i,
                  status: "returned",
                  returnDate: new Date(),
                  fineAmount: fineAmount,
                }
              : i,
          ),
        }))
      } catch (error) {
        console.error("Error returning book:", error)
        throw error
      }
    },

    // Hostel actions
    allocateRoom: async (roomId, studentId) => {
      try {
        const room = get().hostelRooms.find((r) => r.id === roomId)
        const student = get().students.find((s) => s.id === studentId)

        if (!room) throw ErrorHandler.createError("NOT_FOUND", "Room not found")
        if (!student) throw ErrorHandler.createError("NOT_FOUND", "Student not found")
        if (room.occupancy >= room.capacity) {
          throw ErrorHandler.createError("CAPACITY_FULL", "Room is at full capacity")
        }

        await new Promise((resolve) => setTimeout(resolve, 300))

        set((state) => ({
          hostelRooms: state.hostelRooms.map((room) => {
            if (room.id === roomId && room.occupancy < room.capacity) {
              return {
                ...room,
                students: [...room.students, studentId],
                occupancy: room.occupancy + 1,
                status: room.occupancy + 1 >= room.capacity ? "occupied" : "occupied",
              }
            }
            return room
          }),
        }))
      } catch (error) {
        console.error("Error allocating room:", error)
        throw error
      }
    },

    deallocateRoom: async (roomId, studentId) => {
      try {
        const room = get().hostelRooms.find((r) => r.id === roomId)
        if (!room) throw ErrorHandler.createError("NOT_FOUND", "Room not found")
        if (!room.students.includes(studentId)) {
          throw ErrorHandler.createError("NOT_FOUND", "Student not allocated to this room")
        }

        await new Promise((resolve) => setTimeout(resolve, 300))

        set((state) => ({
          hostelRooms: state.hostelRooms.map((room) => {
            if (room.id === roomId) {
              const newStudents = room.students.filter((id) => id !== studentId)
              return {
                ...room,
                students: newStudents,
                occupancy: newStudents.length,
                status: newStudents.length === 0 ? "available" : "occupied",
              }
            }
            return room
          }),
        }))
      } catch (error) {
        console.error("Error deallocating room:", error)
        throw error
      }
    },

    // HR actions
    addEmployee: async (employee) => {
      try {
        if (!employee.email || !employee.email.includes("@")) {
          throw ErrorHandler.handleValidationError("Email", "Valid email is required")
        }
        await new Promise((resolve) => setTimeout(resolve, 400))
        set((state) => ({ employees: [...state.employees, employee] }))
      } catch (error) {
        console.error("Error adding employee:", error)
        throw error
      }
    },

    updateEmployee: async (id, updates) => {
      try {
        const existing = get().employees.find((e) => e.id === id)
        if (!existing) throw ErrorHandler.createError("NOT_FOUND", "Employee not found")
        await new Promise((resolve) => setTimeout(resolve, 300))
        set((state) => ({ employees: state.employees.map((e) => (e.id === id ? { ...e, ...updates } : e)) }))
      } catch (error) {
        console.error("Error updating employee:", error)
        throw error
      }
    },

    // Placement actions
    addCompany: async (company) => {
      try {
        await new Promise((resolve) => setTimeout(resolve, 400))
        set((state) => ({ companies: [...state.companies, company] }))
      } catch (error) {
        console.error("Error adding company:", error)
        throw error
      }
    },

    addJobPosting: async (jobPosting) => {
      try {
        await new Promise((resolve) => setTimeout(resolve, 400))
        set((state) => ({ jobPostings: [...state.jobPostings, jobPosting] }))
      } catch (error) {
        console.error("Error adding job posting:", error)
        throw error
      }
    },

    applyForJob: async (jobId, studentId) => {
      try {
        const job = get().jobPostings.find((j) => j.id === jobId)
        const student = get().students.find((s) => s.id === studentId)
        if (!job) throw ErrorHandler.createError("NOT_FOUND", "Job posting not found")
        if (!student) throw ErrorHandler.createError("NOT_FOUND", "Student not found")

        await new Promise((resolve) => setTimeout(resolve, 400))

        const application: PlacementApplication = {
          id: Date.now().toString(),
          jobId,
          studentId,
          applicationDate: new Date(),
          status: "applied",
          documents: [],
        }

        set((state) => ({ placementApplications: [...state.placementApplications, application] }))
      } catch (error) {
        console.error("Error applying for job:", error)
        throw error
      }
    },

    // Exam actions
    scheduleExam: async (exam) => {
      try {
        await new Promise((resolve) => setTimeout(resolve, 400))
        set((state) => ({ exams: [...state.exams, exam] }))
      } catch (error) {
        console.error("Error scheduling exam:", error)
        throw error
      }
    },

    enterMarks: async (examId, studentId, marks) => {
      try {
        const exam = get().exams.find((e) => e.id === examId)
        if (!exam) throw ErrorHandler.createError("NOT_FOUND", "Exam not found")
        if (marks < 0 || marks > exam.maxMarks) {
          throw ErrorHandler.handleValidationError("Marks", `Marks must be between 0 and ${exam.maxMarks}`)
        }

        await new Promise((resolve) => setTimeout(resolve, 400))

        const result: ExamResult = {
          id: Date.now().toString(),
          examId,
          studentId,
          subjectId: exam.subjectId,
          marksObtained: marks,
          maxMarks: exam.maxMarks,
          grade: calculateGrade(marks, exam.maxMarks),
          publishedDate: new Date(),
        }

        set((state) => ({ examResults: [...state.examResults, result] }))
      } catch (error) {
        console.error("Error entering marks:", error)
        throw error
      }
    },

    // Attendance actions
    markAttendance: async (studentId, subjectId, status) => {
      try {
        const student = get().students.find((s) => s.id === studentId)
        if (!student) throw ErrorHandler.createError("NOT_FOUND", "Student not found")

        await new Promise((resolve) => setTimeout(resolve, 300))

        const attendance: AttendanceData = {
          id: Date.now().toString(),
          studentId,
          subjectId,
          subjectName: "Subject Name",
          date: new Date(),
          status,
          markedBy: "Current User",
        }

        set((state) => ({ attendanceData: [...state.attendanceData, attendance] }))
      } catch (error) {
        console.error("Error marking attendance:", error)
        throw error
      }
    },

    // Course actions
    addCourse: async (course) => {
      try {
        await new Promise((resolve) => setTimeout(resolve, 400))
        set((state) => ({ courses: [...state.courses, course] }))
      } catch (error) {
        console.error("Error adding course:", error)
        throw error
      }
    },

    updateCourse: async (id, updates) => {
      try {
        const existing = get().courses.find((c) => c.id === id)
        if (!existing) throw ErrorHandler.createError("NOT_FOUND", "Course not found")
        await new Promise((resolve) => setTimeout(resolve, 300))
        set((state) => ({ courses: state.courses.map((c) => (c.id === id ? { ...c, ...updates } : c)) }))
      } catch (error) {
        console.error("Error updating course:", error)
        throw error
      }
    },

    // Export functions implementation
    exportAuditLogs: async (filters) => {
      try {
        await new Promise((resolve) => setTimeout(resolve, 1000))

        // Mock audit logs data
        const auditLogs = [
          {
            timestamp: new Date("2024-02-15T10:30:00"),
            user: "John Admin",
            action: "User Created",
            resource: "Student Account",
            details: "Created student account for Sarah Johnson",
            ipAddress: "192.168.1.100",
            status: "success",
          },
          // Add more mock data as needed
        ]

        // Convert to CSV format
        const headers = ["Timestamp", "User", "Action", "Resource", "Details", "IP Address", "Status"]
        const csvContent = [
          headers.join(","),
          ...auditLogs.map((log) =>
            [
              log.timestamp.toISOString(),
              log.user,
              log.action,
              log.resource,
              `"${log.details}"`,
              log.ipAddress,
              log.status,
            ].join(","),
          ),
        ].join("\n")

        return csvContent
      } catch (error) {
        console.error("Error exporting audit logs:", error)
        throw error
      }
    },

    exportFinanceReport: async (academicYear, reportType) => {
      try {
        await new Promise((resolve) => setTimeout(resolve, 1000))

        const monthlyData = [
          { month: "Apr", collected: 2400000, pending: 400000 },
          { month: "May", collected: 2200000, pending: 600000 },
          // Add more data
        ]

        const headers = ["Month", "Collected Amount", "Pending Amount", "Collection Rate"]
        const csvContent = [
          headers.join(","),
          ...monthlyData.map((data) =>
            [
              data.month,
              data.collected,
              data.pending,
              `${Math.round((data.collected / (data.collected + data.pending)) * 100)}%`,
            ].join(","),
          ),
        ].join("\n")

        return csvContent
      } catch (error) {
        console.error("Error exporting finance report:", error)
        throw error
      }
    },

    exportLibraryReport: async (reportPeriod) => {
      try {
        await new Promise((resolve) => setTimeout(resolve, 1000))

        const reportData = [
          { category: "Computer Science", totalBooks: 450, issued: 120, available: 330 },
          { category: "Mathematics", totalBooks: 280, issued: 80, available: 200 },
          // Add more data
        ]

        const headers = ["Category", "Total Books", "Issued", "Available", "Utilization Rate"]
        const csvContent = [
          headers.join(","),
          ...reportData.map((data) =>
            [
              data.category,
              data.totalBooks,
              data.issued,
              data.available,
              `${Math.round((data.issued / data.totalBooks) * 100)}%`,
            ].join(","),
          ),
        ].join("\n")

        return csvContent
      } catch (error) {
        console.error("Error exporting library report:", error)
        throw error
      }
    },
  })),
)

function calculateGrade(marks: number, maxMarks: number): string {
  const percentage = (marks / maxMarks) * 100
  if (percentage >= 90) return "A+"
  if (percentage >= 80) return "A"
  if (percentage >= 70) return "B+"
  if (percentage >= 60) return "B"
  if (percentage >= 55) return "C+"
  if (percentage >= 50) return "C"
  return "F"
}
