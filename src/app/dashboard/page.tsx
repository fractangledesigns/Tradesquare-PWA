

"use client";

import { useEffect, Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/hooks/use-auth";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { DashboardSidebar } from "@/components/dashboard/DashboardSidebar";
import { InfoCard } from "@/components/dashboard/InfoCard";
import { SalesChart } from "@/components/dashboard/SalesChart";
import {
  Briefcase,
  DollarSign,
  HardDrive,
  MessageSquare,
  ShoppingCart,
  PlusCircle,
  Filter,
  RefreshCcw,
  XCircle,
  CalendarIcon,
  Gift,
  CalendarCheck,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Star,
  Trash2,
  Upload,
  Users,
  Clock,
  Mail,
  Phone,
  UserCheck,
  MapPin,
  CheckCircle,
  UploadCloud,
  Banknote,
  Check,
  Camera,
  X,
  ConciergeBell,
  Clock10,
  Sparkles,
  Edit,
  User,
  UserX,
  KeyRound,
  Shield,
  Clock4,
  Copy,
  Scissors,
  Dumbbell,
  HeartPulse,
  BriefcaseBusiness,
  UserRound,
  GraduationCap,
  Landmark,
  Store,
  PartyPopper,
  Truck,
  Utensils,
  Laptop,
  Home,
} from "lucide-react";
import Image from "next/image"
import Link from "next/link"
import { MoreHorizontal } from "lucide-react"
import { DateRange } from "react-day-picker"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { cn } from "@/lib/utils";
import { format, addMonths, subMonths } from "date-fns";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"


import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Switch } from "@/components/ui/switch";
import { AvailabilityRange } from "@/components/dashboard/AvailabilityRange";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { CloseButton } from "@/components/ui/close-button";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";


const products = [
    {
        id: 'c1',
        name: "Red Velvet Cake",
        date: "2023-10-31",
        status: "active",
        price: 10000,
        stock: 25,
        sku: 'CAKE-RV-01',
        imageUrl: 'https://placehold.co/64x64.png',
        imageHint: 'red velvet cake'
    },
    {
        id: 'c2',
        name: "Carrot Cake",
        date: "2023-11-05",
        status: "active",
        price: 9000,
        stock: 10,
        sku: 'CAKE-CT-01',
        imageUrl: 'https://placehold.co/64x64.png',
        imageHint: 'carrot cake'
    },
    {
        id: 'c3',
        name: "Chocolate Fudge Cake",
        date: "2023-11-12",
        status: "archived",
        price: 50,
        stock: 0,
        sku: 'CAKE-CF-01',
        imageUrl: 'https://placehold.co/64x64.png',
        imageHint: 'chocolate cake'
    },
    {
        id: '1',
        name: "Handcrafted Ceramic Mug",
        date: "2023-07-15",
        status: "active",
        price: 25,
        stock: 25,
        sku: 'CER-MUG-01',
        imageUrl: 'https://placehold.co/64x64.png',
        imageHint: 'ceramic mug'
    },
    {
        id: '5',
        name: "Minimalist Clay Vase",
        date: "2023-08-01",
        status: "draft",
        price: 55,
        stock: 10,
        sku: 'CER-VAS-01',
        imageUrl: 'https://placehold.co/64x64.png',
        imageHint: 'clay vase'
    },
]


function DashboardHome() {
  const ordersData = {
    title: "Orders",
    icon: <ShoppingCart className="w-5 h-5 text-gray-500" />,
    stats: [
      { label: "Total", value: 0, color: "" },
      { label: "Completed", value: 0, color: "text-green-500" },
      { label: "Pending", value: 0, color: "" },
      { label: "Processing", value: 0, color: "text-blue-500" },
      { label: "Cancelled", value: 0, color: "text-red-500" },
      { label: "Refunded", value: 0, color: "text-yellow-500" },
      { label: "On hold", value: 0, color: "" },
    ],
  };

  const reviewsData = {
    title: "Reviews",
    icon: <MessageSquare className="w-5 h-5 text-gray-500" />,
    stats: [
      { label: "All", value: 0, color: "" },
      { label: "Pending", value: 0, color: "" },
      { label: "Spam", value: 0, color: "" },
      { label: "Trash", value: 0, color: "" },
    ],
  };

  const productsData = {
      title: "Products",
      icon: <Briefcase className="w-5 h-5 text-gray-500" />,
      action: {
          label: "+ Add new product",
          href: "/vendor/products/new"
      },
      stats: [
          { label: "Total", value: 2, color: "" },
          { label: "Live", value: 2, color: "" },
          { label: "Offline", value: 0, color: "" },
          { label: "Pending Review", value: 0, color: "" },
      ]
  }

  const creditsData = {
      title: "Account Credits",
      icon: <DollarSign className="w-5 h-5 text-gray-500" />,
      action: {
          label: "+ Buy More",
          href: "#"
      },
      stats: [
          { label: "Available", value: 90, color: "" },
          { label: "Used this month", value: 10, color: "" },
          { label: 'Next refill', value: 'in 25 days' as any, color: "text-gray-400" },
      ]
  }

  const storageData = {
      title: "Online Storage",
      icon: <HardDrive className="w-5 h-5 text-gray-500" />,
      action: {
          label: "Upgrade",
          href: "#"
      },
      stats: [
          { label: "Used", value: '2.5 GB' as any, color: "" },
          { label: "Total", value: '10 GB' as any, color: "" },
      ]
  }

  return (
    <>
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          <InfoCard {...ordersData} />
          <InfoCard {...reviewsData} />
          <InfoCard {...productsData} />
          <InfoCard {...creditsData} />
          <InfoCard {...storageData} />
      </div>
      <SalesChart />
    </>
  );
}

function ProductsView() {
    return (
        <Card>
            <CardHeader>
            <div className="flex items-center justify-between">
                <div>
                    <CardTitle>Products</CardTitle>
                    <CardDescription>
                        Manage your products and view their sales performance.
                    </CardDescription>
                </div>
                    <Link href="/vendor/products/new">
                    <Button size="sm" className="gap-1">
                        <PlusCircle className="h-4 w-4" />
                        Add New
                    </Button>
                </Link>
            </div>
            </CardHeader>
            <CardContent>
            <Table>
                <TableHeader>
                <TableRow>
                    <TableHead className="hidden w-[100px] sm:table-cell">
                    <span className="sr-only">Image</span>
                    </TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="hidden md:table-cell">Price</TableHead>
                    <TableHead className="hidden md:table-cell">
                    Stock
                    </TableHead>
                    <TableHead className="hidden md:table-cell">
                    Created at
                    </TableHead>
                    <TableHead>
                    <span className="sr-only">Actions</span>
                    </TableHead>
                </TableRow>
                </TableHeader>
                <TableBody>
                {products.map((product) => (
                    <TableRow key={product.id}>
                        <TableCell className="hidden sm:table-cell">
                            <Image
                            alt={product.name}
                            className="aspect-square rounded-md object-cover"
                            height="64"
                            src={product.imageUrl}
                            width="64"
                            data-ai-hint={product.imageHint}
                            />
                        </TableCell>
                        <TableCell className="font-medium">{product.name}</TableCell>
                        <TableCell>
                            <Badge variant={product.status === 'active' ? 'default' : 'outline' } className={product.status === 'active' ? '' : 'capitalize'}>
                            {product.status}
                            </Badge>
                        </TableCell>
                        <TableCell className="hidden md:table-cell">
                            ${product.price.toFixed(2)}
                        </TableCell>
                        <TableCell className="hidden md:table-cell">{product.stock}</TableCell>
                        <TableCell className="hidden md:table-cell">
                            {product.date}
                        </TableCell>
                        <TableCell>
                            <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button
                                aria-haspopup="true"
                                size="icon"
                                variant="ghost"
                                >
                                <MoreHorizontal className="h-4 w-4" />
                                <span className="sr-only">Toggle menu</span>
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                                <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                <DropdownMenuItem asChild>
                                    <Link href={`/vendor/products/edit/${product.id}`}>Edit</Link>
                                </DropdownMenuItem>
                                <DropdownMenuItem>Duplicate</DropdownMenuItem>
                                <DropdownMenuItem>Delete</DropdownMenuItem>
                            </DropdownMenuContent>
                            </DropdownMenu>
                        </TableCell>
                    </TableRow>
                ))}
                </TableBody>
            </Table>
            </CardContent>
            <CardFooter>
            <div className="text-xs text-muted-foreground">
                Showing <strong>1-10</strong> of <strong>32</strong>{" "}
                products
            </div>
            </CardFooter>
        </Card>
    )
}

function ServicesView() {
    const services = [
        { id: '1', name: 'Professional Wedding Photography', status: 'active', price: 'from $500', bookings: 12 },
        { id: '2', name: 'Cake Decoration Masterclass', status: 'draft', price: '$150/person', bookings: 0 },
    ];
    return (
        <Card>
            <CardHeader>
            <div className="flex items-center justify-between">
                <div>
                    <CardTitle>Services</CardTitle>
                    <CardDescription>
                        Manage your bookable services and view their performance.
                    </CardDescription>
                </div>
                    <Link href="/vendor/services/new">
                    <Button size="sm" className="gap-1">
                        <PlusCircle className="h-4 w-4" />
                        Add New Service
                    </Button>
                </Link>
            </div>
            </CardHeader>
            <CardContent>
            <Table>
                <TableHeader>
                <TableRow>
                    <TableHead>Service Name</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Price</TableHead>
                    <TableHead>Bookings</TableHead>
                    <TableHead>
                    <span className="sr-only">Actions</span>
                    </TableHead>
                </TableRow>
                </TableHeader>
                <TableBody>
                {services.map((service) => (
                    <TableRow key={service.id}>
                        <TableCell className="font-medium">{service.name}</TableCell>
                        <TableCell>
                            <Badge variant={service.status === 'active' ? 'default' : 'outline' } className="capitalize">
                            {service.status}
                            </Badge>
                        </TableCell>
                        <TableCell>
                            {service.price}
                        </TableCell>
                        <TableCell>{service.bookings}</TableCell>
                        <TableCell>
                            <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button
                                aria-haspopup="true"
                                size="icon"
                                variant="ghost"
                                >
                                <MoreHorizontal className="h-4 w-4" />
                                <span className="sr-only">Toggle menu</span>
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                                <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                <DropdownMenuItem>Edit</DropdownMenuItem>
                                <DropdownMenuItem>Duplicate</DropdownMenuItem>
                                <DropdownMenuItem>Delete</DropdownMenuItem>
                            </DropdownMenuContent>
                            </DropdownMenu>
                        </TableCell>
                    </TableRow>
                ))}
                </TableBody>
            </Table>
            </CardContent>
        </Card>
    )
}

function OrdersView() {
    const [date, setDate] = useState<DateRange | undefined>()

    const orderStatuses = [
        "All", "Pending payment", "Processing", "On hold", "Completed",
        "Cancelled", "Refunded", "Failed", "Waiting for approval"
    ];

    return (
        <Card>
            <CardHeader>
                <CardTitle>Orders</CardTitle>
                <CardDescription>
                    View and manage all your customer orders.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Tabs defaultValue="All" className="w-full">
                    <TabsList className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-9 h-auto">
                        {orderStatuses.map(status => (
                            <TabsTrigger key={status} value={status} className="text-xs">
                                {status} (0)
                            </TabsTrigger>
                        ))}
                    </TabsList>
                    <div className="mt-4 border rounded-lg p-4 space-y-4">
                        <div className="flex flex-wrap items-center gap-2">
                             <Select>
                                <SelectTrigger className="w-[200px]">
                                    <SelectValue placeholder="Filter by registered customer" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="guest">Guest</SelectItem>
                                    <SelectItem value="john-doe">John Doe</SelectItem>
                                </SelectContent>
                            </Select>
                            <Input placeholder="Search Orders" className="max-w-xs" />
                            <Popover>
                                <PopoverTrigger asChild>
                                <Button
                                    id="date"
                                    variant={"outline"}
                                    className={cn(
                                    "w-[260px] justify-start text-left font-normal",
                                    !date && "text-muted-foreground"
                                    )}
                                >
                                    <CalendarIcon className="mr-2 h-4 w-4" />
                                    {date?.from ? (
                                    date.to ? (
                                        <>
                                        {format(date.from, "LLL dd, y")} -{" "}
                                        {format(date.to, "LLL dd, y")}
                                        </>
                                    ) : (
                                        format(date.from, "LLL dd, y")
                                    )
                                    ) : (
                                    <span>Select Date Range</span>
                                    )}
                                </Button>
                                </PopoverTrigger>
                                <PopoverContent className="w-auto p-0" align="start">
                                <Calendar
                                    initialFocus
                                    mode="range"
                                    defaultMonth={date?.from}
                                    selected={date}
                                    onSelect={setDate}
                                    numberOfMonths={2}
                                />
                                </PopoverContent>
                            </Popover>
                            <Button variant="outline"><Filter className="mr-2 h-4 w-4" />Filter</Button>
                            <Button variant="ghost"><RefreshCcw className="mr-2 h-4 w-4" />Reset</Button>
                            <div className="flex-grow" />
                            <Button variant="outline">Export All</Button>
                            <Button variant="outline">Export Filtered</Button>
                        </div>
                    </div>
                    
                    <TabsContent value="All" className="mt-4">
                        <Alert variant="destructive" className="border-l-4 border-destructive">
                           <XCircle className="h-5 w-5 !left-3 !top-3" />
                           <AlertDescription className="!pl-6 font-semibold">
                                No orders found
                           </AlertDescription>
                        </Alert>
                    </TabsContent>
                    {/* Add more TabsContent for other statuses if needed */}
                </Tabs>
            </CardContent>
        </Card>
    );
}

function CouponsView() {
    return (
        <Card>
            <CardHeader>
                <div className="flex items-start justify-between gap-4">
                    <div>
                        <CardTitle>Coupons</CardTitle>
                    </div>
                    <Button asChild>
                       <Link href="/vendor/coupons/new">
                            <PlusCircle className="mr-2 h-4 w-4" />
                            Add New Coupon
                       </Link>
                    </Button>
                </div>
            </CardHeader>
            <CardContent>
                <Tabs defaultValue="my-coupons">
                    <TabsList>
                        <TabsTrigger value="my-coupons">My Coupons</TabsTrigger>
                        <TabsTrigger value="marketplace-coupons">Marketplace Coupons</TabsTrigger>
                    </TabsList>
                    <TabsContent value="my-coupons" className="mt-4">
                        <div className="border rounded-lg">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Coupon Code</TableHead>
                                        <TableHead>Amount</TableHead>
                                        <TableHead>Discount Type</TableHead>
                                        <TableHead>Usage</TableHead>
                                        <TableHead>Expiry Date</TableHead>
                                        <TableHead>Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    <TableRow>
                                        <TableCell colSpan={6} className="text-center text-muted-foreground py-8">
                                            No results
                                        </TableCell>
                                    </TableRow>
                                </TableBody>
                            </Table>
                        </div>
                    </TabsContent>
                     <TabsContent value="marketplace-coupons" className="mt-4">
                        <div className="border rounded-lg">
                           <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Coupon Code</TableHead>
                                        <TableHead>Amount</TableHead>
                                        <TableHead>Discount Type</TableHead>
                                        <TableHead>Usage</TableHead>
                                        <TableHead>Expiry Date</TableHead>
                                        <TableHead>Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    <TableRow>
                                        <TableCell colSpan={6} className="text-center text-muted-foreground py-8">
                                            No results
                                        </TableCell>
                                    </TableRow>
                                </TableBody>
                            </Table>
                        </div>
                    </TabsContent>
                </Tabs>
            </CardContent>
        </Card>
    );
}

function DeliveryTimeView() {
    const [date, setDate] = useState<Date | undefined>(new Date(2025, 7, 13));
    const [currentMonth, setCurrentMonth] = useState(new Date(2025, 7, 1));

    const handleMonthChange = (month: Date) => {
        setCurrentMonth(month);
    }

    const CustomCaption = ({...props}) => {
        return (
            <div className="flex items-center justify-between w-full px-2">
                <h2 className="text-lg font-bold">{format(props.displayMonth, 'MMMM yyyy')}</h2>
                <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" onClick={() => handleMonthChange(new Date())}>Today</Button>
                    <Button variant="ghost" size="icon" onClick={() => handleMonthChange(subMonths(currentMonth, 1))}>
                        <ChevronLeft className="h-4 w-4" />
                    </Button>
                     <Button variant="ghost" size="icon" onClick={() => handleMonthChange(addMonths(currentMonth, 1))}>
                        <ChevronRight className="h-4 w-4" />
                    </Button>
                </div>
            </div>
        )
    }

    return (
        <Card>
            <CardHeader>
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                        <CardTitle>Delivery Time &amp; Store Pickup</CardTitle>
                        <CardDescription>
                            Manage your delivery and pickup schedule.
                        </CardDescription>
                    </div>
                    <div className="flex items-center gap-2">
                        <Button variant="outline">All Events</Button>
                        <Button variant="outline">Filter</Button>
                         <ToggleGroup type="single" defaultValue="month" variant="outline">
                            <ToggleGroupItem value="month">month</ToggleGroupItem>
                            <ToggleGroupItem value="week">week</ToggleGroupItem>
                            <ToggleGroupItem value="day">day</ToggleGroupItem>
                            <ToggleGroupItem value="list">list</ToggleGroupItem>
                        </ToggleGroup>
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    month={currentMonth}
                    onMonthChange={handleMonthChange}
                    className="p-0"
                    classNames={{
                        months: "flex flex-col sm:flex-row space-y-4 sm:space-x-4 sm:space-y-0",
                        month: "space-y-4 w-full",
                        table: "w-full border-collapse space-y-1",
                        head_row: "flex border",
                        head_cell:
                          "text-muted-foreground rounded-md w-full font-normal text-sm p-2 border-r",
                        row: "flex w-full mt-2",
                        cell: "h-24 w-full text-center text-sm p-1 relative [&:has([aria-selected].day-range-end)]:rounded-r-md [&:has([aria-selected].day-outside)]:bg-accent/50 [&:has([aria-selected])]:bg-accent first:[&:has([aria-selected])]:rounded-l-md last:[&:has([aria-selected])]:rounded-r-md focus-within:relative focus-within:z-20 border",
                        day: cn(
                          "h-full w-full p-2 justify-start items-start",
                          "hover:bg-accent hover:text-accent-foreground"
                        ),
                        day_selected:
                          "bg-yellow-100 text-yellow-900 hover:bg-yellow-100 hover:text-yellow-900 focus:bg-yellow-100 focus:text-yellow-900",
                        day_today: "bg-accent text-accent-foreground",
                        day_outside: "day-outside text-muted-foreground opacity-50",
                        day_disabled: "text-muted-foreground opacity-50",
                        day_range_middle:
                          "aria-selected:bg-accent aria-selected:text-accent-foreground",
                        day_hidden: "invisible",
                      }}
                    components={{
                       Caption: CustomCaption
                    }}
                />
            </CardContent>
        </Card>
    )
}

function BadgesView() {
    return (
        <Card>
            <CardHeader>
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                    <div>
                        <CardTitle className="text-3xl font-bold">Badges</CardTitle>
                        <CardDescription className="mt-2 max-w-2xl">
                           Vendors with a good selling history on our marketplace are identified by seller badges. These badges are visible on your shop front and serve as a sign of quality assurance for customers. They can also be used to verify your authenticity.
                        </CardDescription>
                    </div>
                    <Input placeholder="Search by badge name" className="max-w-xs" />
                </div>
            </CardHeader>
            <CardContent>
                <div className="flex justify-between items-center mb-4">
                    <Select defaultValue="all">
                        <SelectTrigger className="w-[180px]">
                            <SelectValue placeholder="All" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All</SelectItem>
                            <SelectItem value="acquired">Acquired</SelectItem>
                            <SelectItem value="not-acquired">Not Acquired</SelectItem>
                        </SelectContent>
                    </Select>
                    <span className="text-sm text-muted-foreground">1 items</span>
                </div>
                 <div className="border rounded-lg">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-1/3">Acquired Badge</TableHead>
                                <TableHead className="w-1/2">Description</TableHead>
                                <TableHead>Action</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            <TableRow>
                                <TableCell>
                                    <div className="flex items-center gap-4">
                                        <div className="bg-blue-600 text-white p-2 rounded-md w-12 h-12 flex items-center justify-center">
                                            <Image src="https://placehold.co/48x48.png" alt="Verified Seller Badge" width={48} height={48} data-ai-hint="badge icon" />
                                        </div>
                                        <div>
                                            <p className="font-semibold">Verified Seller</p>
                                            <p className="text-sm text-muted-foreground">Level: 0 of 2</p>
                                        </div>
                                    </div>
                                </TableCell>
                                <TableCell>When a vendor has verified their identity</TableCell>
                                <TableCell>
                                    <Button variant="outline">View</Button>
                                </TableCell>
                            </TableRow>
                             <TableRow>
                                <TableCell className="font-medium text-muted-foreground">Acquired Badge</TableCell>
                                <TableCell className="font-medium text-muted-foreground">Description</TableCell>
                                <TableCell className="font-medium text-muted-foreground">Action</TableCell>
                            </TableRow>
                        </TableBody>
                    </Table>
                </div>
            </CardContent>
             <CardFooter>
                 <div className="text-xs text-muted-foreground ml-auto">
                    1 items
                </div>
            </CardFooter>
        </Card>
    )
}

function ReviewsView() {
    const mockReviews = [
        {
            id: 'rev1',
            author: 'Jane Doe',
            product: 'Red Velvet Cake',
            productId: 'c1',
            rating: 5,
            comment: 'This was the best red velvet cake I have ever had! So moist and the frosting was perfect.',
            date: '2023-11-20'
        },
        {
            id: 'rev2',
            author: 'John Smith',
            product: 'Handcrafted Ceramic Mug',
            productId: '1',
            rating: 4,
            comment: 'Beautiful mug, great craftsmanship. A bit smaller than I expected, but still love it.',
            date: '2023-11-18'
        }
    ];

    return (
        <Card>
            <CardHeader>
                <CardTitle>Product Reviews</CardTitle>
                <CardDescription>
                    Manage and respond to reviews on your products.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Tabs defaultValue="all">
                    <TabsList>
                        <TabsTrigger value="all">All (2)</TabsTrigger>
                        <TabsTrigger value="pending">Pending (0)</TabsTrigger>
                        <TabsTrigger value="spam">Spam (0)</TabsTrigger>
                        <TabsTrigger value="trash">Trash (0)</TabsTrigger>
                    </TabsList>
                    <TabsContent value="all" className="mt-4">
                         <div className="border rounded-lg">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Author</TableHead>
                                        <TableHead className="w-[40%]">Comment</TableHead>
                                        <TableHead>In response to</TableHead>
                                        <TableHead>Rating</TableHead>
                                        <TableHead>Date</TableHead>
                                        <TableHead>Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {mockReviews.map(review => (
                                        <TableRow key={review.id}>
                                            <TableCell className="font-medium">{review.author}</TableCell>
                                            <TableCell>
                                                <p className="line-clamp-2">{review.comment}</p>
                                            </TableCell>
                                            <TableCell>
                                                <Link href={`/products/${review.productId}`} className="hover:underline text-primary">
                                                    {review.product}
                                                </Link>
                                            </TableCell>
                                            <TableCell>
                                                <div className="flex items-center gap-1">
                                                    <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                                                    {review.rating}
                                                </div>
                                            </TableCell>
                                            <TableCell>{review.date}</TableCell>
                                            <TableCell>
                                                 <DropdownMenu>
                                                    <DropdownMenuTrigger asChild>
                                                        <Button aria-haspopup="true" size="icon" variant="ghost">
                                                            <MoreHorizontal className="h-4 w-4" />
                                                            <span className="sr-only">Toggle menu</span>
                                                        </Button>
                                                    </DropdownMenuTrigger>
                                                    <DropdownMenuContent align="end">
                                                        <DropdownMenuItem>Approve</DropdownMenuItem>
                                                        <DropdownMenuItem>Reply</DropdownMenuItem>
                                                        <DropdownMenuItem>Spam</DropdownMenuItem>
                                                        <DropdownMenuItem className="text-destructive">
                                                            <Trash2 className="mr-2 h-4 w-4"/> Delete
                                                        </DropdownMenuItem>
                                                    </DropdownMenuContent>
                                                </DropdownMenu>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                         </div>
                    </TabsContent>
                </Tabs>
            </CardContent>
        </Card>
    );
}

function WithdrawView() {
    const mockWithdrawals = [
        { id: 'w1', amount: 500, status: 'Completed', date: '2023-11-15', method: 'Bank Transfer' },
        { id: 'w2', amount: 250, status: 'Pending', date: '2023-11-22', method: 'PayPal' },
    ];
    const getStatusBadgeVariant = (status: string) => {
        switch (status) {
            case 'Completed': return 'default';
            case 'Pending': return 'secondary';
            case 'Failed': return 'destructive';
            default: return 'outline';
        }
    };
    return (
        <div className="space-y-6">
             <Card>
                <CardHeader>
                    <CardTitle>Withdrawal</CardTitle>
                    <CardDescription>Request a withdrawal of your earnings.</CardDescription>
                </CardHeader>
                <CardContent className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                        <div className="p-4 rounded-lg bg-secondary">
                            <p className="text-sm text-secondary-foreground">Available Balance</p>
                            <p className="text-3xl font-bold">$1,250.75</p>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="withdraw-amount">Amount</Label>
                            <Input id="withdraw-amount" type="number" placeholder="Enter amount" />
                        </div>
                        <div className="space-y-2">
                             <Label htmlFor="payment-method">Payment Method</Label>
                             <Select>
                                <SelectTrigger id="payment-method">
                                    <SelectValue placeholder="Select payment method" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="bank">Bank Transfer (...1234)</SelectItem>
                                    <SelectItem value="paypal">PayPal (user@example.com)</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <Button className="w-full">
                            <Upload className="mr-2 h-4 w-4" />
                            Request Withdrawal
                        </Button>
                    </div>
                     <div className="space-y-4">
                        <p className="text-sm text-muted-foreground">
                            Minimum withdrawal amount: $50.00.
                            <br />
                            Withdrawals are processed within 3-5 business days.
                            <br />
                            <Link href="#" className="text-primary hover:underline">View payment settings</Link>
                        </p>
                    </div>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Withdrawal History</CardTitle>
                </CardHeader>
                <CardContent>
                     <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Amount</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Method</TableHead>
                                <TableHead className="text-right">Date</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {mockWithdrawals.map(w => (
                                <TableRow key={w.id}>
                                    <TableCell className="font-medium">${w.amount.toFixed(2)}</TableCell>
                                    <TableCell>
                                        <Badge variant={getStatusBadgeVariant(w.status)}>{w.status}</Badge>
                                    </TableCell>
                                    <TableCell>{w.method}</TableCell>
                                    <TableCell className="text-right">{w.date}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    )
}

function StaffView() {
    type Staff = {
        id: string;
        firstName: string;
        lastName: string;
        email: string;
        role: string;
        phone: string;
        registeredDate: string;
        avatar?: string | null;
        profileEnabled: boolean;
        employeeEnabled: boolean;
        status: 'Available' | 'Unavailable';
    };
    
    const mockStaffList: Staff[] = [
        { id: 'staff1', firstName: 'Alice', lastName: 'Johnson', email: 'alice@example.com', role: 'Store Manager', registeredDate: '2023-11-01', phone: '+1 (555) 111-2222', profileEnabled: true, employeeEnabled: true, avatar: 'https://placehold.co/40x40.png', status: 'Available' },
        { id: 'staff2', firstName: 'Bob', lastName: 'Williams', email: 'bob@example.com', role: 'Order Fulfillment', registeredDate: '2023-11-10', phone: '+1 (555) 333-4444', profileEnabled: false, employeeEnabled: true, avatar: 'https://placehold.co/40x40.png', status: 'Unavailable' },
    ];

    // Mock vendor services. In a real app, this would be fetched.
    const vendorServices = [
        { id: 'service1', name: 'Wedding Photography'},
        { id: 'service2', name: 'Cake Decoration'},
        { id: 'service3', name: 'Consultation'},
    ];
    
    const [staffList, setStaffList] = useState<Staff[]>(mockStaffList);
    const [isAddStaffDialogOpen, setIsAddStaffDialogOpen] = useState(false);
    const [editingStaff, setEditingStaff] = useState<Staff | null>(null);
    const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
    const [isEnableProfileDialogOpen, setIsEnableProfileDialogOpen] = useState(false);
    const [staffToEnable, setStaffToEnable] = useState<Staff | null>(null);
    const [passwordOption, setPasswordOption] = useState("auto");
    type Day = 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday';
    type Schedule = Record<Day, { active: boolean; start: string; end: string }>;

    const initialSchedule: Schedule = {
        monday: { active: true, start: '09:00', end: '17:00' },
        tuesday: { active: true, start: '09:00', end: '17:00' },
        wednesday: { active: true, start: '09:00', end: '17:00' },
        thursday: { active: true, start: '09:00', end: '17:00' },
        friday: { active: true, start: '09:00', end: '17:00' },
        saturday: { active: false, start: '10:00', end: '14:00' },
        sunday: { active: false, start: '10:00', end: '14:00' },
    };

    const [schedule, setSchedule] = useState<Schedule>(initialSchedule);

    const handleScheduleChange = (day: Day, field: keyof Schedule[Day], value: string | boolean) => {
        setSchedule(prev => ({
            ...prev,
            [day]: { ...prev[day], [field]: value }
        }));
    };
    
    const copyToAll = (fromDay: Day) => {
        const fromSchedule = schedule[fromDay];
        const newSchedule = { ...schedule };
        (Object.keys(newSchedule) as Day[]).forEach(day => {
            newSchedule[day] = { ...fromSchedule };
        });
        setSchedule(newSchedule);
    };

    const handleOpenAddDialog = (staff: Staff | null = null) => {
        setEditingStaff(staff);
        setAvatarPreview(staff?.avatar || null);
        setIsAddStaffDialogOpen(true);
    };

    const handleOpenEnableDialog = (staff: Staff) => {
        setStaffToEnable(staff);
        setIsEnableProfileDialogOpen(true);
    };

    const handleSaveStaff = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const staffData = {
            firstName: formData.get('firstName') as string,
            lastName: formData.get('lastName') as string,
            email: formData.get('email') as string,
            phone: formData.get('phone') as string,
            avatar: avatarPreview,
        };

        if (editingStaff) {
            setStaffList(staffList.map(s => s.id === editingStaff.id ? { ...s, ...staffData } : s));
        } else {
            const newStaff: Staff = {
                ...staffData,
                id: `staff${Date.now()}`,
                role: '', // Set a default role or get from form
                registeredDate: new Date().toISOString().split('T')[0],
                profileEnabled: false,
                employeeEnabled: true,
                status: 'Available',
            };
            setStaffList([...staffList, newStaff]);
        }
        setIsAddStaffDialogOpen(false);
        setEditingStaff(null);
        setAvatarPreview(null);
    };

    const handleDeleteStaff = (id: string) => {
        setStaffList(staffList.filter(s => s.id !== id));
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setAvatarPreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };
    
    const toggleStaffProperty = (id: string, property: 'employeeEnabled') => {
        setStaffList(staffList.map(s => s.id === id ? { ...s, [property]: !s[property] } : s));
    }
    
    const handleEnableProfile = () => {
        if (!staffToEnable) return;
        setStaffList(staffList.map(s => s.id === staffToEnable.id ? { ...s, profileEnabled: true } : s));
        setIsEnableProfileDialogOpen(false);
        setStaffToEnable(null);
    }

    const getStatusBadgeVariant = (status: Staff['status']) => {
        switch (status) {
            case 'Available': return 'default';
            case 'Unavailable': return 'destructive';
            default: return 'outline';
        }
    };

    return (
        <>
        <Card>
            <CardHeader>
                <div className="flex items-center justify-between">
                    <div>
                        <CardTitle>Staff Management</CardTitle>
                        <CardDescription>
                            Add and manage staff members for your store.
                        </CardDescription>
                    </div>
                    <Button size="sm" className="gap-1" onClick={() => handleOpenAddDialog()}>
                        <PlusCircle className="h-4 w-4" />
                        Add Employee
                    </Button>
                </div>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Name</TableHead>
                            <TableHead className="w-[30%]">Contact</TableHead>
                            <TableHead>Role</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Registered Date</TableHead>
                            <TableHead><span className="sr-only">Actions</span></TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {staffList.map((staff) => (
                            <TableRow key={staff.id}>
                                <TableCell className="font-medium">
                                    <div className="flex items-center gap-2">
                                        <Avatar className="h-8 w-8">
                                            <AvatarImage src={staff.avatar || undefined} data-ai-hint="person face" />
                                            <AvatarFallback>{staff.firstName.charAt(0)}{staff.lastName.charAt(0)}</AvatarFallback>
                                        </Avatar>
                                        <span>{staff.firstName} {staff.lastName}</span>
                                    </div>
                                </TableCell>
                                <TableCell>
                                    <div className="text-sm">{staff.email}</div>
                                    <div className="text-xs text-muted-foreground">{staff.phone}</div>
                                </TableCell>
                                <TableCell>{staff.role}</TableCell>
                                <TableCell>
                                    <Badge variant={getStatusBadgeVariant(staff.status)}>{staff.status}</Badge>
                                </TableCell>
                                <TableCell>{staff.registeredDate}</TableCell>
                                <TableCell>
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button aria-haspopup="true" size="icon" variant="ghost">
                                                <MoreHorizontal className="h-4 w-4" />
                                                <span className="sr-only">Toggle menu</span>
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end">
                                            <DropdownMenuItem onSelect={() => handleOpenAddDialog(staff)}>
                                                <Edit className="mr-2 h-4 w-4" />
                                                <span>Edit Employee</span>
                                            </DropdownMenuItem>
                                            
                                            {staff.profileEnabled ? (
                                                <DropdownMenuItem>
                                                    <KeyRound className="mr-2 h-4 w-4" />
                                                    <span>Reset Password</span>
                                                </DropdownMenuItem>
                                            ) : (
                                                <DropdownMenuItem onSelect={() => handleOpenEnableDialog(staff)}>
                                                    <User className="mr-2 h-4 w-4" />
                                                    <span>Enable Profile</span>
                                                </DropdownMenuItem>
                                            )}

                                            <DropdownMenuItem onSelect={() => toggleStaffProperty(staff.id, 'employeeEnabled')}>
                                                <UserX className="mr-2 h-4 w-4" />
                                                <span>{staff.employeeEnabled ? 'Disable Employee' : 'Enable Employee'}</span>
                                            </DropdownMenuItem>
                                            <DropdownMenuItem>
                                                <Shield className="mr-2 h-4 w-4" />
                                                <span>Permissions</span>
                                            </DropdownMenuItem>
                                            <DropdownMenuSeparator />
                                            <DropdownMenuItem onSelect={() => handleDeleteStaff(staff.id)} className="text-destructive">
                                                <Trash2 className="mr-2 h-4 w-4" />
                                                <span>Delete Employee</span>
                                            </DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
            
        <Dialog open={isAddStaffDialogOpen} onOpenChange={setIsAddStaffDialogOpen}>
            <DialogContent className="sm:max-w-[48rem]">
                <form onSubmit={handleSaveStaff}>
                    <DialogHeader>
                        <DialogTitle>{editingStaff ? 'Edit Employee' : 'Add Employee'}</DialogTitle>
                    </DialogHeader>
                    <div className="py-6 max-h-[70vh] overflow-y-auto px-1">
                        <Accordion type="multiple" defaultValue={['employee-info']} className="w-full space-y-4">
                            <AccordionItem value="employee-info">
                                <AccordionTrigger className="text-lg font-medium p-4 bg-gray-50 rounded-t-lg">Employee Info</AccordionTrigger>
                                <AccordionContent className="border border-t-0 rounded-b-lg p-6 shadow-sm bg-white space-y-8">
                                    <div className="grid md:grid-cols-3 gap-8 items-start">
                                        <div className="md:col-span-1 flex flex-col items-center">
                                            <label htmlFor="avatar-upload" className="w-32 h-32 rounded-full border-2 border-dashed flex flex-col items-center justify-center text-center text-muted-foreground cursor-pointer hover:bg-accent relative overflow-hidden">
                                                {avatarPreview ? (
                                                    <Image src={avatarPreview} alt="Avatar Preview" layout="fill" objectFit="cover" />
                                                ) : (
                                                    <>
                                                        <UploadCloud className="w-8 h-8 mb-1" />
                                                        <span className="text-xs">Upload Photo</span>
                                                    </>
                                                )}
                                            </label>
                                            <input id="avatar-upload" type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
                                        </div>
                                        <div className="md:col-span-2 space-y-4">
                                             <div className="grid grid-cols-2 gap-4">
                                                <div className="space-y-1">
                                                    <Label htmlFor="firstName">First Name*</Label>
                                                    <Input id="firstName" name="firstName" placeholder="Enter first name" defaultValue={editingStaff?.firstName} required />
                                                </div>
                                                <div className="space-y-1">
                                                    <Label htmlFor="lastName">Last Name*</Label>
                                                    <Input id="lastName" name="lastName" placeholder="Enter last name" defaultValue={editingStaff?.lastName} required />
                                                </div>
                                            </div>
                                            <div className="space-y-1">
                                                <Label htmlFor="email">Email*</Label>
                                                <Input id="email" name="email" type="email" placeholder="example@yourcompany.com" defaultValue={editingStaff?.email} required />
                                            </div>
                                            <div className="space-y-1">
                                                <Label htmlFor="phone">Phone</Label>
                                                <div className="flex gap-2">
                                                    <Select defaultValue="+1">
                                                        <SelectTrigger className="w-24"><SelectValue /></SelectTrigger>
                                                        <SelectContent>
                                                            <SelectItem value="+1">🇺🇸 +1</SelectItem>
                                                            <SelectItem value="+44">🇬🇧 +44</SelectItem>
                                                            <SelectItem value="+234">🇳🇬 +234</SelectItem>
                                                        </SelectContent>
                                                    </Select>
                                                    <Input id="phone" name="phone" type="tel" placeholder="Phone number" defaultValue={editingStaff?.phone} className="flex-1" />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </AccordionContent>
                            </AccordionItem>

                            {vendorServices.length > 0 && (
                                 <AccordionItem value="assigned-services">
                                    <AccordionTrigger className="text-lg font-medium p-4 bg-gray-50 rounded-t-lg">Assigned Services</AccordionTrigger>
                                    <AccordionContent className="border border-t-0 rounded-b-lg p-6 shadow-sm bg-white">
                                        <p className="text-muted-foreground text-sm mb-4">Select the services this employee is authorized to perform.</p>
                                        <div className="space-y-2">
                                            {vendorServices.map(service => (
                                                <div key={service.id} className="flex items-center space-x-2">
                                                    <Checkbox id={`service-${service.id}`} />
                                                    <Label htmlFor={`service-${service.id}`} className="font-normal">{service.name}</Label>
                                                </div>
                                            ))}
                                        </div>
                                    </AccordionContent>
                                </AccordionItem>
                            )}

                            <AccordionItem value="role-permissions">
                                <AccordionTrigger className="text-lg font-medium p-4 bg-gray-50 rounded-t-lg">Role and Permissions</AccordionTrigger>
                                <AccordionContent className="border border-t-0 rounded-b-lg p-6 shadow-sm bg-white">
                                    <div className="space-y-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="employee-role">Role</Label>
                                            <Select defaultValue={editingStaff?.role}>
                                                <SelectTrigger id="employee-role"><SelectValue placeholder="Select a role" /></SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="Store Manager">Store Manager</SelectItem>
                                                    <SelectItem value="Order Fulfillment">Order Fulfillment</SelectItem>
                                                    <SelectItem value="Customer Support">Customer Support</SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </div>
                                        <div className="space-y-2">
                                            <Label>Permissions</Label>
                                            <div className="grid grid-cols-2 gap-2">
                                                <div className="flex items-center space-x-2"><Checkbox id="perm-products" /><Label htmlFor="perm-products" className="font-normal">Manage Products</Label></div>
                                                <div className="flex items-center space-x-2"><Checkbox id="perm-orders" /><Label htmlFor="perm-orders" className="font-normal">Manage Orders</Label></div>
                                                <div className="flex items-center space-x-2"><Checkbox id="perm-bookings" /><Label htmlFor="perm-bookings" className="font-normal">Manage Bookings</Label></div>
                                                <div className="flex items-center space-x-2"><Checkbox id="perm-customers" /><Label htmlFor="perm-customers" className="font-normal">View Customers</Label></div>
                                            </div>
                                        </div>
                                    </div>
                                </AccordionContent>
                            </AccordionItem>
                            
                            <AccordionItem value="schedule">
                                <AccordionTrigger className="text-lg font-medium p-4 bg-gray-50 rounded-t-lg">Schedule</AccordionTrigger>
                                <AccordionContent className="border border-t-0 rounded-b-lg p-6 shadow-sm bg-white">
                                <div className="space-y-4">
                                    <p className="text-muted-foreground text-sm">Set the working hours for this employee.</p>
                                    <div className="space-y-2">
                                        {(Object.keys(schedule) as Day[]).map((day, index) => (
                                            <div key={day} className="grid grid-cols-[1fr_auto_auto_auto] items-center gap-2">
                                                <div className="flex items-center gap-2">
                                                    <Checkbox
                                                        id={`active-${day}`}
                                                        checked={schedule[day].active}
                                                        onCheckedChange={(checked) => handleScheduleChange(day, 'active', !!checked)}
                                                    />
                                                    <Label htmlFor={`active-${day}`} className="capitalize">{day}</Label>
                                                </div>
                                                <Input
                                                    type="time"
                                                    value={schedule[day].start}
                                                    onChange={(e) => handleScheduleChange(day, 'start', e.target.value)}
                                                    disabled={!schedule[day].active}
                                                />
                                                <span>-</span>
                                                <div className="flex items-center gap-1">
                                                <Input
                                                    type="time"
                                                    value={schedule[day].end}
                                                    onChange={(e) => handleScheduleChange(day, 'end', e.target.value)}
                                                    disabled={!schedule[day].active}
                                                />
                                                {index === 0 && 
                                                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => copyToAll(day)}>
                                                        <Copy className="h-4 w-4" />
                                                    </Button>
                                                }
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                </AccordionContent>
                            </AccordionItem>

                        </Accordion>
                    </div>
                    <DialogFooter className="py-4 px-1 border-t">
                        <DialogClose asChild><Button type="button" variant="outline">Cancel</Button></DialogClose>
                        <Button type="submit">{editingStaff ? 'Save Changes' : 'Add Employee'}</Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
        
        {/* Enable Profile Dialog */}
        <Dialog open={isEnableProfileDialogOpen} onOpenChange={setIsEnableProfileDialogOpen}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Enable Profile</DialogTitle>
                </DialogHeader>
                {staffToEnable && (
                    <div className="py-4 space-y-6">
                        <div className="flex items-center gap-4 p-4 border rounded-md bg-muted">
                            <Avatar className="h-12 w-12">
                                <AvatarImage src={staffToEnable.avatar || undefined} data-ai-hint="person face" />
                                <AvatarFallback>{staffToEnable.firstName.charAt(0)}{staffToEnable.lastName.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div>
                                <p className="font-semibold">{staffToEnable.firstName} {staffToEnable.lastName}</p>
                                <p className="text-sm text-muted-foreground">{staffToEnable.email}</p>
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label>Password</Label>
                            <RadioGroup value={passwordOption} onValueChange={setPasswordOption} className="space-y-2">
                                <div className="flex items-center space-x-2">
                                    <RadioGroupItem value="auto" id="auto-pass" />
                                    <Label htmlFor="auto-pass" className="font-normal">Auto-generate password</Label>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <RadioGroupItem value="manual" id="manual-pass" />
                                    <Label htmlFor="manual-pass" className="font-normal">Create password manually</Label>
                                </div>
                            </RadioGroup>
                            {passwordOption === 'manual' && <Input type="password" placeholder="Enter password" className="mt-2" />}
                        </div>
                        <Separator />
                         <div className="space-y-2">
                             <div className="flex items-center space-x-2">
                                <Checkbox id="require-change" />
                                <Label htmlFor="require-change" className="font-normal">Require user to choose new password on first login</Label>
                             </div>
                             <div className="flex items-center space-x-2">
                                <Checkbox id="send-login" defaultChecked />
                                <Label htmlFor="send-login" className="font-normal">Send login information to the user</Label>
                             </div>
                        </div>
                    </div>
                )}
                <DialogFooter>
                    <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
                    <Button onClick={handleEnableProfile}>Send</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
        </>
    );
}

function VerificationView() {
    const verificationItems = [
      { id: 'passport', label: 'Passport', required: false },
      { id: 'national_id', label: 'National ID', required: false },
      { id: 'driving_license', label: 'Driving License', required: false },
      { id: 'address', label: 'Address', required: true },
      { id: 'company', label: 'Company', required: true },
    ];

    return (
        <Card>
            <CardHeader>
                <CardTitle>Verification Center</CardTitle>
                <CardDescription>
                    Complete these verification steps to increase trust and unlock features.
                </CardDescription>
            </CardHeader>
            <CardContent className="divide-y divide-border">
                {verificationItems.map((item) => (
                    <div key={item.id} className="py-4 flex items-center justify-between">
                        <div>
                            <h4 className="font-medium">
                                {item.label}
                                {item.required && <span className="text-destructive ml-1">(Required)</span>}
                            </h4>
                        </div>
                        <Button>Start Verification</Button>
                    </div>
                ))}
            </CardContent>
        </Card>
    );
}

function StoreSeoView() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Store SEO</CardTitle>
                <CardDescription>
                    Optimize your store for search engines and social media.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Tabs defaultValue="general">
                    <TabsList>
                        <TabsTrigger value="general">General SEO</TabsTrigger>
                        <TabsTrigger value="facebook">Facebook</TabsTrigger>
                        <TabsTrigger value="twitter">Twitter</TabsTrigger>
                    </TabsList>
                    <TabsContent value="general" className="mt-6 space-y-6">
                        <div className="space-y-2">
                            <Label htmlFor="seo-title">SEO Title</Label>
                            <Input id="seo-title" placeholder="Enter SEO title for your store" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="seo-meta-desc">Meta Description</Label>
                            <Textarea id="seo-meta-desc" placeholder="Enter a meta description (max 160 characters)" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="seo-meta-keywords">Meta Keywords</Label>
                            <Input id="seo-meta-keywords" placeholder="Enter keywords separated by commas" />
                        </div>
                    </TabsContent>
                    <TabsContent value="facebook" className="mt-6 space-y-6">
                         <div className="space-y-2">
                            <Label htmlFor="fb-title">Facebook Title</Label>
                            <Input id="fb-title" placeholder="Enter title for Facebook sharing" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="fb-desc">Facebook Description</Label>
                            <Textarea id="fb-desc" placeholder="Enter description for Facebook sharing" />
                        </div>
                        <div className="space-y-2">
                             <Label htmlFor="fb-image">Facebook Image</Label>
                            <div className="flex items-center justify-center w-full">
                                <label htmlFor="fb-image-upload" className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100">
                                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                        <UploadCloud className="w-8 h-8 mb-2 text-gray-500" />
                                        <p className="mb-2 text-sm text-gray-500"><span className="font-semibold">Click to upload</span></p>
                                        <p className="text-xs text-gray-500">Recommended size: 1200x630</p>
                                    </div>
                                    <input id="fb-image-upload" type="file" className="hidden" />
                                </label>
                            </div>
                        </div>
                    </TabsContent>
                    <TabsContent value="twitter" className="mt-6 space-y-6">
                        <div className="space-y-2">
                            <Label htmlFor="twitter-title">Twitter Title</Label>
                            <Input id="twitter-title" placeholder="Enter title for Twitter sharing" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="twitter-desc">Twitter Description</Label>
                            <Textarea id="twitter-desc" placeholder="Enter description for Twitter sharing" />
                        </div>
                         <div className="space-y-2">
                             <Label htmlFor="twitter-image">Twitter Image</Label>
                             <div className="flex items-center justify-center w-full">
                                <label htmlFor="twitter-image-upload" className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100">
                                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                        <UploadCloud className="w-8 h-8 mb-2 text-gray-500" />
                                        <p className="mb-2 text-sm text-gray-500"><span className="font-semibold">Click to upload</span></p>
                                        <p className="text-xs text-gray-500">Recommended size: 1024x512</p>
                                    </div>
                                    <input id="twitter-image-upload" type="file" className="hidden" />
                                </label>
                            </div>
                        </div>
                    </TabsContent>
                </Tabs>
                <div className="flex justify-end mt-6">
                    <Button>Save Changes</Button>
                </div>
            </CardContent>
        </Card>
    );
}

function PaymentSettingsView() {
    const [defaultMethod, setDefaultMethod] = useState("bank");
    type Country = 'USA' | 'Nigeria' | 'UK' | 'Canada';

    const [selectedCountry, setSelectedCountry] = useState<Country>('Nigeria');

    const bankFieldConfigs: Record<Country, { name: string; label: string; placeholder: string }[]> = {
        'USA': [
            { name: 'accountHolder', label: 'Account Holder Name', placeholder: 'John Doe' },
            { name: 'accountNumber', label: 'Account Number', placeholder: '123456789' },
            { name: 'routingNumber', label: 'Routing Number', placeholder: '110000000' }
        ],
        'Nigeria': [
            { name: 'accountHolder', label: 'Account Holder Name', placeholder: 'Tunde Oladipo' },
            { name: 'accountNumber', label: 'Account Number (NUBAN)', placeholder: '0123456789' },
            { name: 'bankName', label: 'Bank Name', placeholder: 'GTBank' }
        ],
        'UK': [
            { name: 'accountHolder', label: 'Account Holder Name', placeholder: 'Jane Smith' },
            { name: 'accountNumber', label: 'Account Number', placeholder: '12345678' },
            { name: 'sortCode', label: 'Sort Code', placeholder: '12-34-56' }
        ],
        'Canada': [
            { name: 'accountHolder', label: 'Account Holder Name', placeholder: 'John Appleseed' },
            { name: 'institutionNumber', label: 'Institution Number', placeholder: '001' },
            { name: 'transitNumber', label: 'Transit Number', placeholder: '12345' },
            { name: 'accountNumber', label: '1234567', placeholder: 'Account Number' },
        ]
    };

    const BankForm = () => {
        const fields = bankFieldConfigs[selectedCountry];

        return (
            <div className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="country">Country</Label>
                    <Select value={selectedCountry} onValueChange={(value) => setSelectedCountry(value as Country)}>
                        <SelectTrigger id="country">
                            <SelectValue placeholder="Select country" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="USA">United States</SelectItem>
                            <SelectItem value="Nigeria">Nigeria</SelectItem>
                            <SelectItem value="UK">United Kingdom</SelectItem>
                            <SelectItem value="Canada">Canada</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                {fields.map(field => (
                     <div className="space-y-2" key={field.name}>
                        <Label htmlFor={field.name}>{field.label}</Label>
                        <Input id={field.name} placeholder={field.placeholder} />
                    </div>
                ))}
                 <div className="flex justify-end">
                    <Button>Save Bank Details</Button>
                </div>
            </div>
        )
    };
    
    const PayPalForm = () => (
        <div className="space-y-4">
             <div className="space-y-2">
                <Label htmlFor="paypal-email">PayPal Email</Label>
                <Input id="paypal-email" type="email" placeholder="you@example.com" />
            </div>
            <div className="flex justify-end">
                <Button>Save PayPal</Button>
            </div>
        </div>
    );

    const StripeForm = () => (
        <div className="text-center py-8">
            <p className="text-muted-foreground mb-4">Connect your Stripe account to receive payments securely.</p>
            <Button>Connect with Stripe</Button>
        </div>
    );

    return (
        <Card>
            <CardHeader>
                <CardTitle>Payment Settings</CardTitle>
                <CardDescription>Manage your withdrawal payment methods.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="grid md:grid-cols-3 gap-8">
                    <div className="md:col-span-1">
                        <h3 className="font-semibold mb-4">Withdrawal Methods</h3>
                        <p className="text-sm text-muted-foreground mb-4">
                            Set up and manage the payment methods for withdrawing your earnings. You can set a default method for all withdrawals.
                        </p>
                        <RadioGroup value={defaultMethod} onValueChange={setDefaultMethod} className="space-y-2">
                            <div className="flex items-center space-x-2">
                                <RadioGroupItem value="bank" id="bank" />
                                <Label htmlFor="bank">Bank Account (...1234)</Label>
                            </div>
                             <div className="flex items-center space-x-2">
                                <RadioGroupItem value="paypal" id="paypal" />
                                <Label htmlFor="paypal">PayPal</Label>
                            </div>
                        </RadioGroup>
                    </div>
                    <div className="md:col-span-2">
                         <Tabs defaultValue="bank">
                            <TabsList className="grid w-full grid-cols-3">
                                <TabsTrigger value="bank"><Banknote className="mr-2 h-4 w-4"/>Bank</TabsTrigger>
                                <TabsTrigger value="paypal">PayPal</TabsTrigger>
                                <TabsTrigger value="stripe">Stripe</TabsTrigger>
                            </TabsList>
                            <TabsContent value="bank" className="mt-6">
                                <BankForm />
                            </TabsContent>
                             <TabsContent value="paypal" className="mt-6">
                                <PayPalForm />
                            </TabsContent>
                             <TabsContent value="stripe" className="mt-6">
                                <StripeForm />
                            </TabsContent>
                        </Tabs>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}

function StoreSettingsView() {
    type Country = 'USA' | 'Nigeria' | 'UK' | 'Canada';
    type DayOfWeek = 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday';
    type Schedule = Record<DayOfWeek, { open: boolean; start: string; end: string }>;
    type Industry = {
        name: string;
        icon: React.ElementType;
        subIndustries: string[];
    };

    const businessIndustries: Industry[] = [
        { name: 'Retail', icon: Store, subIndustries: ['Clothing', 'Electronics', 'Groceries', 'Home Goods', 'Automobile', 'General'] },
        { name: 'Event', icon: PartyPopper, subIndustries: ['Wedding Planning', 'Corporate Events', 'Concerts', 'Parties', 'General'] },
        { name: 'Logistics', icon: Truck, subIndustries: ['Delivery Services', 'Warehousing', 'Freight Forwarding', 'General'] },
        { name: 'Catering', icon: Utensils, subIndustries: ['Corporate Catering', 'Wedding Catering', 'Private Events', 'Food Truck', 'Bakery', 'General'] },
        { name: 'Digital Services', icon: Laptop, subIndustries: ['Web Design', 'Digital Marketing', 'Software Development', 'Branding', 'General'] },
        { name: 'Salons', icon: Scissors, subIndustries: ['Barbershop', 'Spa salons', 'Nail salons', 'Beauty salons', 'Other', 'General'] },
        { name: 'Sports and Training', icon: Dumbbell, subIndustries: ['Gym', 'Personal Trainer', 'Yoga Studio', 'Dance Studio', 'General'] },
        { name: 'Healthcare', icon: HeartPulse, subIndustries: ['Clinic', 'Dentist', 'Physical Therapist', 'Chiropractor', 'General'] },
        { name: 'Professional services', icon: BriefcaseBusiness, subIndustries: ['Lawyer', 'Accountant', 'Consultant', 'Photographer', 'Insurance', 'General'] },
        { name: 'Real Estate', icon: Home, subIndustries: ['Residential', 'Commercial', 'Rental', 'General'] },
        { name: 'Personal services', icon: UserRound, subIndustries: ['Tutor', 'Coach', 'Pet Grooming', 'Cleaning Services', 'General'] },
        { name: 'Education and Consulting', icon: GraduationCap, subIndustries: ['Language School', 'Music Lessons', 'Business Consulting', 'General'] },
        { name: 'Administrations and Officials', icon: Landmark, subIndustries: ['Government Office', 'Embassy', 'Notary', 'General'] },
        { name: 'Other', icon: PlusCircle, subIndustries: ['Other', 'General'] },
    ];

    const [selectedAddressCountry, setSelectedAddressCountry] = useState<Country>('Nigeria');
    const [vacationDateRange, setVacationDateRange] = useState<DateRange | undefined>();
    const [selectedIndustry, setSelectedIndustry] = useState<{ main: string; sub: string } | null>(null);
    const [industryPopoverOpen, setIndustryPopoverOpen] = useState(false);
    const [activeSubIndustry, setActiveSubIndustry] = useState<Industry | null>(null);

    const [logoPreview, setLogoPreview] = useState<string | null>(null);
    const [bannerPreviews, setBannerPreviews] = useState<string[]>([]);
    const [storeTags, setStoreTags] = useState<string[]>(['Cakes', 'Pastries', 'Desserts']);
    const [tagInput, setTagInput] = useState('');
    const [schedule, setSchedule] = useState<Schedule>({
        monday: { open: true, start: '09:00', end: '18:00' },
        tuesday: { open: true, start: '09:00', end: '18:00' },
        wednesday: { open: true, start: '09:00', end: '18:00' },
        thursday: { open: true, start: '09:00', end: '18:00' },
        friday: { open: true, start: '09:00', end: '18:00' },
        saturday: { open: false, start: '10:00', end: '16:00' },
        sunday: { open: false, start: '10:00', end: '16:00' },
    });

    const handleScheduleChange = (day: DayOfWeek, field: 'open' | 'start' | 'end', value: string | boolean) => {
        setSchedule(prev => ({
            ...prev,
            [day]: { ...prev[day], [field]: value }
        }));
    };

    const copyScheduleToAll = (fromDay: DayOfWeek) => {
        const fromSchedule = schedule[fromDay];
        const newSchedule = { ...schedule };
        (Object.keys(newSchedule) as DayOfWeek[]).forEach(day => {
            newSchedule[day] = { ...fromSchedule };
        });
        setSchedule(newSchedule);
    };

    const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setLogoPreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };
    
    const handleBannersChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            const files = Array.from(e.target.files);
            const newPreviews = files.map(file => URL.createObjectURL(file));
            setBannerPreviews(prev => [...prev, ...newPreviews]);
        }
    };

    const removeBanner = (index: number) => {
        setBannerPreviews(prev => prev.filter((_, i) => i !== index));
    }


    const handleTagInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter' || e.key === ',') {
            e.preventDefault();
            const newTag = tagInput.trim();
            if (newTag && !storeTags.includes(newTag)) {
                setStoreTags([...storeTags, newTag]);
            }
            setTagInput('');
        }
    };

    const removeTag = (tagToRemove: string) => {
        setStoreTags(storeTags.filter(tag => tag !== tagToRemove));
    };

    const addressFieldConfigs: Record<Country, { name: string; label: string; placeholder: string; className?: string }[]> = {
        'USA': [
            { name: 'address1', label: 'Street Address', placeholder: '123 Main St', className: 'md:col-span-2' },
            { name: 'city', label: 'City', placeholder: 'San Francisco' },
            { name: 'state', label: 'State', placeholder: 'CA' },
            { name: 'zip', label: 'ZIP Code', placeholder: '94103' }
        ],
        'Nigeria': [
            { name: 'address1', label: 'Street Address', placeholder: '2 Barrister Aliu Street, Ologo Estate', className: 'md:col-span-2' },
            { name: 'city', label: 'City', placeholder: 'Lagos' },
            { name: 'state', label: 'State', placeholder: 'Lagos' },
        ],
        'UK': [
            { name: 'address1', label: 'Street Address', placeholder: '10 Downing St', className: 'md:col-span-2' },
            { name: 'city', label: 'Town/City', placeholder: 'London' },
            { name: 'postcode', label: 'Postcode', placeholder: 'SW1A 2AA' }
        ],
        'Canada': [
            { name: 'address1', label: 'Street Address', placeholder: '1600 Amphitheatre Parkway', className: 'md:col-span-2' },
            { name: 'city', label: 'City', placeholder: 'Mountain View' },
            { name: 'province', label: 'Province', placeholder: 'ON' },
            { name: 'postalCode', label: 'M5V 2T6', placeholder: 'Postal Code' }
        ]
    };
    
    const AddressForm = () => {
        const fields = addressFieldConfigs[selectedAddressCountry];
        return (
            <div className="space-y-4">
                 <div className="space-y-2">
                    <Label htmlFor="country">Country</Label>
                    <Select value={selectedAddressCountry} onValueChange={(value) => setSelectedAddressCountry(value as Country)}>
                        <SelectTrigger id="country">
                            <SelectValue placeholder="Select country" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="USA">United States</SelectItem>
                            <SelectItem value="Nigeria">Nigeria</SelectItem>
                            <SelectItem value="UK">United Kingdom</SelectItem>
                            <SelectItem value="Canada">Canada</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {fields.map(field => (
                        <div className={cn("space-y-2", field.className)} key={field.name}>
                            <Label htmlFor={`store-address-${field.name}`}>{field.label}</Label>
                            <Input id={`store-address-${field.name}`} placeholder={field.placeholder} />
                        </div>
                    ))}
                </div>
            </div>
        )
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Store Settings</CardTitle>
                <CardDescription>Update your store's information and appearance.</CardDescription>
            </CardHeader>
            <CardContent>
                <Accordion type="multiple" defaultValue={['store-information']} className="w-full space-y-4">
                    <AccordionItem value="store-information">
                        <AccordionTrigger className="text-lg font-medium p-4 bg-gray-50 rounded-t-lg">Store Information</AccordionTrigger>
                        <AccordionContent className="border border-t-0 rounded-b-lg p-6 shadow-sm bg-white space-y-8">
                            <div className="grid md:grid-cols-3 gap-8 items-start">
                                <div className="md:col-span-1 space-y-2">
                                    <Label>Store Logo</Label>
                                    <div className="aspect-square bg-muted rounded-full flex items-center justify-center relative overflow-hidden">
                                        <input id="logo-upload" type="file" className="hidden" accept="image/*" onChange={handleLogoChange} />
                                        {logoPreview ? (
                                            <>
                                                <Image src={logoPreview} alt="Logo Preview" layout="fill" objectFit="cover" />
                                                <label htmlFor="logo-upload" className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity cursor-pointer">
                                                    <Button variant="outline" size="sm" className="bg-white/80 hover:bg-white text-black">
                                                        <Camera className="mr-2 h-4 w-4" /> Change
                                                    </Button>
                                                </label>
                                            </>
                                        ) : (
                                            <label htmlFor="logo-upload" className="flex flex-col items-center justify-center text-center p-4 border-2 border-dashed rounded-full cursor-pointer hover:bg-accent w-full h-full">
                                                <UploadCloud className="w-8 h-8 text-gray-400" />
                                                <span className="text-sm mt-2">Upload Logo</span>
                                            </label>
                                        )}
                                    </div>
                                </div>
                                <div className="md:col-span-2 space-y-2">
                                     <Label>Store Banners</Label>
                                    <Carousel className="w-full">
                                        <CarouselContent>
                                            {bannerPreviews.map((src, index) => (
                                                <CarouselItem key={index} className="basis-1/2">
                                                    <div className="relative aspect-video">
                                                        <Image src={src} alt={`Banner preview ${index + 1}`} layout="fill" objectFit="cover" className="rounded-lg" />
                                                        <Button variant="destructive" size="icon" className="absolute top-2 right-2 h-7 w-7" onClick={() => removeBanner(index)}>
                                                            <Trash2 className="h-4 w-4"/>
                                                        </Button>
                                                    </div>
                                                </CarouselItem>
                                            ))}
                                             <CarouselItem className="basis-1/2">
                                                <label htmlFor="banner-upload" className="flex flex-col items-center justify-center w-full h-full aspect-video border-2 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100">
                                                    <div className="flex flex-col items-center justify-center">
                                                        <UploadCloud className="w-8 h-8 mb-2 text-gray-500" />
                                                        <p className="text-sm text-gray-500"><span className="font-semibold">Add Banner</span></p>
                                                    </div>
                                                    <input id="banner-upload" type="file" multiple className="hidden" accept="image/*" onChange={handleBannersChange} />
                                                </label>
                                            </CarouselItem>
                                        </CarouselContent>
                                        <CarouselPrevious className="left-2" />
                                        <CarouselNext className="right-2" />
                                    </Carousel>
                                </div>
                            </div>
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <Label htmlFor="store-name">Store Name</Label>
                                    <Input id="store-name" defaultValue="Cakelyn" />
                                </div>
                                 <div className="space-y-2">
                                    <Label>Business Industry</Label>
                                    <Popover open={industryPopoverOpen} onOpenChange={setIndustryPopoverOpen}>
                                        <PopoverTrigger asChild>
                                            <Button variant="outline" className="w-full justify-start font-normal">
                                                {selectedIndustry ? `${selectedIndustry.main} - ${selectedIndustry.sub}` : "Select industry"}
                                            </Button>
                                        </PopoverTrigger>
                                        <PopoverContent className="w-[var(--radix-popover-trigger-width)] p-0" align="start">
                                            <div className="relative overflow-hidden">
                                                <div className={cn("transition-transform duration-300", activeSubIndustry && "-translate-x-full")}>
                                                    <div className="p-2 space-y-1">
                                                        {businessIndustries.map(industry => (
                                                            <button
                                                                key={industry.name}
                                                                className="w-full flex items-center justify-between p-2 text-sm text-left hover:bg-accent rounded-md"
                                                                onClick={() => setActiveSubIndustry(industry)}
                                                            >
                                                                <div className="flex items-center gap-2">
                                                                    <industry.icon className="w-4 h-4 text-muted-foreground" />
                                                                    <span>{industry.name}</span>
                                                                </div>
                                                                <ChevronRight className="w-4 h-4 text-muted-foreground" />
                                                            </button>
                                                        ))}
                                                    </div>
                                                </div>
                                                <div className={cn(
                                                    "absolute top-0 left-0 w-full h-full bg-background p-2 transition-transform duration-300",
                                                    activeSubIndustry ? "translate-x-0" : "translate-x-full"
                                                )}>
                                                    {activeSubIndustry && (
                                                        <div>
                                                            <button
                                                                className="flex items-center gap-2 p-2 text-sm font-semibold hover:bg-accent rounded-md w-full text-left"
                                                                onClick={() => setActiveSubIndustry(null)}
                                                            >
                                                                <ChevronLeft className="w-4 h-4" /> Back to industries
                                                            </button>
                                                            <Separator className="my-2" />
                                                            <div className="space-y-1">
                                                                {activeSubIndustry.subIndustries.map(sub => (
                                                                    <button
                                                                        key={sub}
                                                                        className="w-full text-left p-2 text-sm hover:bg-accent rounded-md"
                                                                        onClick={() => {
                                                                            setSelectedIndustry({ main: activeSubIndustry.name, sub });
                                                                            setIndustryPopoverOpen(false);
                                                                            setActiveSubIndustry(null);
                                                                        }}
                                                                    >
                                                                        {sub}
                                                                    </button>
                                                                ))}
                                                            </div>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        </PopoverContent>
                                    </Popover>
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="store-slug">Store Slug</Label>
                                <Input id="store-slug" defaultValue="cakelyn" />
                            </div>
                             <div className="space-y-2">
                                <Label htmlFor="store-description">Store Description</Label>
                                <Textarea id="store-description" defaultValue="Get your sweet fix with our gourmet uncovered cakes. Indulge in our mouthwatering cake flavors: red velvet, carrot, coconut, vanilla, chocolate, strawberry, lemon, butterscotch, and marble cakes." className="min-h-[120px]" />
                            </div>
                             <div className="space-y-2">
                                <Label htmlFor="store-tags">Store Tags</Label>
                                 <div className="flex items-center flex-wrap gap-2 p-2 border rounded-md min-h-[40px]">
                                    {storeTags.map((tag) => (
                                        <Badge key={tag} variant="secondary">
                                            {tag}
                                            <button onClick={() => removeTag(tag)} className="ml-1 rounded-full hover:bg-black/10 p-0.5">
                                                <X className="w-3 h-3" />
                                            </button>
                                        </Badge>
                                    ))}
                                    <Input
                                        id="store-tags-input"
                                        placeholder="Add a tag..."
                                        className="border-none p-0 h-auto flex-1 min-w-[120px] focus-visible:ring-0"
                                        value={tagInput}
                                        onChange={(e) => setTagInput(e.target.value)}
                                        onKeyDown={handleTagInputKeyDown}
                                    />
                                </div>
                                <p className="text-xs text-muted-foreground">Add tags that describe your store. Press Enter or comma to add a new tag.</p>
                            </div>
                        </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="store-schedule">
                         <AccordionTrigger className="text-lg font-medium p-4 bg-gray-50 rounded-t-lg">Store Schedule</AccordionTrigger>
                        <AccordionContent className="border border-t-0 rounded-b-lg p-6 shadow-sm bg-white space-y-4">
                            <p className="text-sm text-muted-foreground">Set your store's opening and closing times.</p>
                            <div className="space-y-2">
                                {(Object.keys(schedule) as DayOfWeek[]).map((day, index) => (
                                    <div key={day} className="flex flex-col md:grid md:grid-cols-[auto_1fr_auto_1fr_auto] items-center gap-2 md:gap-4 border-b pb-2 last:border-b-0">
                                        <div className="flex items-center gap-2 w-full md:w-32">
                                            <Checkbox
                                                id={`open-${day}`}
                                                checked={schedule[day].open}
                                                onCheckedChange={(checked) => handleScheduleChange(day, 'open', !!checked)}
                                            />
                                            <Label htmlFor={`open-${day}`} className="capitalize">{day}</Label>
                                        </div>
                                        <div className="flex w-full items-center gap-2">
                                            <Input
                                                type="time"
                                                value={schedule[day].start}
                                                onChange={(e) => handleScheduleChange(day, 'start', e.target.value)}
                                                disabled={!schedule[day].open}
                                                className="w-full"
                                            />
                                            <span className="text-muted-foreground md:hidden">-</span>
                                            <Input
                                                type="time"
                                                value={schedule[day].end}
                                                onChange={(e) => handleScheduleChange(day, 'end', e.target.value)}
                                                disabled={!schedule[day].open}
                                                className="w-full"
                                            />
                                        </div>
                                        <span className="text-muted-foreground hidden md:inline">-</span>
                                        <div className="hidden md:flex items-center gap-1 w-full">
                                            <Input
                                                type="time"
                                                value={schedule[day].end}
                                                onChange={(e) => handleScheduleChange(day, 'end', e.target.value)}
                                                disabled={!schedule[day].open}
                                                className="w-full"
                                            />
                                        </div>
                                        <Button variant="ghost" size="icon" className="h-8 w-8 hidden md:flex" onClick={() => copyScheduleToAll(day)}>
                                            <Copy className="h-4 w-4" />
                                        </Button>
                                    </div>
                                ))}
                            </div>
                        </AccordionContent>
                    </AccordionItem>
                    
                    <AccordionItem value="contact-information">
                         <AccordionTrigger className="text-lg font-medium p-4 bg-gray-50 rounded-t-lg">Contact Information</AccordionTrigger>
                        <AccordionContent className="border border-t-0 rounded-b-lg p-6 shadow-sm bg-white space-y-6">
                             <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <Label htmlFor="store-email">Email</Label>
                                    <Input id="store-email" type="email" defaultValue="Contact@minstryoffood.com" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="store-phone">Phone</Label>
                                    <Input id="store-phone" defaultValue="+12048804772" />
                                </div>
                            </div>
                            <AddressForm />
                        </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="vacation-mode">
                        <AccordionTrigger className="text-lg font-medium p-4 bg-gray-50 rounded-t-lg">Vacation</AccordionTrigger>
                        <AccordionContent className="border border-t-0 rounded-b-lg p-6 shadow-sm bg-white space-y-6">
                            <div className="space-y-4 p-4 border rounded-lg">
                                <div className="flex items-center space-x-2">
                                    <Checkbox id="go-to-vacation" />
                                    <Label htmlFor="go-to-vacation" className="text-base font-medium">Go to Vacation</Label>
                                    <span className="text-sm text-muted-foreground">Want to go vacation by closing our store publically</span>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-end">
                                    <div className="space-y-2">
                                        <Label htmlFor="closing-style">Closing Style</Label>
                                        <Select defaultValue="date-wise">
                                            <SelectTrigger id="closing-style">
                                                <SelectValue placeholder="Select closing style" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="date-wise">Date Wise Close</SelectItem>
                                                <SelectItem value="immediately">Immediately</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="vacation-date-range">Date Range</Label>
                                        <Popover>
                                            <PopoverTrigger asChild>
                                            <Button
                                                id="vacation-date-range"
                                                variant={"outline"}
                                                className={cn(
                                                "w-full justify-start text-left font-normal",
                                                !vacationDateRange && "text-muted-foreground"
                                                )}
                                            >
                                                <CalendarIcon className="mr-2 h-4 w-4" />
                                                {vacationDateRange?.from ? (
                                                vacationDateRange.to ? (
                                                    <>
                                                    {format(vacationDateRange.from, "LLL dd, y")} -{" "}
                                                    {format(vacationDateRange.to, "LLL dd, y")}
                                                    </>
                                                ) : (
                                                    format(vacationDateRange.from, "LLL dd, y")
                                                )
                                                ) : (
                                                <span>Pick a date range</span>
                                                )}
                                            </Button>
                                            </PopoverTrigger>
                                            <PopoverContent className="w-auto p-0" align="start">
                                            <Calendar
                                                initialFocus
                                                mode="range"
                                                defaultMonth={vacationDateRange?.from}
                                                selected={vacationDateRange}
                                                onSelect={setVacationDateRange}
                                                numberOfMonths={2}
                                            />
                                            </PopoverContent>
                                        </Popover>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="vacation-message">Set Vacation Message</Label>
                                    <Textarea id="vacation-message" placeholder="We are on vacation and will be back soon!" />
                                </div>
                                <div className="flex justify-end gap-2">
                                    <Button variant="outline"><XCircle className="mr-2 h-4 w-4" /> Cancel</Button>
                                    <Button><Check className="mr-2 h-4 w-4" /> Save</Button>
                                </div>
                            </div>
                            
                            <div className="space-y-2">
                                <h4 className="font-medium">Vacation List</h4>
                                <div className="border rounded-lg">
                                    <Table>
                                        <TableHeader>
                                            <TableRow>
                                                <TableHead>From</TableHead>
                                                <TableHead>To</TableHead>
                                                <TableHead>Message</TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            <TableRow>
                                                <TableCell colSpan={3} className="text-center text-muted-foreground py-4">
                                                    No vacation is set
                                                </TableCell>
                                            </TableRow>
                                        </TableBody>
                                    </Table>
                                </div>
                            </div>
                        </AccordionContent>
                    </AccordionItem>

                </Accordion>

                <div className="flex justify-end pt-4 mt-6 pb-24">
                    <Button>Save Changes</Button>
                </div>
            </CardContent>
        </Card>
    );
}


function DashboardContent() {
  const searchParams = useSearchParams();
  const view = searchParams.get('view');

  switch (view) {
    case 'products':
      return <ProductsView />;
    case 'services':
      return <ServicesView />;
    case 'orders':
        return <OrdersView />;
    case 'delivery-time':
        return <DeliveryTimeView />;
    case 'coupons':
        return <CouponsView />;
    case 'badge':
        return <BadgesView />;
    case 'reviews':
        return <ReviewsView />;
    case 'withdraw':
        return <WithdrawView />;
    case 'settings/staff':
        return <StaffView />;
    case 'settings/verification':
        return <VerificationView />;
    case 'settings/seo':
        return <StoreSeoView />;
    case 'settings/payment':
        return <PaymentSettingsView />;
    case 'settings/store':
        return <StoreSettingsView />;
    default:
      return <DashboardHome />;
  }
}

export default function DashboardPage() {
  const { isLoggedIn, user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoggedIn) {
      router.push("/login");
    }
  }, [isLoggedIn, router]);

  if (!isLoggedIn || !user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div>Loading...</div>
      </div>
    );
  }

  const searchParams = useSearchParams();
  const view = searchParams.get('view');
  
  const overlayViews = [
  ];
  const isOverlayPage = overlayViews.includes(view || '');
  
  if (isOverlayPage) {
    return <DashboardContent />;
  }


  return (
    <>
      <DashboardSidebar />
      <div className="flex-1 flex flex-col">
        <DashboardHeader />
        <main className="flex-1 p-4 md:p-6 space-y-6">
          <Suspense fallback={<div>Loading view...</div>}>
            <DashboardContent />
          </Suspense>
        </main>
      </div>
    </>
  );
}

    
