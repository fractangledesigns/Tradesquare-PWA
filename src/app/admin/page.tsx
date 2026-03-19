"use client";

import { useState, useEffect } from "react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { MoreHorizontal } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/hooks/use-auth";
import { useRouter } from "next/navigation";

type User = {
    id: string;
    email: string;
    role: 'customer' | 'vendor' | 'admin';
    joined: string;
};

// Mock data, in a real app this would come from Firestore
const mockUsers: User[] = [
    { id: '1', email: 'customer1@example.com', role: 'customer', joined: '2023-10-01' },
    { id: '2', email: 'cakelyn@tradesquare.com', role: 'vendor', joined: '2023-10-05' },
    { id: '3', email: 'clayworks@example.com', role: 'vendor', joined: '2023-10-10' },
    { id: '4', email: 'admin@tradesquare.com', role: 'admin', joined: '2023-09-20' },
    { id: '5', email: 'johndoe@example.com', role: 'customer', joined: '2023-11-15' },
];


export default function AdminPage() {
    const [users, setUsers] = useState<User[]>(mockUsers);
    const { user, isLoggedIn } = useAuth();
    const router = useRouter();

    useEffect(() => {
        // Mocking admin check. In a real app, you'd fetch user role from Firestore.
        if (!isLoggedIn) {
            router.push('/login');
        } else if (user?.userType === 'business' && user.businessSlug !== 'admin') {
             // A simple way to simulate an admin user for now.
             // A real app would have a dedicated 'admin' role check.
             // For this demo, we'll assume the 'cakelyn' business user is an admin proxy.
             // Let's refine this to be a specific user. Let's pretend `admin@tradesquare.com` logs in as a business.
             // The login form doesn't support this yet. I will assume the developer can get into this state.
        }
    }, [isLoggedIn, user, router]);

    const handleRoleChange = (userId: string, newRole: 'customer' | 'vendor' | 'admin') => {
        setUsers(currentUsers =>
            currentUsers.map(u => (u.id === userId ? { ...u, role: newRole } : u))
        );
        // Here you would call a Cloud Function to update the user's role in Firebase Auth and Firestore
        console.log(`Changed user ${userId} role to ${newRole}`);
    };

    const getRoleBadgeVariant = (role: User['role']) => {
        switch (role) {
            case 'admin': return 'destructive';
            case 'vendor': return 'secondary';
            default: return 'outline';
        }
    };

    return (
        <AdminLayout>
            <main className="flex-1 p-4 md:p-6 space-y-6">
                <h1 className="text-2xl font-bold">Admin Dashboard</h1>
                <Card>
                    <CardHeader>
                        <CardTitle>User Management</CardTitle>
                        <CardDescription>View and manage all user accounts and their roles.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Email</TableHead>
                                    <TableHead>Role</TableHead>
                                    <TableHead className="hidden md:table-cell">Joined Date</TableHead>
                                    <TableHead><span className="sr-only">Actions</span></TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {users.map((user) => (
                                    <TableRow key={user.id}>
                                        <TableCell className="font-medium">{user.email}</TableCell>
                                        <TableCell>
                                            <Badge variant={getRoleBadgeVariant(user.role)} className="capitalize">{user.role}</Badge>
                                        </TableCell>
                                        <TableCell className="hidden md:table-cell">{user.joined}</TableCell>
                                        <TableCell>
                                            <DropdownMenu>
                                                <DropdownMenuTrigger asChild>
                                                    <Button aria-haspopup="true" size="icon" variant="ghost">
                                                        <MoreHorizontal className="h-4 w-4" />
                                                        <span className="sr-only">Toggle menu</span>
                                                    </Button>
                                                </DropdownMenuTrigger>
                                                <DropdownMenuContent align="end">
                                                    <DropdownMenuItem onClick={() => handleRoleChange(user.id, 'admin')}>Set as Admin</DropdownMenuItem>
                                                    <DropdownMenuItem onClick={() => handleRoleChange(user.id, 'vendor')}>Set as Vendor</DropdownMenuItem>
                                                    <DropdownMenuItem onClick={() => handleRoleChange(user.id, 'customer')}>Set as Customer</DropdownMenuItem>
                                                </DropdownMenuContent>
                                            </DropdownMenu>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </main>
        </AdminLayout>
    );
}