
"use client";

import { useState, useEffect } from "react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSub, DropdownMenuSubContent, DropdownMenuSubTrigger } from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { MoreHorizontal, Database, AlertCircle, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/hooks/use-auth";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

type UserRole = 'customer' | 'vendor' | 'admin' | 'moderator' | 'support';
const ALL_ROLES: UserRole[] = ['customer', 'vendor', 'admin', 'moderator', 'support'];

type User = {
    id: string;
    email: string;
    role: UserRole;
    joined: string;
};

// Mock data
const mockUsers: User[] = [
    { id: '1', email: 'customer1@example.com', role: 'customer', joined: '2023-10-01' },
    { id: '2', email: 'cakelyn@tradesquare.com', role: 'vendor', joined: '2023-10-05' },
    { id: '3', email: 'clayworks@example.com', role: 'vendor', joined: '2023-10-10' },
    { id: '4', email: 'admin@tradesquare.com', role: 'admin', joined: '2023-09-20' },
    { id: '5', email: 'johndoe@example.com', role: 'customer', joined: '2023-11-15' },
    { id: '6', email: 'mod@example.com', role: 'moderator', joined: '2023-11-16' },
];

export default function AdminPage() {
    const [users, setUsers] = useState<User[]>(mockUsers);
    const [dbStatus, setDbStatus] = useState<'checking' | 'connected' | 'error' | 'unconfigured'>('checking');
    const { user, isLoggedIn } = useAuth();
    const router = useRouter();
    const supabase = createClient();

    useEffect(() => {
        if (!isLoggedIn) {
            router.push('/login');
        }
        
        const checkConnection = async () => {
            if (!supabase) {
                setDbStatus('unconfigured');
                return;
            }
            try {
                const { error } = await supabase.from('profiles').select('count', { count: 'exact', head: true });
                if (error) throw error;
                setDbStatus('connected');
            } catch (err) {
                console.error("Connection check failed:", err);
                setDbStatus('error');
            }
        };
        checkConnection();
    }, [isLoggedIn, router, supabase]);

    const handleRoleChange = (userId: string, newRole: UserRole) => {
        setUsers(currentUsers =>
            currentUsers.map(u => (u.id === userId ? { ...u, role: newRole } : u))
        );
        console.log(`Changed user ${userId} role to ${newRole}`);
    };

    const getRoleBadgeVariant = (role: UserRole) => {
        switch (role) {
            case 'admin': return 'destructive';
            case 'vendor': return 'secondary';
            case 'moderator':
            case 'support':
                return 'outline';
            default: return 'default';
        }
    };

    return (
        <AdminLayout>
            <main className="flex-1 p-4 md:p-6 space-y-6">
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold font-headline">Admin Dashboard</h1>
                    <div className="flex items-center gap-4">
                        <Card className="py-1 px-3 flex items-center gap-2 border-primary/20 bg-primary/5">
                            <Database className="w-4 h-4 text-primary" />
                            <span className="text-xs font-medium">Supabase:</span>
                            {dbStatus === 'checking' && <span className="text-xs animate-pulse">Checking...</span>}
                            {dbStatus === 'connected' && (
                                <Badge variant="outline" className="bg-green-100 text-green-700 border-green-200 gap-1 px-1.5 py-0 h-5">
                                    <CheckCircle2 className="w-3 h-3" /> Connected
                                </Badge>
                            )}
                            {dbStatus === 'unconfigured' && (
                                <Badge variant="outline" className="bg-yellow-100 text-yellow-700 border-yellow-200 gap-1 px-1.5 py-0 h-5">
                                    <AlertCircle className="w-3 h-3" /> Unconfigured
                                </Badge>
                            )}
                            {dbStatus === 'error' && (
                                <Badge variant="destructive" className="gap-1 px-1.5 py-0 h-5">
                                    <AlertCircle className="w-3 h-3" /> Error
                                </Badge>
                            )}
                        </Card>
                        <Button>Add User</Button>
                    </div>
                </div>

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
                                                    <DropdownMenuSub>
                                                        <DropdownMenuSubTrigger>Change Role</DropdownMenuSubTrigger>
                                                        <DropdownMenuSubContent>
                                                            {ALL_ROLES.map(role => (
                                                                <DropdownMenuItem key={role} onClick={() => handleRoleChange(user.id, role)}>
                                                                    Set as <span className="capitalize ml-1">{role}</span>
                                                                </DropdownMenuItem>
                                                            ))}
                                                        </DropdownMenuSubContent>
                                                    </DropdownMenuSub>
                                                    <DropdownMenuItem>View Profile</DropdownMenuItem>
                                                    <DropdownMenuItem className="text-destructive">Delete User</DropdownMenuItem>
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
