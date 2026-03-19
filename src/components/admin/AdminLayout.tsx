"use client"

import { AdminSidebar } from "./AdminSidebar";

export function AdminLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex min-h-screen w-full bg-gray-50">
            <AdminSidebar />
            <div className="flex-1 flex flex-col">
                {/* A header could be added here if needed */}
                {children}
            </div>
        </div>
    )
}