
"use client"

import React, { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Calendar } from '@/components/ui/calendar';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { ArrowLeft, CheckCircle, Info, Star, MessageSquare } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

type Service = {
    id: string;
    name: string;
    description: string;
    vendor: string;
    vendorSlogan: string;
    vendorAvatarUrl: string;
    images: string[];
    imageHints: string[];
    packages: { id: string; name: string; price: number; description: string }[];
    addOns: { id: string; label: string; price?: number; type: 'checkbox' | 'textarea'; placeholder?: string }[];
};

type ServicePageClientProps = {
    service: Service;
};

export default function ServicePageClient({ service }: ServicePageClientProps) {
    const [activeImage, setActiveImage] = useState(service.images[0]);
    const [selectedPackage, setSelectedPackage] = useState(service.packages[1].id);
    const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);
    const [bookingDate, setBookingDate] = useState<Date | undefined>(new Date());
    const [selectedTime, setSelectedTime] = useState<string | null>('10:00 AM');

    const handleAddOnToggle = (addOnId: string) => {
        setSelectedAddOns(prev =>
            prev.includes(addOnId) ? prev.filter(id => id !== addOnId) : [...prev, addOnId]
        );
    };

    const calculateTotal = () => {
        const packagePrice = service.packages.find(p => p.id === selectedPackage)?.price || 0;
        const addOnsPrice = selectedAddOns.reduce((total, addOnId) => {
            const addOn = service.addOns.find(a => a.id === addOnId);
            return total + (addOn?.price || 0);
        }, 0);
        return packagePrice + addOnsPrice;
    };
    
    const availableTimes = ['09:00 AM', '10:00 AM', '11:00 AM', '01:00 PM', '02:00 PM', '03:00 PM'];


    return (
        <div className="bg-gray-50 min-h-screen">
            <div className="container mx-auto px-4 py-8">
                <Button variant="ghost" asChild className="mb-4">
                    <Link href="/cakelyn"><ArrowLeft className="mr-2 h-4 w-4" /> Back to Store</Link>
                </Button>
                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Left Column: Media and Description */}
                    <div className="lg:col-span-2 space-y-8">
                        <Card className="shadow-lg rounded-xl overflow-hidden">
                            <div className="relative aspect-video">
                                <Image src={activeImage} alt={service.name} layout="fill" objectFit="cover" data-ai-hint="wedding couple"/>
                            </div>
                            <div className="p-2 grid grid-cols-4 gap-2">
                                {service.images.map((img, index) => (
                                    <div 
                                        key={index} 
                                        className={cn("relative aspect-video rounded-md overflow-hidden cursor-pointer", activeImage === img && "ring-2 ring-primary ring-offset-2")}
                                        onClick={() => setActiveImage(img)}
                                    >
                                        <Image src={img} alt={`${service.name} thumbnail ${index + 1}`} layout="fill" objectFit="cover" data-ai-hint={service.imageHints[index]} />
                                    </div>
                                ))}
                            </div>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle>{service.name}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground">{service.description}</p>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Right Column: Booking and Vendor Info */}
                    <div className="space-y-8">
                        <Card>
                            <CardHeader>
                                <CardTitle>Choose a Package</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <RadioGroup value={selectedPackage} onValueChange={setSelectedPackage} className="space-y-4">
                                    {service.packages.map(pkg => (
                                        <Label key={pkg.id} htmlFor={pkg.id} className="flex items-start gap-4 p-4 border rounded-lg has-[:checked]:border-primary has-[:checked]:bg-primary/5 cursor-pointer">
                                            <RadioGroupItem value={pkg.id} id={pkg.id} />
                                            <div className="flex-1">
                                                <div className="flex justify-between items-center">
                                                    <p className="font-semibold">{pkg.name}</p>
                                                    <p className="font-bold text-lg">${pkg.price}</p>
                                                </div>
                                                <p className="text-sm text-muted-foreground mt-1">{pkg.description}</p>
                                            </div>
                                        </Label>
                                    ))}
                                </RadioGroup>
                            </CardContent>
                        </Card>

                        <Card>
                             <CardHeader>
                                <CardTitle>Optional Add-ons</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                {service.addOns.map(addOn => (
                                    <div key={addOn.id}>
                                        {addOn.type === 'checkbox' ? (
                                            <div className="flex items-center justify-between p-3 border rounded-lg">
                                                <div className="flex items-center space-x-3">
                                                    <Checkbox id={addOn.id} onCheckedChange={() => handleAddOnToggle(addOn.id)} />
                                                    <Label htmlFor={addOn.id}>{addOn.label}</Label>
                                                </div>
                                                <span className="font-medium">+${addOn.price}</span>
                                            </div>
                                        ) : (
                                            <div className="space-y-2">
                                                 <Label htmlFor={addOn.id}>{addOn.label}</Label>
                                                 <Textarea id={addOn.id} placeholder={addOn.placeholder} />
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </CardContent>
                        </Card>

                        <Card>
                             <CardHeader>
                                <CardTitle>Select a Date & Time</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <Calendar
                                    mode="single"
                                    selected={bookingDate}
                                    onSelect={setBookingDate}
                                    className="p-0 flex justify-center"
                                />
                                <Separator className="my-4" />
                                <div className="space-y-2">
                                    <Label>Available Times</Label>
                                    <div className="grid grid-cols-3 gap-2">
                                        {availableTimes.map(time => (
                                            <Button 
                                                key={time} 
                                                variant={selectedTime === time ? "default" : "outline"}
                                                onClick={() => setSelectedTime(time)}
                                            >
                                                {time}
                                            </Button>
                                        ))}
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        <Card className="sticky top-8">
                            <CardContent className="p-4 space-y-4">
                                <div className="flex justify-between items-center text-xl font-bold">
                                    <span>Total</span>
                                    <span>${calculateTotal()}</span>
                                </div>
                                <Button size="lg" className="w-full h-12">Book Now</Button>
                                <Button variant="outline" className="w-full">
                                    <MessageSquare className="mr-2 h-4 w-4" /> Contact Vendor
                                </Button>
                            </CardContent>
                        </Card>
                         
                         <Card>
                             <CardHeader className="flex-row items-center gap-4">
                                <Avatar className="h-16 w-16">
                                    <AvatarImage src={service.vendorAvatarUrl} />
                                    <AvatarFallback>{service.vendor.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <div>
                                    <CardTitle>{service.vendor}</CardTitle>
                                    <p className="text-sm text-muted-foreground">{service.vendorSlogan}</p>
                                </div>
                             </CardHeader>
                             <CardContent className="space-y-2">
                                 <div className="flex items-center gap-2 text-sm">
                                    <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                                    <span>5.0 (25 reviews)</span>
                                 </div>
                                <div className="flex items-center gap-2 text-sm text-green-600">
                                    <CheckCircle className="w-4 h-4"/>
                                    <span>Identity Verified</span>
                                </div>
                                <Button variant="secondary" className="w-full mt-2" asChild>
                                    <Link href={`/${service.vendor.toLowerCase()}`}>View Store</Link>
                                </Button>
                             </CardContent>
                         </Card>

                    </div>
                </div>
            </div>
        </div>
    );
}
