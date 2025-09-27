"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"
import { Plus, Shield, Edit, Trash2, Settings } from "lucide-react"

interface Role {
  id: string
  name: string
  description: string
  userCount: number
  permissions: string[]
  color: string
  isSystem: boolean
}

interface Permission {
  id: string
  name: string
  category: string
  description: string
}

export default function RolesPage() {
  const { toast } = useToast()
  const [roles, setRoles] = useState<Role[]>([
    {
      id: "1",
      name: "Admin",
      description: "Full system access and management",
      userCount: 3,
      permissions: ["all"],
      color: "bg-red-100 text-red-800",
      isSystem: true,
    },
    {
      id: "2",
      name: "Principal",
      description: "Institutional oversight and strategic decisions",
      userCount: 1,
      permissions: ["view_all", "manage_faculty", "view_reports", "manage_departments"],
      color: "bg-purple-100 text-purple-800",
      isSystem: true,
    },
    {
      id: "3",
      name: "Faculty",
      description: "Teaching and academic responsibilities",
      userCount: 45,
      permissions: ["view_students", "manage_courses", "view_attendance", "enter_marks"],
      color: "bg-green-100 text-green-800",
      isSystem: false,
    },
    {
      id: "4",
      name: "Student",
      description: "Student portal access",
      userCount: 1250,
      permissions: ["view_profile", "view_courses", "view_results", "view_attendance"],
      color: "bg-blue-100 text-blue-800",
      isSystem: true,
    },
  ])

  const [permissions] = useState<Permission[]>([
    {
      id: "view_users",
      name: "View Users",
      category: "User Management",
      description: "View user profiles and information",
    },
    {
      id: "manage_users",
      name: "Manage Users",
      category: "User Management",
      description: "Create, edit, and delete users",
    },
    { id: "view_students", name: "View Students", category: "Academic", description: "Access student information" },
    {
      id: "manage_students",
      name: "Manage Students",
      category: "Academic",
      description: "Add, edit, and remove students",
    },
    { id: "view_courses", name: "View Courses", category: "Academic", description: "View course information" },
    { id: "manage_courses", name: "Manage Courses", category: "Academic", description: "Create and modify courses" },
    { id: "view_attendance", name: "View Attendance", category: "Academic", description: "View attendance records" },
    { id: "mark_attendance", name: "Mark Attendance", category: "Academic", description: "Mark student attendance" },
    { id: "enter_marks", name: "Enter Marks", category: "Academic", description: "Enter exam marks and grades" },
    { id: "view_fees", name: "View Fees", category: "Finance", description: "View fee information" },
    { id: "process_payments", name: "Process Payments", category: "Finance", description: "Process fee payments" },
    { id: "view_reports", name: "View Reports", category: "Reports", description: "Access system reports" },
    { id: "generate_reports", name: "Generate Reports", category: "Reports", description: "Create custom reports" },
    {
      id: "manage_departments",
      name: "Manage Departments",
      category: "System",
      description: "Manage department information",
    },
    {
      id: "manage_system",
      name: "System Management",
      category: "System",
      description: "System configuration and settings",
    },
    { id: "view_profile", name: "View Profile", category: "Personal", description: "View own profile" },
    { id: "edit_profile", name: "Edit Profile", category: "Personal", description: "Edit own profile information" },
    { id: "view_results", name: "View Results", category: "Academic", description: "View exam results" },
  ])

  const [selectedRole, setSelectedRole] = useState<Role | null>(null)
  const [isCreateOpen, setIsCreateOpen] = useState(false)
  const [isEditOpen, setIsEditOpen] = useState(false)
  const [newRole, setNewRole] = useState({
    name: "",
    description: "",
    permissions: [] as string[],
  })

  const handleCreateRole = () => {
    if (!newRole.name.trim()) {
      toast({
        title: "Validation Error",
        description: "Role name is required",
        variant: "destructive",
      })
      return
    }

    const role: Role = {
      id: Date.now().toString(),
      name: newRole.name,
      description: newRole.description,
      userCount: 0,
      permissions: newRole.permissions,
      color: "bg-gray-100 text-gray-800",
      isSystem: false,
    }

    setRoles((prev) => [...prev, role])
    setIsCreateOpen(false)
    setNewRole({ name: "", description: "", permissions: [] })

    toast({
      title: "Success",
      description: "Role created successfully",
    })
  }

  const handleEditRole = () => {
    if (!selectedRole || !newRole.name.trim()) {
      toast({
        title: "Validation Error",
        description: "Role name is required",
        variant: "destructive",
      })
      return
    }

    setRoles((prev) =>
      prev.map((role) =>
        role.id === selectedRole.id
          ? { ...role, name: newRole.name, description: newRole.description, permissions: newRole.permissions }
          : role,
      ),
    )

    setIsEditOpen(false)
    setSelectedRole(null)
    setNewRole({ name: "", description: "", permissions: [] })

    toast({
      title: "Success",
      description: "Role updated successfully",
    })
  }

  const handleDeleteRole = (roleId: string) => {
    const role = roles.find((r) => r.id === roleId)
    if (role?.isSystem) {
      toast({
        title: "Error",
        description: "System roles cannot be deleted",
        variant: "destructive",
      })
      return
    }

    if (role && role.userCount > 0) {
      toast({
        title: "Error",
        description: "Cannot delete role with assigned users",
        variant: "destructive",
      })
      return
    }

    setRoles((prev) => prev.filter((r) => r.id !== roleId))
    toast({
      title: "Success",
      description: "Role deleted successfully",
    })
  }

  const openEditDialog = (role: Role) => {
    if (role.isSystem) {
      toast({
        title: "Information",
        description: "System roles have limited editing capabilities",
      })
    }

    setSelectedRole(role)
    setNewRole({
      name: role.name,
      description: role.description,
      permissions: [...role.permissions],
    })
    setIsEditOpen(true)
  }

  const togglePermission = (permissionId: string) => {
    setNewRole((prev) => ({
      ...prev,
      permissions: prev.permissions.includes(permissionId)
        ? prev.permissions.filter((p) => p !== permissionId)
        : [...prev.permissions, permissionId],
    }))
  }

  const getPermissionsByCategory = () => {
    return permissions.reduce(
      (acc, perm) => {
        if (!acc[perm.category]) acc[perm.category] = []
        acc[perm.category].push(perm)
        return acc
      },
      {} as Record<string, Permission[]>,
    )
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Roles & Permissions</h1>
            <p className="text-muted-foreground mt-1">Manage user roles and their permissions.</p>
          </div>
          <Button className="gap-2" onClick={() => setIsCreateOpen(true)}>
            <Plus className="h-4 w-4" />
            Create Role
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Roles List */}
          <div className="lg:col-span-2 space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  System Roles
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {roles.map((role) => (
                    <div
                      key={role.id}
                      className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="font-semibold">{role.name}</h3>
                            <Badge variant="secondary" className={role.color}>
                              {role.userCount} users
                            </Badge>
                            {role.isSystem && (
                              <Badge variant="outline" className="text-xs">
                                System
                              </Badge>
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground">{role.description}</p>
                          <div className="flex flex-wrap gap-1 mt-2">
                            {role.permissions.slice(0, 3).map((perm) => (
                              <Badge key={perm} variant="outline" className="text-xs">
                                {permissions.find((p) => p.id === perm)?.name || perm}
                              </Badge>
                            ))}
                            {role.permissions.length > 3 && (
                              <Badge variant="outline" className="text-xs">
                                +{role.permissions.length - 3} more
                              </Badge>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm" onClick={() => openEditDialog(role)}>
                          <Edit className="h-4 w-4" />
                        </Button>
                        {!role.isSystem && (
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button variant="outline" size="sm">
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>Delete Role</AlertDialogTitle>
                                <AlertDialogDescription>
                                  Are you sure you want to delete the "{role.name}" role? This action cannot be undone.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction
                                  onClick={() => handleDeleteRole(role.id)}
                                  className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                >
                                  Delete
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Permissions Overview */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5" />
                Available Permissions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {Object.entries(getPermissionsByCategory()).map(([category, perms]) => (
                  <div key={category}>
                    <h4 className="font-medium text-sm mb-2 text-primary">{category}</h4>
                    <div className="space-y-1">
                      {perms.map((perm) => (
                        <div key={perm.id} className="text-sm text-muted-foreground">
                          {perm.name}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Create Role Dialog */}
        <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
          <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Create New Role</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="roleName">Role Name *</Label>
                <Input
                  id="roleName"
                  value={newRole.name}
                  onChange={(e) => setNewRole((prev) => ({ ...prev, name: e.target.value }))}
                  placeholder="Enter role name"
                />
              </div>
              <div>
                <Label htmlFor="roleDescription">Description</Label>
                <Textarea
                  id="roleDescription"
                  value={newRole.description}
                  onChange={(e) => setNewRole((prev) => ({ ...prev, description: e.target.value }))}
                  placeholder="Enter role description"
                  rows={3}
                />
              </div>
              <div>
                <Label>Permissions</Label>
                <div className="space-y-4 mt-2 max-h-60 overflow-y-auto border rounded-lg p-4">
                  {Object.entries(getPermissionsByCategory()).map(([category, perms]) => (
                    <div key={category}>
                      <h4 className="font-medium text-sm mb-2 text-primary">{category}</h4>
                      <div className="space-y-2 ml-4">
                        {perms.map((perm) => (
                          <div key={perm.id} className="flex items-center justify-between">
                            <div>
                              <span className="text-sm font-medium">{perm.name}</span>
                              <p className="text-xs text-muted-foreground">{perm.description}</p>
                            </div>
                            <Switch
                              checked={newRole.permissions.includes(perm.id)}
                              onCheckedChange={() => togglePermission(perm.id)}
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-4">
                <Button
                  variant="outline"
                  onClick={() => {
                    setIsCreateOpen(false)
                    setNewRole({ name: "", description: "", permissions: [] })
                  }}
                >
                  Cancel
                </Button>
                <Button onClick={handleCreateRole}>Create Role</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* Edit Role Dialog */}
        <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
          <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Edit Role: {selectedRole?.name}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="editRoleName">Role Name *</Label>
                <Input
                  id="editRoleName"
                  value={newRole.name}
                  onChange={(e) => setNewRole((prev) => ({ ...prev, name: e.target.value }))}
                  placeholder="Enter role name"
                  disabled={selectedRole?.isSystem}
                />
              </div>
              <div>
                <Label htmlFor="editRoleDescription">Description</Label>
                <Textarea
                  id="editRoleDescription"
                  value={newRole.description}
                  onChange={(e) => setNewRole((prev) => ({ ...prev, description: e.target.value }))}
                  placeholder="Enter role description"
                  rows={3}
                />
              </div>
              <div>
                <Label>Permissions</Label>
                <div className="space-y-4 mt-2 max-h-60 overflow-y-auto border rounded-lg p-4">
                  {Object.entries(getPermissionsByCategory()).map(([category, perms]) => (
                    <div key={category}>
                      <h4 className="font-medium text-sm mb-2 text-primary">{category}</h4>
                      <div className="space-y-2 ml-4">
                        {perms.map((perm) => (
                          <div key={perm.id} className="flex items-center justify-between">
                            <div>
                              <span className="text-sm font-medium">{perm.name}</span>
                              <p className="text-xs text-muted-foreground">{perm.description}</p>
                            </div>
                            <Switch
                              checked={newRole.permissions.includes(perm.id)}
                              onCheckedChange={() => togglePermission(perm.id)}
                              disabled={selectedRole?.isSystem && selectedRole.permissions.includes("all")}
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-4">
                <Button
                  variant="outline"
                  onClick={() => {
                    setIsEditOpen(false)
                    setSelectedRole(null)
                    setNewRole({ name: "", description: "", permissions: [] })
                  }}
                >
                  Cancel
                </Button>
                <Button onClick={handleEditRole}>Update Role</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  )
}
