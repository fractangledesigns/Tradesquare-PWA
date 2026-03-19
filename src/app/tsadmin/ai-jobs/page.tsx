
"use client";

import { useState, useEffect } from "react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

// This would typically come from your use-auth hook or similar
const mockAdminUser = {
  isLoggedIn: true,
  user: { userType: 'business', businessSlug: 'admin' }
};

type AiJob = {
    id: string;
    vendorId: string;
    description: string;
    status: 'completed' | 'pending' | 'failed';
    cost: number;
    createdAt: string;
};

// Mock data, in a real app this would come from Firestore
const mockJobs: AiJob[] = [
    { id: 'job1', vendorId: 'vendor-123', description: 'AI Store Setup on registration', status: 'completed', cost: 10, createdAt: '2023-11-20T10:00:00Z' },
    { id: 'job2', vendorId: 'vendor-456', description: 'AI Product Description Generation', status: 'completed', cost: 1, createdAt: '2023-11-21T11:30:00Z' },
    { id: 'job3', vendorId: 'vendor-789', description: 'AI Store Setup on registration', status: 'failed', cost: 10, createdAt: '2023-11-22T09:05:00Z' },
];

export default function AiJobsPage() {
    const [jobs, setJobs] = useState<AiJob[]>(mockJobs);
    
    // In a real app, you would fetch jobs from Firestore
    // useEffect(() => {
    //   const unsubscribe = db.collection('aiJobs').orderBy('createdAt', 'desc').onSnapshot(snapshot => {
    //     const fetchedJobs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    //     setJobs(fetchedJobs);
    //   });
    //   return () => unsubscribe();
    // }, []);

    const getStatusBadgeVariant = (status: AiJob['status']) => {
        switch (status) {
            case 'completed': return 'default';
            case 'failed': return 'destructive';
            default: return 'secondary';
        }
    };

    return (
        <AdminLayout>
            <main className="flex-1 p-4 md:p-6 space-y-6">
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold">AI Job Requests</h1>
                </div>
                <Card>
                    <CardHeader>
                        <CardTitle>All AI Jobs</CardTitle>
                        <CardDescription>Track the status and cost of AI-powered tasks.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Vendor ID</TableHead>
                                    <TableHead>Description</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead className="text-right">Cost (Credits)</TableHead>
                                    <TableHead className="hidden md:table-cell text-right">Date</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {jobs.map((job) => (
                                    <TableRow key={job.id}>
                                        <TableCell className="font-mono text-xs">{job.vendorId}</TableCell>
                                        <TableCell>{job.description}</TableCell>
                                        <TableCell>
                                            <Badge variant={getStatusBadgeVariant(job.status)} className="capitalize">{job.status}</Badge>
                                        </TableCell>
                                        <TableCell className="text-right">{job.cost}</TableCell>
                                        <TableCell className="hidden md:table-cell text-right">
                                            {new Date(job.createdAt).toLocaleString()}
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

