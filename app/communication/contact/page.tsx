"use client"

import type React from "react"

import { useState } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Mail, Phone, User, Send, MessageSquare } from "lucide-react"

export default function ContactTeacherPage() {
  const [selectedTeacher, setSelectedTeacher] = useState("")
  const [message, setMessage] = useState("")
  const [subject, setSubject] = useState("")

  const teachers = [
    {
      id: "1",
      name: "Dr. Sarah Johnson",
      department: "Computer Science",
      subject: "Data Structures",
      email: "sarah.johnson@college.edu",
      phone: "+91 98765 43210",
      availability: "Mon-Fri 10:00-16:00",
      status: "available",
    },
    {
      id: "2",
      name: "Prof. Michael Brown",
      department: "Computer Science",
      subject: "Database Systems",
      email: "michael.brown@college.edu",
      phone: "+91 98765 43211",
      availability: "Mon-Wed-Fri 14:00-17:00",
      status: "busy",
    },
    {
      id: "3",
      name: "Dr. Emily Davis",
      department: "Mathematics",
      subject: "Discrete Mathematics",
      email: "emily.davis@college.edu",
      phone: "+91 98765 43212",
      availability: "Tue-Thu 09:00-15:00",
      status: "available",
    },
  ]

  const recentMessages = [
    {
      id: "1",
      teacher: "Dr. Sarah Johnson",
      subject: "Assignment Clarification",
      date: "2024-02-15",
      status: "replied",
    },
    {
      id: "2",
      teacher: "Prof. Michael Brown",
      subject: "Project Guidelines",
      date: "2024-02-12",
      status: "pending",
    },
  ]

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle message sending
    console.log("Sending message:", { selectedTeacher, subject, message })
    // Reset form
    setSelectedTeacher("")
    setSubject("")
    setMessage("")
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "available":
        return "bg-green-100 text-green-800"
      case "busy":
        return "bg-red-100 text-red-800"
      case "replied":
        return "bg-blue-100 text-blue-800"
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Contact Teacher</h1>
            <p className="text-muted-foreground mt-1">Send messages and communicate with your child's teachers.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Send Message Form */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Send className="h-5 w-5" />
                Send Message
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSendMessage} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="teacher">Select Teacher *</Label>
                  <Select value={selectedTeacher} onValueChange={setSelectedTeacher}>
                    <SelectTrigger>
                      <SelectValue placeholder="Choose a teacher" />
                    </SelectTrigger>
                    <SelectContent>
                      {teachers.map((teacher) => (
                        <SelectItem key={teacher.id} value={teacher.id}>
                          {teacher.name} - {teacher.subject}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="subject">Subject *</Label>
                  <Input
                    id="subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Enter message subject"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Message *</Label>
                  <Textarea
                    id="message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Type your message here..."
                    rows={6}
                    required
                  />
                </div>

                <Button type="submit" className="w-full gap-2">
                  <Send className="h-4 w-4" />
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Teacher Directory */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5" />
                Teacher Directory
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {teachers.map((teacher) => (
                  <div key={teacher.id} className="p-4 border rounded-lg space-y-2">
                    <div className="flex items-center justify-between">
                      <h3 className="font-medium">{teacher.name}</h3>
                      <Badge variant="secondary" className={getStatusColor(teacher.status)}>
                        {teacher.status}
                      </Badge>
                    </div>

                    <p className="text-sm text-muted-foreground">
                      {teacher.department} • {teacher.subject}
                    </p>

                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-sm">
                        <Mail className="h-4 w-4" />
                        {teacher.email}
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Phone className="h-4 w-4" />
                        {teacher.phone}
                      </div>
                    </div>

                    <p className="text-sm text-muted-foreground">Available: {teacher.availability}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Messages */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageSquare className="h-5 w-5" />
              Recent Messages
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentMessages.map((msg) => (
                <div key={msg.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <div>
                    <p className="font-medium">{msg.subject}</p>
                    <p className="text-sm text-muted-foreground">
                      To: {msg.teacher} • {msg.date}
                    </p>
                  </div>
                  <Badge variant="secondary" className={getStatusColor(msg.status)}>
                    {msg.status}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
