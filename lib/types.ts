export interface User {
  id: string
  email: string
  name: string
  role: UserRole
  avatar?: string
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}

export type UserRole =
  | "admin"
  | "principal"
  | "hod"
  | "faculty"
  | "student"
  | "parent"
  | "staff"
  | "librarian"
  | "warden"
  | "accounts"
  | "placement"
  | "transport"
  | "exam_cell"

export interface Student {
  id: string
  userId: string
  rollNumber: string
  admissionNumber: string
  department: Department
  semester: number
  year: number
  batch: string
  personalInfo: PersonalInfo
  academicInfo: AcademicInfo
  financialInfo: FinancialInfo
  hostelInfo?: HostelInfo
  transportInfo?: TransportInfo
}

export interface Faculty {
  id: string
  userId: string
  employeeId: string
  department: Department
  designation: string
  qualification: string
  experience: number
  subjects: Subject[]
  salary: number
}

export interface Course {
  id: string
  code: string
  name: string
  department: Department
  semester: number
  credits: number
  type: "theory" | "practical" | "project"
  syllabus?: string
  materials: CourseMaterial[]
}

export interface Subject {
  id: string
  courseId: string
  facultyId: string
  semester: number
  academicYear: string
  timetable: TimeSlot[]
}

export interface Exam {
  id: string
  name: string
  type: "internal" | "semester" | "practical"
  subjectId: string
  date: Date
  duration: number
  maxMarks: number
  venue: string
  status: "scheduled" | "ongoing" | "completed" | "cancelled"
}

export interface Fee {
  id: string
  studentId: string
  type: "tuition" | "hostel" | "transport" | "library" | "exam" | "other"
  amount: number
  dueDate: Date
  status: "pending" | "paid" | "overdue" | "waived"
  paymentDate?: Date
  receiptNumber?: string
}

export interface FeeStructure {
  id: string
  academicYear: string
  department: Department
  semester: number
  tuitionFee: number
  hostelFee: number
  transportFee: number
  libraryFee: number
  examFee: number
  miscellaneousFee: number
  totalFee: number
  lastUpdated: Date
}

export interface Payment {
  id: string
  studentId: string
  feeId: string
  amount: number
  paymentMethod: "cash" | "card" | "upi" | "netbanking" | "cheque"
  transactionId?: string
  receiptNumber: string
  paymentDate: Date
  processedBy: string
  status: "success" | "pending" | "failed"
  remarks?: string
}

export interface FinancialReport {
  id: string
  title: string
  type: "collection" | "outstanding" | "scholarship" | "department" | "monthly"
  generatedDate: Date
  generatedBy: string
  data: any
  filters: ReportFilters
}

export interface ReportFilters {
  dateRange: {
    from: Date
    to: Date
  }
  department?: Department
  semester?: number
  feeType?: string
  paymentStatus?: string
}

export interface ScholarshipProgram {
  id: string
  name: string
  provider: string
  type: "merit" | "need" | "sports" | "minority" | "government"
  amount: number
  eligibilityCriteria: string[]
  applicationDeadline: Date
  maxRecipients: number
  currentRecipients: number
  isActive: boolean
}

export interface ScholarshipApplication {
  id: string
  scholarshipId: string
  studentId: string
  applicationDate: Date
  status: "pending" | "approved" | "rejected" | "waitlisted"
  documents: string[]
  reviewedBy?: string
  reviewDate?: Date
  remarks?: string
}

export interface FinancialDashboardStats {
  totalCollection: number
  pendingAmount: number
  scholarshipsDisbursed: number
  totalStudentsWithDues: number
  collectionRate: number
  monthlyCollection: number[]
  departmentWiseCollection: Record<Department, number>
}

export interface Concession {
  id: string
  studentId: string
  type: "economic" | "merit" | "sports" | "staff" | "other"
  percentage: number
  amount: number
  approvedBy: string
  approvalDate: Date
  validUntil: Date
  reason: string
}

export interface FinancialTransaction {
  id: string
  type: "income" | "expense"
  category: string
  amount: number
  description: string
  date: Date
  processedBy: string
  attachments?: string[]
}

export interface HostelBlock {
  id: string
  name: string
  totalRooms: number
  occupiedRooms: number
  warden: string
  facilities: string[]
  messCapacity: number
}

export interface HostelRoom {
  id: string
  blockId: string
  roomNumber: string
  capacity: number
  occupancy: number
  type: "single" | "double" | "triple"
  facilities: string[]
  students: string[]
  monthlyRent: number
  status: "available" | "occupied" | "maintenance"
}

export interface HostelApplication {
  id: string
  studentId: string
  preferredBlock: string
  roomType: "single" | "double" | "triple"
  applicationDate: Date
  status: "pending" | "approved" | "rejected" | "waitlisted"
  allottedRoomId?: string
  remarks?: string
}

export interface MessMenu {
  id: string
  day: "monday" | "tuesday" | "wednesday" | "thursday" | "friday" | "saturday" | "sunday"
  breakfast: string[]
  lunch: string[]
  snacks: string[]
  dinner: string[]
  lastUpdated: Date
}

export interface LibraryBook {
  id: string
  isbn: string
  title: string
  author: string
  publisher: string
  category: string
  totalCopies: number
  availableCopies: number
  location: string
  publicationYear: number
  price: number
  language: string
  description?: string
}

export interface BookIssue {
  id: string
  bookId: string
  studentId: string
  issueDate: Date
  dueDate: Date
  returnDate?: Date
  status: "issued" | "returned" | "overdue" | "lost"
  fineAmount: number
  renewalCount: number
}

export interface LibraryMember {
  id: string
  userId: string
  membershipType: "student" | "faculty" | "staff"
  membershipDate: Date
  maxBooksAllowed: number
  currentBooksIssued: number
  totalFine: number
  status: "active" | "suspended" | "expired"
}

export interface DigitalResource {
  id: string
  title: string
  type: "ebook" | "journal" | "research_paper" | "video" | "audio"
  url: string
  category: string
  accessLevel: "free" | "premium" | "restricted"
  uploadedBy: string
  uploadedDate: Date
  downloadCount: number
}

export interface HostelInfo {
  roomId: string
  block: string
  roomNumber: string
  messSubscription: boolean
  checkInDate: Date
}

export interface TransportInfo {
  routeId: string
  stopName: string
  pickupTime: string
  dropTime: string
  feeStatus: "paid" | "pending"
}

export interface AcademicInfo {
  cgpa: number
  totalCredits: number
  backlogs: number
  achievements: string[]
  projects: Project[]
}

export interface FinancialInfo {
  totalFees: number
  paidAmount: number
  pendingAmount: number
  scholarships: Scholarship[]
}

export interface PersonalInfo {
  firstName: string
  lastName: string
  dateOfBirth: Date
  gender: "male" | "female" | "other"
  bloodGroup: string
  phone: string
  address: Address
  parentInfo: ParentInfo
}

export interface Address {
  street: string
  city: string
  state: string
  pincode: string
  country: string
}

export interface ParentInfo {
  fatherName: string
  motherName: string
  guardianPhone: string
  guardianEmail: string
  occupation: string
  annualIncome: number
}

export interface Project {
  title: string
  description: string
  guide: string
  status: "ongoing" | "completed"
  marks?: number
}

export interface Scholarship {
  name: string
  amount: number
  provider: string
  academicYear: string
}

export interface CourseMaterial {
  id: string
  title: string
  type: "pdf" | "video" | "link" | "document"
  url: string
  uploadedBy: string
  uploadedAt: Date
}

export interface TimeSlot {
  day: "monday" | "tuesday" | "wednesday" | "thursday" | "friday" | "saturday"
  startTime: string
  endTime: string
  venue: string
}

export type Department =
  | "CSE"
  | "ECE"
  | "MECH"
  | "CIVIL"
  | "EEE"
  | "IT"
  | "CHEM"
  | "BIOTECH"
  | "HR"
  | "Admin"
  | "Accounts"
  | "Library"
  | "Hostel"

export interface DashboardStats {
  totalStudents: number
  totalFaculty: number
  totalCourses: number
  pendingFees: number
  upcomingExams: number
  libraryBooks: number
  hostelOccupancy: number
  placementOffers: number
}

export interface AttendanceData {
  id: string
  studentId: string
  subjectId: string
  subjectName: string
  date: Date
  status: "present" | "absent" | "late"
  markedBy: string
}

export interface AdmissionApplication {
  id: string
  applicationNumber: string
  studentName: string
  email: string
  phone: string
  department: Department
  status: "pending" | "approved" | "rejected" | "waitlisted"
  submittedDate: Date
  documents: string[]
  entranceScore: number
}

export interface AcademicYear {
  id: string
  year: string
  startDate: Date
  endDate: Date
  isActive: boolean
}

export interface Semester {
  id: string
  number: number
  name: string
  startDate: Date
  endDate: Date
  academicYearId: string
}

export interface CourseDetail extends Course {
  prerequisites: string[]
  outcomes: string[]
  faculty: Faculty[]
  enrolledStudents: number
  maxCapacity: number
}

export interface Timetable {
  id: string
  subjectId: string
  facultyId: string
  day: "monday" | "tuesday" | "wednesday" | "thursday" | "friday" | "saturday"
  startTime: string
  endTime: string
  venue: string
  type: "lecture" | "lab" | "tutorial"
  semester: number
  department: Department
}

export interface ExamSchedule {
  id: string
  examId: string
  subjectId: string
  date: Date
  startTime: string
  endTime: string
  venue: string
  invigilators: string[]
  instructions: string[]
}

export interface ExamResult {
  id: string
  examId: string
  studentId: string
  subjectId: string
  marksObtained: number
  maxMarks: number
  grade: string
  remarks?: string
  publishedDate?: Date
}

export interface GradeScale {
  grade: string
  minPercentage: number
  maxPercentage: number
  gradePoints: number
}

export interface Syllabus {
  id: string
  courseId: string
  units: SyllabusUnit[]
  references: string[]
  lastUpdated: Date
}

export interface SyllabusUnit {
  unitNumber: number
  title: string
  topics: string[]
  hours: number
}

export interface Assignment {
  id: string
  title: string
  description: string
  subjectId: string
  facultyId: string
  dueDate: Date
  maxMarks: number
  attachments: string[]
  submissions: AssignmentSubmission[]
}

export interface AssignmentSubmission {
  id: string
  assignmentId: string
  studentId: string
  submittedDate: Date
  attachments: string[]
  marks?: number
  feedback?: string
  status: "submitted" | "graded" | "late" | "missing"
}

export interface Placement {
  id: string
  companyName: string
  jobTitle: string
  package: number
  eligibilityCriteria: string
  applicationDeadline: Date
  interviewDate?: Date
  status: "open" | "closed" | "completed"
  applicants: string[]
}

export interface Employee {
  id: string
  userId: string
  employeeId: string
  department: Department | "HR" | "Admin" | "Accounts" | "Library" | "Hostel"
  designation: string
  joiningDate: Date
  salary: number
  qualification: string
  experience: number
  contactInfo: ContactInfo
  emergencyContact: EmergencyContact
  bankDetails: BankDetails
  status: "active" | "inactive" | "terminated"
}

export interface ContactInfo {
  phone: string
  alternatePhone?: string
  email: string
  address: Address
}

export interface EmergencyContact {
  name: string
  relationship: string
  phone: string
}

export interface BankDetails {
  accountNumber: string
  bankName: string
  ifscCode: string
  accountHolderName: string
}

export interface LeaveApplication {
  id: string
  employeeId: string
  leaveType: "casual" | "sick" | "earned" | "maternity" | "paternity" | "emergency"
  startDate: Date
  endDate: Date
  totalDays: number
  reason: string
  status: "pending" | "approved" | "rejected"
  appliedDate: Date
  approvedBy?: string
  approvalDate?: Date
  remarks?: string
}

export interface Payroll {
  id: string
  employeeId: string
  month: string
  year: number
  basicSalary: number
  allowances: number
  deductions: number
  netSalary: number
  paymentDate: Date
  status: "pending" | "paid" | "cancelled"
}

export interface PerformanceReview {
  id: string
  employeeId: string
  reviewPeriod: string
  reviewedBy: string
  reviewDate: Date
  ratings: {
    technical: number
    communication: number
    teamwork: number
    leadership: number
    punctuality: number
  }
  overallRating: number
  strengths: string[]
  areasForImprovement: string[]
  goals: string[]
  comments: string
}

export interface Company {
  id: string
  name: string
  industry: string
  website: string
  contactPerson: string
  contactEmail: string
  contactPhone: string
  address: Address
  description: string
  isActive: boolean
  registeredDate: Date
}

export interface JobPosting {
  id: string
  companyId: string
  title: string
  description: string
  requirements: string[]
  skills: string[]
  eligibleDepartments: Department[]
  minCGPA: number
  maxBacklogs: number
  packageOffered: number
  jobType: "full-time" | "internship" | "part-time"
  location: string
  applicationDeadline: Date
  interviewDate?: Date
  status: "open" | "closed" | "completed"
  totalApplications: number
}

export interface PlacementApplication {
  id: string
  jobId: string
  studentId: string
  applicationDate: Date
  status: "applied" | "shortlisted" | "interviewed" | "selected" | "rejected"
  resume: string
  coverLetter?: string
  interviewDate?: Date
  interviewFeedback?: string
  offerLetter?: string
  packageOffered?: number
}

export interface PlacementStats {
  totalStudents: number
  placedStudents: number
  placementPercentage: number
  averagePackage: number
  highestPackage: number
  totalCompanies: number
  activeJobPostings: number
  departmentWisePlacement: Record<Department, number>
}
