
"use client";
import * as React from "react";
import {
  Smartphone,
  Headphones,
  Monitor,
  BriefcaseMedical,
  Baby,
  Armchair,
  Shirt,
  Plane,
  Book,
  Dog,
  Flower2,
  Speaker,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "./ui/tabs";
import Link from "next/link";
import { Slot } from "@radix-ui/react-slot";
import { useIsMobile } from "@/hooks/use-mobile";

const generalCategories = [
  {
    name: "Electronic Devices",
    icon: <Smartphone size={18} className="mr-2" />,
  },
  { name: "Accessories", icon: <Headphones size={18} className="mr-2" /> },
  { name: "TV & Home Appliances", icon: <Monitor size={18} className="mr-2" /> },
  { name: "Health & Beauty", icon: <BriefcaseMedical size={18} className="mr-2" /> },
  { name: "Babies & Toys", icon: <Baby size={18} className="mr-2" /> },
  { name: "Home & Kitchen", icon: <Armchair size={18} className="mr-2" /> },
  { name: "Fashion & Clothing", icon: <Shirt size={18} className="mr-2" /> },
  { name: "Sports & Travel", icon: <Plane size={18} className="mr-2" /> },
  { name: "Book & Audible", icon: <Book size={18} className="mr-2" /> },
  { name: "Pantry Food & Pet Supplies", icon: <Dog size={18} className="mr-2" /> },
  { name: "Garden", icon: <Flower2 size={18} className="mr-2" /> },
  { name: "Home Audio", icon: <Speaker size={18} className="mr-2" /> },
];

const specialCategories = [
    { name: 'Special Deals', href: '/deals' },
    { name: 'New Arrivals', href: '/new-arrivals' },
    { name: 'Best Sellers', href: '/best-sellers' },
    { name: 'Trade Fairs', href: '/trade-fairs' },
]

export function DepartmentsMenu({ trigger }: { trigger?: React.ReactNode }) {
  const [open, setOpen] = React.useState(false);
  const isMobile = useIsMobile();

  const TriggerComponent = trigger ? Slot : Button;

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger asChild>
        {trigger ? (
          <div onMouseEnter={() => setOpen(true)}>{trigger}</div>
        ) : (
          <Button
            onMouseEnter={() => setOpen(true)}
            variant="ghost"
            className="py-2 px-2.5 h-auto border border-gray-400 shadow-md rounded-lg"
          >
            Shop by Departments
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" className="ml-2">
              <path d="M2.33331 1.16669V12.8334" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M6.99998 1.16669V12.8334" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M11.6666 1.16669V12.8334" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Button>
        )}
      </DropdownMenuTrigger>
      <DropdownMenuContent 
        onMouseLeave={() => setOpen(false)}
        side={isMobile ? "top" : "bottom"}
        sideOffset={isMobile ? 64 : 8}
        className="w-[22rem] 3xl:w-[25rem]">
        <Tabs defaultValue="general">
          <TabsList className="w-full">
            <TabsTrigger value="general" className="w-1/2">
              General
            </TabsTrigger>
            <TabsTrigger value="special" className="w-1/2">
              Special
            </TabsTrigger>
          </TabsList>
          <TabsContent value="general">
            {generalCategories.map((category) => (
              <DropdownMenuItem key={category.name}>
                {category.icon}
                <span>{category.name}</span>
              </DropdownMenuItem>
            ))}
          </TabsContent>
          <TabsContent value="special">
            {specialCategories.map((category) => (
              <DropdownMenuItem key={category.name} asChild>
                 <Link href={category.href}>{category.name}</Link>
              </DropdownMenuItem>
            ))}
          </TabsContent>
        </Tabs>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
