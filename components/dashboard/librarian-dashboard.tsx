"use client"
import { useAuth } from "@/components/auth/auth-provider"
import { mockLibrarianStats, mockRecentTransactions, mockOverdueBooks } from "@/lib/mock-data"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { BookOpen, Users, Clock, Plus, FileText, AlertCircle } from "lucide-react"

export function LibrarianDashboard() {
  const { user } = useAuth()

  const getWelcomeMessage = () => {
    const hour = new Date().getHours()
    const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening"
    return `${greeting}, ${user?.name}!`
  }

  const librarianStats = mockLibrarianStats
  const recentTransactions = mockRecentTransactions
  const overdueBooks = mockOverdueBooks

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">{getWelcomeMessage()}</h1>
          <p className="text-muted-foreground mt-1">Manage library resources and student book transactions.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2 bg-transparent">
            <BookOpen className="h-4 w-4" />
            Issue Book
          </Button>
          <Button variant="outline" className="gap-2 bg-transparent">
            <Users className="h-4 w-4" />
            Return Book
          </Button>
        </div>
      </div>

      {/* Librarian Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {librarianStats.map((stat, index) => {
          const IconComponent = {
            BookOpen: BookOpen,
            Users: Users,
            Clock: Clock,
            Plus: Plus,
          }[stat.icon as string]

          return (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                    <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
                  </div>
                  {IconComponent && <IconComponent className={`h-8 w-8 ${stat.color}`} />}
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Transactions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5" />
              Recent Transactions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentTransactions.map((transaction, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <div>
                    <p className="font-medium">{transaction.student}</p>
                    <p className="text-sm text-muted-foreground">
                      {transaction.book} • {transaction.time}
                    </p>
                  </div>
                  <Badge variant={transaction.action === "issued" ? "default" : "secondary"}>
                    {transaction.action}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Overdue Books */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertCircle className="h-5 w-5" />
              Overdue Books
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {overdueBooks.map((overdue, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <div>
                    <p className="font-medium">{overdue.student}</p>
                    <p className="text-sm text-muted-foreground">
                      {overdue.book} • Due: {overdue.dueDate}
                    </p>
                  </div>
                  <Badge variant="destructive">{overdue.fine}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Library Management</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              {
                label: "Issue Book",
                icon: BookOpen,
                href: "/library/issue",
                color: "bg-blue-50 hover:bg-blue-100 text-blue-700",
              },
              {
                label: "Return Book",
                icon: Users,
                href: "/library/return",
                color: "bg-green-50 hover:bg-green-100 text-green-700",
              },
              {
                label: "Add New Book",
                icon: Plus,
                href: "/library/books/new",
                color: "bg-purple-50 hover:bg-purple-100 text-purple-700",
              },
              {
                label: "Generate Report",
                icon: FileText,
                href: "/library/reports",
                color: "bg-orange-50 hover:bg-orange-100 text-orange-700",
              },
            ].map((action, index) => (
              <Button key={index} variant="outline" className={`h-20 flex-col gap-2 ${action.color}`}>
                {action.icon && <action.icon className="h-6 w-6" />}
                <span className="text-sm">{action.label}</span>
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
