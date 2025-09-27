"use client"
import { useAuth } from "@/components/auth/auth-provider"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { DollarSign, Users, FileText, TrendingUp, AlertCircle, CreditCard } from "lucide-react"

export function AccountsOfficerDashboard() {
  const { user } = useAuth()

  const getWelcomeMessage = () => {
    const hour = new Date().getHours()
    const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening"
    return `${greeting}, ${user?.name}!`
  }

  const accountsStats = [
    { title: "Total Revenue", value: "₹2.5M", icon: DollarSign, color: "text-green-600" },
    { title: "Pending Dues", value: "₹125K", icon: AlertCircle, color: "text-red-600" },
    { title: "Payments Today", value: "45", icon: CreditCard, color: "text-blue-600" },
    { title: "Fee Collection", value: "92%", icon: TrendingUp, color: "text-purple-600" },
  ]

  const recentPayments = [
    { student: "John Doe", amount: "₹25,000", type: "Semester Fee", status: "completed", time: "2 hours ago" },
    { student: "Jane Smith", amount: "₹15,000", type: "Hostel Fee", status: "completed", time: "1 hour ago" },
    { student: "Mike Johnson", amount: "₹5,000", type: "Library Fine", status: "pending", time: "30 minutes ago" },
  ]

  const pendingDues = [
    { student: "Alex Wilson", amount: "₹30,000", type: "Semester Fee", dueDate: "Feb 20, 2024" },
    { student: "Sarah Davis", amount: "₹20,000", type: "Hostel Fee", dueDate: "Feb 18, 2024" },
    { student: "Tom Brown", amount: "₹10,000", type: "Lab Fee", dueDate: "Feb 25, 2024" },
  ]

  const quickActions = [
    {
      label: "Record Payment",
      icon: DollarSign,
      href: "/finance/payments",
      color: "bg-green-50 hover:bg-green-100 text-green-700",
    },
    {
      label: "Generate Receipt",
      icon: FileText,
      href: "/finance/receipts",
      color: "bg-blue-50 hover:bg-blue-100 text-blue-700",
    },
    {
      label: "Fee Structure",
      icon: Users,
      href: "/finance/fees",
      color: "bg-purple-50 hover:bg-purple-100 text-purple-700",
    },
    {
      label: "Financial Report",
      icon: TrendingUp,
      href: "/finance/reports",
      color: "bg-orange-50 hover:bg-orange-100 text-orange-700",
    },
  ]

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">{getWelcomeMessage()}</h1>
          <p className="text-muted-foreground mt-1">Manage financial operations and fee collections.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2 bg-transparent">
            <DollarSign className="h-4 w-4" />
            Record Payment
          </Button>
          <Button variant="outline" className="gap-2 bg-transparent">
            <FileText className="h-4 w-4" />
            Generate Report
          </Button>
        </div>
      </div>

      {/* Accounts Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {accountsStats.map((stat, index) => (
          <Card key={index}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                  <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
                </div>
                <stat.icon className={`h-8 w-8 ${stat.color}`} />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Payments */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CreditCard className="h-5 w-5" />
              Recent Payments
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentPayments.map((payment, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <div>
                    <p className="font-medium">{payment.student}</p>
                    <p className="text-sm text-muted-foreground">
                      {payment.type} • {payment.time}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold">{payment.amount}</p>
                    <Badge variant={payment.status === "completed" ? "default" : "secondary"}>{payment.status}</Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Pending Dues */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertCircle className="h-5 w-5" />
              Pending Dues
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {pendingDues.map((due, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <div>
                    <p className="font-medium">{due.student}</p>
                    <p className="text-sm text-muted-foreground">
                      {due.type} • Due: {due.dueDate}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-red-600">{due.amount}</p>
                    <Badge variant="destructive">Overdue</Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Financial Management</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {quickActions.map((action, index) => (
              <Button key={index} variant="outline" className={`h-20 flex-col gap-2 ${action.color}`}>
                <action.icon className="h-6 w-6" />
                <span className="text-sm">{action.label}</span>
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
