
"use client"

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Home, Users, Package, ShoppingCart, Settings, Shield, Bot, SlidersHorizontal } from "lucide-react";
import { Button } from "../ui/button";

const menuItems = [
    { href: "/tsadmin", icon: Users, label: "Users" },
    { href: "/tsadmin/roles", icon: Shield, label: "Roles" },
    { href: "/tsadmin/ai-jobs", icon: Bot, label: "AI Jobs" },
    { href: "/tsadmin/products", icon: Package, label: "Products" },
    { href: "/tsadmin/orders", icon: ShoppingCart, label: "Orders" },
    { href: "/tsadmin/settings", icon: SlidersHorizontal, label: "Settings" },
];

export function AdminSidebar({ isMobile = false }: { isMobile?: boolean }) {
    const pathname = usePathname();
    const isActive = (href: string) => pathname === href;

    return (
        <aside className={cn("h-screen bg-gray-800 text-white flex-col", isMobile ? 'w-full flex' : 'hidden sm:flex w-64')}>
             <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
                <Link href="/tsadmin" className="flex items-center gap-2 font-semibold">
                    <Home className="h-6 w-6" />
                    <span className="">Admin Panel</span>
                </Link>
            </div>
            <div className="flex-1 overflow-y-auto">
                <nav className="flex flex-col gap-1 px-2 py-4 lg:px-4">
                    {menuItems.map((item) => (
                        <Link
                            key={item.label}
                            href={item.href}
                            className={cn(
                                "flex items-center gap-3 rounded-lg px-3 py-2 text-gray-300 transition-all hover:text-white hover:bg-gray-700",
                                isActive(item.href) && "bg-gray-700 text-white"
                            )}
                        >
                            <item.icon className="h-4 w-4" />
                            {item.label}
                        </Link>
                    ))}
                </nav>
            </div>
            <div className="mt-auto p-4">
                <Button variant="secondary" className="w-full">
                    <Link href="/">Back to Site</Link>
                </Button>
            </div>
        </aside>
    );
}
