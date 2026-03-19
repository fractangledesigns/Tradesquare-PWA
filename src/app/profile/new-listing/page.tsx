
"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { ArrowLeft, ChevronRight, Video, ImagePlus, ChevronDown, ParkingCircle, DoorOpen, Truck } from "lucide-react"
import { cn } from "@/lib/utils"
import Link from "next/link"
import { Checkbox } from "@/components/ui/checkbox"

export default function NewListingPage() {
    const [listingType, setListingType] = React.useState("sale");
    const [condition, setCondition] = React.useState("new");

    const conditionOptions = [
        { key: "new", label: "New" },
        { key: "used-like-new", label: "Used - Like New" },
        { key: "used-good", label: "Used - Good" },
        { key: "used-fair", label: "Used - Fair" },
    ];

    return (
        <div className="bg-background min-h-screen">
            <header className="sticky top-0 z-10 bg-background border-b shadow-sm">
                <div className="container mx-auto px-4 flex items-center justify-between h-16">
                    <Button variant="ghost" size="icon" asChild>
                       <Link href="/profile">
                         <ArrowLeft />
                       </Link>
                    </Button>
                    <h1 className="font-semibold text-lg">Listing details</h1>
                    <Button variant="link" className="text-primary">Publish</Button>
                </div>
            </header>

            <main className="container mx-auto px-4 py-6 max-w-2xl">
                <div className="space-y-6">
                    <div className="space-y-2">
                        <Label>Listing Type</Label>
                        <Select value={listingType} onValueChange={setListingType}>
                            <SelectTrigger>
                                <SelectValue placeholder="Select listing type" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="sale">For Sale</SelectItem>
                                <SelectItem value="auction">Auction</SelectItem>
                                <SelectItem value="donation">Donation</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="flex flex-col items-center justify-center gap-2 p-4 border-2 border-dashed rounded-lg h-32 cursor-pointer hover:bg-accent">
                            <Video className="w-8 h-8 text-muted-foreground" />
                            <span className="text-sm font-medium text-center">Record a video <br/>(1 minute max)</span>
                        </div>
                        <div className="flex flex-col items-center justify-center gap-2 p-4 border-2 border-dashed rounded-lg h-32 cursor-pointer hover:bg-accent">
                            <ImagePlus className="w-8 h-8 text-muted-foreground" />
                            <span className="text-sm font-medium">Add photos/video</span>
                        </div>
                    </div>
                    <p className="text-sm text-muted-foreground">Photos: 0/10 - Videos: 0/1</p>

                    <div className="space-y-2">
                        <Label htmlFor="title">Title</Label>
                        <Input id="title" placeholder="Title" />
                    </div>

                    {listingType !== 'donation' && (
                        <div className="space-y-2">
                             <Label htmlFor="price">{listingType === 'auction' ? 'Starting Bid' : 'Price'}</Label>
                            <Input id="price" placeholder="Price" />
                        </div>
                    )}

                    <div className="space-y-2">
                        <Label>Condition</Label>
                        <div className="flex flex-wrap gap-2">
                            {conditionOptions.map(opt => (
                                <Button 
                                    key={opt.key}
                                    variant="outline"
                                    className={cn(condition === opt.key && "bg-primary/10 border-primary text-primary")}
                                    onClick={() => setCondition(opt.key)}
                                >
                                    {opt.label}
                                </Button>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="description">Description (recommended)</Label>
                        <Textarea id="description" placeholder="Description (recommended)" />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="location">Location</Label>
                         <Select defaultValue="r3y">
                            <SelectTrigger id="location">
                                <SelectValue placeholder="Select location" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="r3y">R3Y</SelectItem>
                                <SelectItem value="ny">New York</SelectItem>
                                <SelectItem value="la">Los Angeles</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="space-y-4">
                        <Label>Delivery preferences</Label>
                        <p className="text-sm text-muted-foreground">Buyers will be able to see your preferences on your listing.</p>
                        <div className="space-y-2">
                            <div className="flex items-center justify-between p-3 border rounded-lg">
                                <div className="flex items-center gap-4">
                                    <ParkingCircle className="w-6 h-6 text-muted-foreground" />
                                    <div>
                                        <p className="font-medium">Public meetup</p>
                                        <p className="text-sm text-muted-foreground">Meet at a public location. <Link href="#" className="text-primary">See Safety Tips</Link></p>
                                    </div>
                                </div>
                                <Checkbox id="public-meetup" />
                            </div>
                            <div className="flex items-center justify-between p-3 border rounded-lg">
                                <div className="flex items-center gap-4">
                                    <DoorOpen className="w-6 h-6 text-muted-foreground" />
                                    <div>
                                        <p className="font-medium">Door pickup</p>
                                        <p className="text-sm text-muted-foreground">Buyer picks up at your door.</p>
                                    </div>
                                </div>
                                <Checkbox id="door-pickup" />
                            </div>
                             <div className="flex items-center justify-between p-3 border rounded-lg">
                                <div className="flex items-center gap-4">
                                    <DoorOpen className="w-6 h-6 text-muted-foreground" />
                                    <div>
                                        <p className="font-medium">Door dropoff</p>
                                        <p className="text-sm text-muted-foreground">You drop off at buyer's door.</p>
                                    </div>
                                </div>
                                <Checkbox id="door-dropoff" />
                            </div>
                             <div className="flex items-center justify-between p-3 border rounded-lg">
                                <div className="flex items-center gap-4">
                                    <Truck className="w-6 h-6 text-muted-foreground" />
                                    <div>
                                        <p className="font-medium">Shipping</p>
                                        <p className="text-sm text-muted-foreground">You ship the item to the buyer.</p>
                                    </div>
                                </div>
                                <Checkbox id="shipping" />
                            </div>
                        </div>
                    </div>


                    <Button className="w-full" size="lg">Publish</Button>
                </div>
            </main>
        </div>
    )
}
