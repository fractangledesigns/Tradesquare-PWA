
"use client"

import { useState } from "react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { MoreHorizontal, Trash2 } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

const allPermissions = [
  { id: 'manage_users', label: 'Manage Users' },
  { id: 'manage_roles', label: 'Manage Roles' },
  { id: 'manage_products', label: 'Manage Products' },
  { id: 'manage_orders', label: 'Manage Orders' },
  { id: 'manage_settings', label: 'Manage Settings' },
  { id: 'view_reports', label: 'View Reports' },
  { id: 'moderate_content', label: 'Moderate Content' },
];

const initialRoles = [
  { id: '1', name: 'Super Admin', permissions: allPermissions.map(p => p.id) },
  { id: '2', name: 'Moderator', permissions: ['manage_products', 'moderate_content'] },
  { id: '3', name: 'Support Staff', permissions: ['manage_orders'] },
];

type Role = {
  id: string;
  name: string;
  permissions: string[];
};

export default function RolesPage() {
  const [roles, setRoles] = useState<Role[]>(initialRoles);
  const [newRoleName, setNewRoleName] = useState('');
  const [newRolePermissions, setNewRolePermissions] = useState<string[]>([]);

  const handleCreateRole = () => {
    if (!newRoleName) return;
    const newRole: Role = {
      id: (roles.length + 1).toString(),
      name: newRoleName,
      permissions: newRolePermissions,
    };
    setRoles([...roles, newRole]);
    setNewRoleName('');
    setNewRolePermissions([]);
  };

  const togglePermission = (permissionId: string) => {
    setNewRolePermissions(prev =>
      prev.includes(permissionId)
        ? prev.filter(p => p !== permissionId)
        : [...prev, permissionId]
    );
  };

  return (
    <AdminLayout>
      <main className="flex-1 p-4 md:p-6 space-y-6">
        <h1 className="text-2xl font-bold">Role Management</h1>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Existing Roles</CardTitle>
                <CardDescription>View and manage administrator roles and their permissions.</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Role Name</TableHead>
                      <TableHead>Permissions</TableHead>
                      <TableHead><span className="sr-only">Actions</span></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {roles.map(role => (
                      <TableRow key={role.id}>
                        <TableCell className="font-medium">{role.name}</TableCell>
                        <TableCell className="text-xs text-muted-foreground">
                          {role.permissions.length === allPermissions.length ? 'All' : `${role.permissions.length} permissions`}
                        </TableCell>
                        <TableCell>
                           <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                  <Button aria-haspopup="true" size="icon" variant="ghost">
                                      <MoreHorizontal className="h-4 w-4" />
                                      <span className="sr-only">Toggle menu</span>
                                  </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                  <DropdownMenuItem>Edit</DropdownMenuItem>
                                  <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
                              </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Create New Role</CardTitle>
                <CardDescription>Define a new role and assign permissions.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="role-name">Role Name</Label>
                  <Input 
                    id="role-name" 
                    placeholder="e.g., Content Editor" 
                    value={newRoleName}
                    onChange={e => setNewRoleName(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Permissions</Label>
                  <div className="space-y-2 p-4 border rounded-md max-h-60 overflow-y-auto">
                    {allPermissions.map(permission => (
                      <div key={permission.id} className="flex items-center space-x-2">
                        <Checkbox 
                          id={`perm-${permission.id}`} 
                          checked={newRolePermissions.includes(permission.id)}
                          onCheckedChange={() => togglePermission(permission.id)}
                        />
                        <Label htmlFor={`perm-${permission.id}`} className="font-normal">
                          {permission.label}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
                <Button onClick={handleCreateRole} className="w-full">Create Role</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </AdminLayout>
  );
}
