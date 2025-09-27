"use client"

import React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { useAuth } from "@/components/auth/auth-provider"
import { hasPermission, PERMISSIONS } from "@/lib/auth"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  BookOpen,
  Users,
  GraduationCap,
  DollarSign,
  Building,
  Library,
  UserCheck,
  Calendar,
  Briefcase,
  Bus,
  Bell,
  Home,
  FileText,
  Award,
} from "lucide-react"

interface NavItem {
  title: string
  href: string
  icon: React.ComponentType<{ className?: string }>
  permission?: string
  children?: NavItem[]
}

const navigationItems: NavItem[] = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: Home,
  },
  {
    title: "User Management",
    href: "/users",
    icon: Users,
    permission: PERMISSIONS.VIEW_USERS,
    children: [
      { title: "All Users", href: "/users", icon: Users, permission: PERMISSIONS.VIEW_USERS },
      { title: "Roles & Permissions", href: "/users/roles", icon: UserCheck, permission: PERMISSIONS.MANAGE_USERS },
      { title: "Audit Logs", href: "/users/audit", icon: FileText, permission: PERMISSIONS.MANAGE_USERS },
    ],
  },
  {
    title: "Students",
    href: "/students",
    icon: GraduationCap,
    permission: PERMISSIONS.VIEW_STUDENTS,
    children: [
      { title: "All Students", href: "/students", icon: GraduationCap, permission: PERMISSIONS.VIEW_STUDENTS },
      { title: "Admissions", href: "/students/admissions", icon: FileText, permission: PERMISSIONS.MANAGE_STUDENTS },
      { title: "Attendance", href: "/students/attendance", icon: Calendar, permission: PERMISSIONS.VIEW_ATTENDANCE },
    ],
  },
  {
    title: "Academics",
    href: "/academics",
    icon: BookOpen,
    permission: PERMISSIONS.VIEW_COURSES,
    children: [
      { title: "Courses", href: "/academics/courses", icon: BookOpen, permission: PERMISSIONS.VIEW_COURSES },
      { title: "Timetable", href: "/academics/timetable", icon: Calendar, permission: PERMISSIONS.VIEW_COURSES },
      { title: "Materials", href: "/academics/materials", icon: FileText, permission: PERMISSIONS.VIEW_COURSES },
    ],
  },
  {
    title: "Examinations",
    href: "/exams",
    icon: Award,
    permission: PERMISSIONS.VIEW_EXAMS,
    children: [
      { title: "Exam Schedule", href: "/exams/schedule", icon: Calendar, permission: PERMISSIONS.SCHEDULE_EXAMS },
      { title: "Results", href: "/exams/results", icon: Award, permission: PERMISSIONS.VIEW_EXAMS },
      { title: "Hall Tickets", href: "/exams/hall-tickets", icon: FileText, permission: PERMISSIONS.VIEW_EXAMS },
    ],
  },
  {
    title: "Finance",
    href: "/finance",
    icon: DollarSign,
    permission: PERMISSIONS.VIEW_FEES,
    children: [
      { title: "Fee Management", href: "/finance/fees", icon: DollarSign, permission: PERMISSIONS.VIEW_FEES },
      { title: "Payments", href: "/finance/payments", icon: DollarSign, permission: PERMISSIONS.PROCESS_PAYMENTS },
      { title: "Reports", href: "/finance/reports", icon: FileText, permission: PERMISSIONS.VIEW_FEES },
      { title: "Scholarships", href: "/finance/scholarships", icon: Award, permission: PERMISSIONS.VIEW_FEES },
    ],
  },
  {
    title: "Hostel",
    href: "/hostel",
    icon: Building,
    permission: PERMISSIONS.VIEW_HOSTEL,
    children: [
      { title: "Room Management", href: "/hostel/rooms", icon: Building, permission: PERMISSIONS.VIEW_HOSTEL },
      { title: "Mess Management", href: "/hostel/mess", icon: FileText, permission: PERMISSIONS.MANAGE_HOSTEL },
      { title: "Grievances", href: "/hostel/grievances", icon: Bell, permission: PERMISSIONS.VIEW_HOSTEL },
    ],
  },
  {
    title: "Library",
    href: "/library",
    icon: Library,
    permission: PERMISSIONS.VIEW_LIBRARY,
    children: [
      { title: "Book Catalog", href: "/library/books", icon: Library, permission: PERMISSIONS.VIEW_LIBRARY },
      { title: "Issue/Return", href: "/library/issue", icon: FileText, permission: PERMISSIONS.MANAGE_LIBRARY },
      { title: "Digital Resources", href: "/library/digital", icon: BookOpen, permission: PERMISSIONS.VIEW_LIBRARY },
    ],
  },
  {
    title: "HR Management",
    href: "/hr",
    icon: UserCheck,
    permission: PERMISSIONS.VIEW_HR,
    children: [
      { title: "Employees", href: "/hr/employees", icon: Users, permission: PERMISSIONS.VIEW_HR },
      { title: "Payroll", href: "/hr/payroll", icon: DollarSign, permission: PERMISSIONS.MANAGE_HR },
      { title: "Leave Management", href: "/hr/leave", icon: Calendar, permission: PERMISSIONS.VIEW_HR },
      { title: "Attendance", href: "/hr/attendance", icon: Calendar, permission: PERMISSIONS.VIEW_HR },
    ],
  },
  {
    title: "Placements",
    href: "/placements",
    icon: Briefcase,
    permission: PERMISSIONS.VIEW_PLACEMENTS,
    children: [
      { title: "Job Postings", href: "/placements/jobs", icon: Briefcase, permission: PERMISSIONS.VIEW_PLACEMENTS },
      { title: "Companies", href: "/placements/companies", icon: Building, permission: PERMISSIONS.MANAGE_PLACEMENTS },
      {
        title: "Applications",
        href: "/placements/applications",
        icon: FileText,
        permission: PERMISSIONS.VIEW_PLACEMENTS,
      },
    ],
  },
  {
    title: "Transport",
    href: "/transport",
    icon: Bus,
    permission: PERMISSIONS.VIEW_TRANSPORT,
    children: [
      { title: "Routes", href: "/transport/routes", icon: Bus, permission: PERMISSIONS.VIEW_TRANSPORT },
      {
        title: "Student Allocation",
        href: "/transport/allocation",
        icon: Users,
        permission: PERMISSIONS.MANAGE_TRANSPORT,
      },
      { title: "Fee Collection", href: "/transport/fees", icon: DollarSign, permission: PERMISSIONS.VIEW_TRANSPORT },
    ],
  },
  {
    title: "Communication",
    href: "/communication",
    icon: Bell,
    permission: PERMISSIONS.VIEW_USERS,
    children: [
      { title: "Notifications", href: "/communication/notifications", icon: Bell, permission: PERMISSIONS.VIEW_USERS },
      {
        title: "Announcements",
        href: "/communication/announcements",
        icon: FileText,
        permission: PERMISSIONS.MANAGE_USERS,
      },
    ],
  },
]

export function Sidebar() {
  const pathname = usePathname()
  const { user } = useAuth()

  const filteredNavItems = navigationItems.filter((item) => {
    if (!item.permission) return true
    return user && hasPermission(user.role, item.permission)
  })

  return (
    <div className="flex h-full w-64 flex-col bg-sidebar border-r border-sidebar-border">
      <div className="flex h-16 items-center border-b border-sidebar-border px-6">
        <div className="flex items-center gap-2">
          <GraduationCap className="h-8 w-8 text-sidebar-primary" />
          <div className="flex flex-col">
            <span className="text-lg font-bold text-sidebar-foreground">College ERP</span>
            <span className="text-xs text-sidebar-foreground/60">Management System</span>
          </div>
        </div>
      </div>

      <ScrollArea className="flex-1 px-3 py-4">
        <nav className="space-y-2">
          {filteredNavItems.map((item) => (
            <NavItemComponent key={item.href} item={item} pathname={pathname} userRole={user?.role} />
          ))}
        </nav>
      </ScrollArea>

      <div className="border-t border-sidebar-border p-4">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-full bg-sidebar-primary flex items-center justify-center">
            <span className="text-sm font-medium text-sidebar-primary-foreground">{user?.name?.charAt(0) || "U"}</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-sidebar-foreground truncate">{user?.name || "User"}</p>
            <p className="text-xs text-sidebar-foreground/60 capitalize">{user?.role || "Role"}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

function NavItemComponent({
  item,
  pathname,
  userRole,
}: {
  item: NavItem
  pathname: string
  userRole?: string
}) {
  const [isExpanded, setIsExpanded] = React.useState(false)
  const hasChildren = item.children && item.children.length > 0
  const isActive = pathname === item.href || pathname.startsWith(item.href + "/")

  // Filter children based on permissions
  const filteredChildren = item.children?.filter((child) => {
    if (!child.permission) return true
    return userRole && hasPermission(userRole as any, child.permission)
  })

  React.useEffect(() => {
    if (isActive && hasChildren) {
      setIsExpanded(true)
    }
  }, [isActive, hasChildren])

  if (hasChildren && filteredChildren && filteredChildren.length > 0) {
    return (
      <div>
        <Button
          variant="ghost"
          className={cn(
            "w-full justify-start gap-3 h-10 px-3",
            isActive && "bg-sidebar-accent text-sidebar-accent-foreground",
          )}
          onClick={() => setIsExpanded(!isExpanded)}
        >
          <item.icon className="h-4 w-4" />
          <span className="flex-1 text-left">{item.title}</span>
          <span className={cn("transition-transform", isExpanded && "rotate-90")}>▶</span>
        </Button>
        {isExpanded && (
          <div className="ml-6 mt-1 space-y-1">
            {filteredChildren.map((child) => (
              <Link key={child.href} href={child.href}>
                <Button
                  variant="ghost"
                  className={cn(
                    "w-full justify-start gap-3 h-9 px-3 text-sm",
                    pathname === child.href && "bg-sidebar-accent text-sidebar-accent-foreground",
                  )}
                >
                  <child.icon className="h-3 w-3" />
                  {child.title}
                </Button>
              </Link>
            ))}
          </div>
        )}
      </div>
    )
  }

  return (
    <Link href={item.href}>
      <Button
        variant="ghost"
        className={cn(
          "w-full justify-start gap-3 h-10 px-3",
          isActive && "bg-sidebar-accent text-sidebar-accent-foreground",
        )}
      >
        <item.icon className="h-4 w-4" />
        {item.title}
      </Button>
    </Link>
  )
}
