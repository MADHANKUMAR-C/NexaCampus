"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { ChefHat, Plus, Edit, Trash2, Calendar, Users, DollarSign } from "lucide-react"

export default function MessManagementPage() {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split("T")[0])

  const messMenu = [
    {
      id: "1",
      date: "2024-02-15",
      day: "Monday",
      breakfast: "Idli, Sambar, Chutney, Tea/Coffee",
      lunch: "Rice, Dal, Vegetable Curry, Chapati, Pickle",
      snacks: "Tea, Biscuits",
      dinner: "Rice, Sambar, Dry Vegetable, Chapati, Curd",
      specialItems: ["Fresh Fruit"],
    },
    {
      id: "2",
      date: "2024-02-16",
      day: "Tuesday",
      breakfast: "Poha, Tea/Coffee",
      lunch: "Rice, Rajma, Mixed Vegetable, Chapati, Salad",
      snacks: "Coffee, Namkeen",
      dinner: "Rice, Dal Fry, Aloo Gobi, Chapati, Buttermilk",
      specialItems: ["Ice Cream"],
    },
    {
      id: "3",
      date: "2024-02-17",
      day: "Wednesday",
      breakfast: "Upma, Chutney, Tea/Coffee",
      lunch: "Rice, Chole, Bhindi, Chapati, Pickle",
      snacks: "Tea, Samosa",
      dinner: "Rice, Moong Dal, Cauliflower, Chapati, Curd",
      specialItems: [],
    },
  ]

  const messStats = {
    totalStudents: 450,
    dailyMeals: 1350, // 450 * 3 meals
    monthlyExpense: 675000, // 450 * 1500 per month
    avgCostPerMeal: 50,
  }

  const complaints = [
    {
      id: "1",
      student: "Alice Johnson",
      date: "2024-02-14",
      type: "Food Quality",
      description: "The dal was too salty during lunch",
      status: "resolved",
      priority: "medium",
    },
    {
      id: "2",
      student: "Bob Smith",
      date: "2024-02-13",
      type: "Service",
      description: "Long waiting time during dinner",
      status: "pending",
      priority: "low",
    },
    {
      id: "3",
      student: "Carol Davis",
      date: "2024-02-12",
      type: "Hygiene",
      description: "Unclean plates in the dining hall",
      status: "in_progress",
      priority: "high",
    },
  ]

  const getStatusColor = (status: string) => {
    const colors = {
      resolved: "bg-green-100 text-green-800",
      pending: "bg-yellow-100 text-yellow-800",
      in_progress: "bg-blue-100 text-blue-800",
    }
    return colors[status as keyof typeof colors] || "bg-gray-100 text-gray-800"
  }

  const getPriorityColor = (priority: string) => {
    const colors = {
      high: "bg-red-100 text-red-800",
      medium: "bg-yellow-100 text-yellow-800",
      low: "bg-green-100 text-green-800",
    }
    return colors[priority as keyof typeof colors] || "bg-gray-100 text-gray-800"
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Mess Management</h1>
            <p className="text-muted-foreground mt-1">Manage hostel mess operations and menu planning.</p>
          </div>
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Add Menu Item
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-2">
                <Users className="h-8 w-8 text-blue-600" />
                <div>
                  <div className="text-2xl font-bold text-blue-600">{messStats.totalStudents}</div>
                  <p className="text-xs text-muted-foreground">Total Students</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-2">
                <ChefHat className="h-8 w-8 text-green-600" />
                <div>
                  <div className="text-2xl font-bold text-green-600">{messStats.dailyMeals}</div>
                  <p className="text-xs text-muted-foreground">Daily Meals</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-2">
                <DollarSign className="h-8 w-8 text-purple-600" />
                <div>
                  <div className="text-2xl font-bold text-purple-600">
                    ₹{(messStats.monthlyExpense / 100000).toFixed(1)}L
                  </div>
                  <p className="text-xs text-muted-foreground">Monthly Expense</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-2">
                <Calendar className="h-8 w-8 text-orange-600" />
                <div>
                  <div className="text-2xl font-bold text-orange-600">₹{messStats.avgCostPerMeal}</div>
                  <p className="text-xs text-muted-foreground">Cost Per Meal</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Menu Planning Form */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ChefHat className="h-5 w-5" />
                Plan Menu
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="menu-date">Date</Label>
                <Input
                  id="menu-date"
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="breakfast">Breakfast</Label>
                <Textarea id="breakfast" placeholder="Enter breakfast menu items..." />
              </div>

              <div className="space-y-2">
                <Label htmlFor="lunch">Lunch</Label>
                <Textarea id="lunch" placeholder="Enter lunch menu items..." />
              </div>

              <div className="space-y-2">
                <Label htmlFor="snacks">Snacks</Label>
                <Textarea id="snacks" placeholder="Enter snacks menu items..." />
              </div>

              <div className="space-y-2">
                <Label htmlFor="dinner">Dinner</Label>
                <Textarea id="dinner" placeholder="Enter dinner menu items..." />
              </div>

              <div className="space-y-2">
                <Label htmlFor="special">Special Items</Label>
                <Input id="special" placeholder="Any special items for the day..." />
              </div>

              <Button className="w-full">Save Menu</Button>
            </CardContent>
          </Card>

          {/* Weekly Menu */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Weekly Menu
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {messMenu.map((menu) => (
                    <div key={menu.id} className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <h3 className="font-semibold">{menu.day}</h3>
                          <p className="text-sm text-muted-foreground">{menu.date}</p>
                        </div>
                        <div className="flex gap-1">
                          <Button variant="outline" size="sm">
                            <Edit className="h-3 w-3" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                        <div>
                          <p className="font-medium text-orange-600">Breakfast:</p>
                          <p className="text-muted-foreground">{menu.breakfast}</p>
                        </div>
                        <div>
                          <p className="font-medium text-green-600">Lunch:</p>
                          <p className="text-muted-foreground">{menu.lunch}</p>
                        </div>
                        <div>
                          <p className="font-medium text-blue-600">Snacks:</p>
                          <p className="text-muted-foreground">{menu.snacks}</p>
                        </div>
                        <div>
                          <p className="font-medium text-purple-600">Dinner:</p>
                          <p className="text-muted-foreground">{menu.dinner}</p>
                        </div>
                      </div>

                      {menu.specialItems.length > 0 && (
                        <div className="mt-3">
                          <p className="font-medium text-red-600">Special Items:</p>
                          <div className="flex gap-2 mt-1">
                            {menu.specialItems.map((item, index) => (
                              <Badge key={index} variant="secondary">
                                {item}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Complaints & Feedback */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Complaints & Feedback</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Priority</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {complaints.map((complaint) => (
                  <TableRow key={complaint.id}>
                    <TableCell className="font-medium">{complaint.student}</TableCell>
                    <TableCell>{complaint.date}</TableCell>
                    <TableCell>{complaint.type}</TableCell>
                    <TableCell className="max-w-xs truncate">{complaint.description}</TableCell>
                    <TableCell>
                      <Badge variant="secondary" className={getPriorityColor(complaint.priority)}>
                        {complaint.priority}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary" className={getStatusColor(complaint.status)}>
                        {complaint.status.replace("_", " ")}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-1">
                        <Button variant="outline" size="sm">
                          <Edit className="h-3 w-3" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
