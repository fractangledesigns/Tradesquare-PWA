
"use client"
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { Menu, ShoppingCart, X } from "lucide-react";
import { DashboardSidebar } from "./DashboardSidebar";
import { Badge } from "../ui/badge";
import Link from "next/link";
import { useAuth } from "@/hooks/use-auth";

export function DashboardHeader() {
  const { user } = useAuth();

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
       <Sheet>
          <SheetTrigger asChild>
            <Button size="icon" variant="outline" className="sm:hidden">
              <Menu className="h-5 w-5" />
              <span className="sr-only">Toggle Menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="sm:max-w-xs p-0">
            <SheetTitle className="sr-only">Menu</SheetTitle>
            <DashboardSidebar isMobile />
          </SheetContent>
        </Sheet>
      <div className="flex-1">
        <h1 className="text-xl font-semibold">Dashboard</h1>
      </div>
      <div className="flex items-center gap-2">
        <Button asChild variant="outline" size="icon">
          <Link href={user?.businessSlug ? `/${user.businessSlug}` : '/'}>
            <X className="h-4 w-4"/>
            <span className="sr-only">Close Dashboard</span>
          </Link>
        </Button>
      </div>
    </header>
  );
}
