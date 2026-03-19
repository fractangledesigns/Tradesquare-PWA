
"use client"

import { useState } from "react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CalendarIcon } from "lucide-react";
import { CloseButton } from "@/components/ui/close-button";

export default function NewCouponPage() {
    const [expiryDate, setExpiryDate] = useState<Date>()
    const router = useRouter();

    return (
        <main className="flex-1 md:p-6 overflow-y-auto bg-slate-50 min-h-screen">
            <header className="sticky top-0 z-40 w-full bg-background/80 backdrop-blur-sm border-b">
                <div className="container mx-auto h-16 flex items-center justify-between">
                        <h1 className="text-xl font-semibold">Add New Coupon</h1>
                        <Button variant="ghost" onClick={() => router.back()}>
                        <CloseButton />
                        <span className="sr-only">Close</span>
                        </Button>
                </div>
            </header>
            <div className="max-w-5xl mx-auto py-8 px-4 md:px-0">
                <Card>
                    <CardContent className="p-6">
                        <div className="grid md:grid-cols-3 gap-8">
                            <div className="md:col-span-2 space-y-6">
                                <div className="space-y-2">
                                    <Label htmlFor="coupon-code">Coupon Code</Label>
                                    <Input id="coupon-code" placeholder="e.g., SUMMER20" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="coupon-description">Description (optional)</Label>
                                    <Textarea id="coupon-description" placeholder="Describe this coupon" />
                                </div>

                                <Tabs defaultValue="general">
                                    <TabsList>
                                        <TabsTrigger value="general">General</TabsTrigger>
                                        <TabsTrigger value="restriction">Usage Restriction</TabsTrigger>
                                        <TabsTrigger value="limits">Usage Limits</TabsTrigger>
                                    </TabsList>
                                    <TabsContent value="general" className="mt-4 pt-4 border-t space-y-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="discount-type">Discount Type</Label>
                                            <Select>
                                                <SelectTrigger id="discount-type">
                                                    <SelectValue placeholder="Select discount type" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="percentage">Percentage discount</SelectItem>
                                                    <SelectItem value="fixed_cart">Fixed cart discount</SelectItem>
                                                    <SelectItem value="fixed_product">Fixed product discount</SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="coupon-amount">Coupon Amount</Label>
                                            <Input id="coupon-amount" type="number" placeholder="e.g., 20" />
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <Checkbox id="free-shipping" />
                                            <Label htmlFor="free-shipping">Allow free shipping</Label>
                                        </div>
                                    </TabsContent>
                                    <TabsContent value="restriction" className="mt-4 pt-4 border-t space-y-4">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <div className="space-y-2">
                                                <Label htmlFor="min-spend">Minimum Spend</Label>
                                                <Input id="min-spend" placeholder="No minimum" />
                                            </div>
                                            <div className="space-y-2">
                                                <Label htmlFor="max-spend">Maximum Spend</Label>
                                                <Input id="max-spend" placeholder="No maximum" />
                                            </div>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <Checkbox id="individual-use" />
                                            <Label htmlFor="individual-use">Individual use only</Label>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <Checkbox id="exclude-sale" />
                                            <Label htmlFor="exclude-sale">Exclude sale items</Label>
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="products">Products</Label>
                                            <Input id="products" placeholder="Search for a product..." />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="exclude-products">Exclude products</Label>
                                            <Input id="exclude-products" placeholder="Search for a product..." />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="categories">Product categories</Label>
                                            <Select><SelectTrigger><SelectValue placeholder="Select categories" /></SelectTrigger></Select>
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="exclude-categories">Exclude categories</Label>
                                            <Select><SelectTrigger><SelectValue placeholder="Select categories" /></SelectTrigger></Select>
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="email-restrictions">Email restrictions</Label>
                                            <Textarea id="email-restrictions" placeholder="Comma-separated list of emails" />
                                        </div>
                                    </TabsContent>
                                    <TabsContent value="limits" className="mt-4 pt-4 border-t space-y-4">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <div className="space-y-2">
                                                <Label htmlFor="usage-limit-coupon">Usage Limit Per Coupon</Label>
                                                <Input id="usage-limit-coupon" type="number" placeholder="Unlimited usage" />
                                            </div>
                                            <div className="space-y-2">
                                                <Label htmlFor="usage-limit-user">Usage Limit Per User</Label>
                                                <Input id="usage-limit-user" type="number" placeholder="Unlimited usage" />
                                            </div>
                                        </div>
                                         <div className="space-y-2">
                                            <Label htmlFor="expiry-date">Coupon Expiry Date</Label>
                                            <Popover>
                                                <PopoverTrigger asChild>
                                                <Button
                                                    variant={"outline"}
                                                    className={cn(
                                                    "w-full md:w-[280px] justify-start text-left font-normal",
                                                    !expiryDate && "text-muted-foreground"
                                                    )}
                                                >
                                                    <CalendarIcon className="mr-2 h-4 w-4" />
                                                    {expiryDate ? format(expiryDate, "PPP") : <span>Pick a date</span>}
                                                </Button>
                                                </PopoverTrigger>
                                                <PopoverContent className="w-auto p-0">
                                                <Calendar
                                                    mode="single"
                                                    selected={expiryDate}
                                                    onSelect={setExpiryDate}
                                                    initialFocus
                                                />
                                                </PopoverContent>
                                            </Popover>
                                        </div>
                                        <div className="flex items-center space-x-2 pt-2">
                                            <Checkbox id="show-on-store" />
                                             <div>
                                                <Label htmlFor="show-on-store">Show on store</Label>
                                                <p className="text-xs text-muted-foreground">Check this box if you want to show this coupon in store page.</p>
                                            </div>
                                        </div>
                                    </TabsContent>
                                </Tabs>
                            </div>
                        </div>
                        <div className="flex justify-end mt-8">
                            <Button>Create Coupon</Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </main>
    )
}
