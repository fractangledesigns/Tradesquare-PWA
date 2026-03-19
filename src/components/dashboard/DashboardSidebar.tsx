

"use client"
import Link from "next/link";
import {
  Briefcase,
  Gift,
  LineChart,
  MessageSquare,
  Upload,
  BadgeInfo,
  Heart,
  Calendar,
  Bell,
  Wrench,
  Globe,
  Settings,
  Store,
  Puzzle,
  ShoppingCart,
  CalendarCheck,
  CreditCard,
  CheckCircle2,
  Truck,
  Share2,
  ChevronDown,
  Users,
  Home,
  ConciergeBell,
  SlidersHorizontal
} from "lucide-react";
import { usePathname, useSearchParams } from "next/navigation";
import { cn } from "@/lib/utils";
import React from "react";
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from "@/components/ui/collapsible";
import { Button } from "../ui/button";
import { useAuth } from "@/hooks/use-auth";

const menuItems = [
    { href: "/dashboard", view: 'home', icon: LineChart, label: "Dashboard" },
    { href: "/dashboard?view=products", view: 'products', icon: Briefcase, label: "Products" },
    { href: "/dashboard?view=services", view: 'services', icon: ConciergeBell, label: "Services" },
    { href: "/dashboard?view=orders", view: 'orders', icon: ShoppingCart, label: "Orders" },
    { href: "/dashboard?view=delivery-time", view: 'delivery-time', icon: CalendarCheck, label: "Delivery Time" },
    { href: "/dashboard?view=coupons", view: 'coupons', icon: Gift, label: "Coupons" },
    { href: "/dashboard?view=reviews", view: 'reviews', icon: MessageSquare, label: "Reviews" },
    { href: "/dashboard?view=withdraw", view: 'withdraw', icon: Upload, label: "Withdraw" },
    { href: "/dashboard?view=badge", view: 'badge', icon: BadgeInfo, label: "Badge" },
    { href: "/dashboard?view=followers", view: 'followers', icon: Heart, label: "Followers" },
    { href: "/dashboard?view=booking", view: 'booking', icon: Calendar, label: "Booking" },
    { href: "/dashboard?view=announcements", view: 'announcements', icon: Bell, label: "Announcements" },
    { href: "/dashboard?view=tools", view: 'tools', icon: Wrench, label: "Tools" },
    { href: "/dashboard?view=support", view: 'support', icon: Globe, label: "Support" },
];

const settingsItems = [
    { href: "/dashboard?view=settings/store", view: 'settings/store', icon: Store, label: "Store" },
    { href: "/dashboard?view=settings/addons", view: 'settings/addons', icon: Puzzle, label: "Addons" },
    { href: "/dashboard?view=settings/payment", view: 'settings/payment', icon: CreditCard, label: "Payment" },
    { href: "/dashboard?view=settings/verification", view: 'settings/verification', icon: CheckCircle2, label: "Verification" },
    { href: "/dashboard?view=settings/shipping", view: 'settings/shipping', icon: Truck, label: "Shipping" },
    { href: "/dashboard?view=settings/staff", view: 'settings/staff', icon: Users, label: "Staff" },
    { href: "/dashboard?view=settings/social", view: 'settings/social', icon: Share2, label: "Social Profile" },
    { href: "/dashboard?view=settings/seo", view: 'settings/seo', icon: Globe, label: "Store SEO" },
]

export function DashboardSidebar({ isMobile = false } : { isMobile?: boolean}) {
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const { user } = useAuth();
    const currentView = searchParams.get('view') || 'home';
    const [isSettingsOpen, setIsSettingsOpen] = React.useState(true);
    
    const isActive = (view: string) => currentView === view;

  return (
    <aside className={cn("h-screen bg-[#00C2D1] text-white flex-col", isMobile ? 'w-full flex' : 'hidden sm:flex w-64')}>
      <div className="flex-1 overflow-y-auto">
        <nav className="flex flex-col gap-1 px-4 py-4">
          {menuItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-white transition-all hover:bg-white/20",
                isActive(item.view) && "bg-white/20"
              )}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="mt-auto p-4 border-t border-white/20">
         <Button variant="ghost" className="w-full justify-start gap-3 text-base font-normal h-12 hover:bg-white/20 hover:text-white" asChild>
            <Link href={`/${user?.businessSlug || ''}`}>
                <Home className="h-5 w-5" /> View Store
            </Link>
        </Button>
        <Collapsible open={isSettingsOpen} onOpenChange={setIsSettingsOpen} className="rounded-lg mt-2">
            <CollapsibleTrigger className="w-full">
                <div className="flex items-center justify-between gap-3 px-3 py-3 hover:bg-black/10 rounded-t-lg bg-black/20">
                    <div className="flex items-center gap-3">
                        <SlidersHorizontal className="h-5 w-5" />
                        <h3 className="font-semibold">Settings</h3>
                    </div>
                    <ChevronDown className={cn("h-5 w-5 transition-transform", isSettingsOpen && "rotate-180")} />
                </div>
            </CollapsibleTrigger>
            <CollapsibleContent className="bg-black/20 rounded-b-lg">
                <nav className="flex flex-col gap-1 px-3 py-2">
                {settingsItems.map((item) => (
                        <Link
                        key={item.label}
                        href={item.href}
                        className={cn(
                            "flex items-center gap-3 rounded-lg px-3 py-2 text-white transition-all hover:bg-white/10",
                            isActive(item.view) && "bg-white/20"
                        )}
                        >
                        <item.icon className="h-4 w-4" />
                        {item.label}
                        </Link>
                    ))}
                </nav>
            </CollapsibleContent>
        </Collapsible>
      </div>
    </aside>
  );
}

    
