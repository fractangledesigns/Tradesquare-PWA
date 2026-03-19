
"use client"

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { AvailabilityRange } from "@/components/dashboard/AvailabilityRange";
import { PlusCircle, Trash2, UploadCloud } from "lucide-react";
import Link from 'next/link';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { CloseButton } from '@/components/ui/close-button';

export default function NewServicePage() {
    const [category, setCategory] = useState('');
    const [subcategories, setSubcategories] = useState<string[]>([]);
    const [packages, setPackages] = useState([{ id: 1, name: '', description: '', price: '' }]);
    const [availableDates, setAvailableDates] = useState<Date[] | undefined>([]);
    type AddOn = { id: number; type: string; label: string; cost: string; checked?: boolean };
    const [addOns, setAddOns] = useState<AddOn[]>([{ id: 1, type: 'checkbox', label: 'Extra hour', cost: '50' }]);
    const [assignedStaff, setAssignedStaff] = useState<string[]>([]);

    const categoryOptions: Record<string, string[]> = {
        'Event management': ['Wedding Planning', 'Corporate Events', 'Parties'],
        'Digital Services': ['Logo Design', 'Web Design', 'Social Media Graphics'],
        'Hair care and beauty': ['Haircut & Styling', 'Coloring', 'Braiding'],
        'Moving': ['Local Moving', 'Long Distance', 'Packing Services'],
        'Other': []
    };
    
    const staffMembers = [
        { id: 'staff1', name: 'Alice Johnson', avatarUrl: 'https://placehold.co/40x40.png' },
        { id: 'staff2', name: 'Bob Williams', avatarUrl: 'https://placehold.co/40x40.png' },
        { id: 'staff3', name: 'Charlie Brown', avatarUrl: 'https://placehold.co/40x40.png' },
    ];

    const handleStaffChange = (staffId: string) => {
        setAssignedStaff(prev => 
            prev.includes(staffId) 
                ? prev.filter(id => id !== staffId)
                : [...prev, staffId]
        );
    }


    useEffect(() => {
        setSubcategories(categoryOptions[category] || []);
    }, [category]);

    const handlePackageChange = (index: number, field: 'name' | 'description' | 'price', value: string) => {
        const newPackages = [...packages];
        newPackages[index] = {...newPackages[index], [field]: value};
        setPackages(newPackages);
    };

    const addPackage = () => {
        setPackages([...packages, { id: Date.now(), name: '', description: '', price: '' }]);
    }
    
    const removePackage = (index: number) => {
        setPackages(packages.filter((_, i) => i !== index));
    }

    const handleAddOnChange = (index: number, field: keyof AddOn, value: string | boolean) => {
        const newAddOns = [...addOns];
        (newAddOns[index] as any)[field] = value;
        setAddOns(newAddOns);
    };

    const addAddOn = () => {
        setAddOns([...addOns, { id: Date.now(), type: 'checkbox', label: '', cost: '' }]);
    };

    const removeAddOn = (index: number) => {
        setAddOns(addOns.filter((_, i) => i !== index));
    };
    
    const router = useRouter();

    return (
        <main className="flex-1 md:p-6 overflow-y-auto bg-slate-50 min-h-screen">
            <header className="sticky top-0 z-40 w-full bg-background/80 backdrop-blur-sm border-b">
                <div className="container mx-auto h-16 flex items-center justify-between">
                        <h1 className="text-xl font-semibold">Add New Service</h1>
                        <Button variant="ghost" onClick={() => router.back()}>
                        <CloseButton />
                        <span className="sr-only">Close</span>
                        </Button>
                </div>
            </header>
            <div className="max-w-4xl mx-auto py-8 px-4 md:px-0">
                <div className="space-y-8">
                    <Card>
                        <CardHeader>
                            <CardTitle>Service Information</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="service-name">Service Name</Label>
                                <Input id="service-name" placeholder="e.g., Professional Wedding Photography" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="service-description">Description</Label>
                                <Textarea id="service-description" placeholder="Describe your service in detail..." />
                            </div>
                            <div className="grid md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label>Category</Label>
                                    <Select value={category} onValueChange={setCategory}>
                                        <SelectTrigger><SelectValue placeholder="Select a category" /></SelectTrigger>
                                        <SelectContent>
                                            {Object.keys(categoryOptions).map(cat => <SelectItem key={cat} value={cat}>{cat}</SelectItem>)}
                                        </SelectContent>
                                    </Select>
                                </div>
                                {subcategories.length > 0 && (
                                    <div className="space-y-2">
                                        <Label>Subcategory</Label>
                                        <Select><SelectTrigger><SelectValue placeholder="Select a subcategory" /></SelectTrigger>
                                            <SelectContent>
                                                {subcategories.map(sub => <SelectItem key={sub} value={sub}>{sub}</SelectItem>)}
                                            </SelectContent>
                                        </Select>
                                    </div>
                                )}
                            </div>
                        </CardContent>
                    </Card>

                     <Card>
                        <CardHeader>
                            <CardTitle>Pricing &amp; Packages</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                             <div className="space-y-2">
                                <Label>Pricing Model</Label>
                                <RadioGroup defaultValue="packages" className="flex gap-4">
                                    <div className="flex items-center space-x-2"><RadioGroupItem value="fixed" id="fixed-price" /><Label htmlFor="fixed-price">Fixed Price</Label></div>
                                    <div className="flex items-center space-x-2"><RadioGroupItem value="hourly" id="hourly-price" /><Label htmlFor="hourly-price">Hourly Rate</Label></div>
                                    <div className="flex items-center space-x-2"><RadioGroupItem value="packages" id="packages" /><Label htmlFor="packages">Packages</Label></div>
                                </RadioGroup>
                            </div>
                            <Separator />
                            {packages.map((pkg, index) => (
                                <div key={pkg.id} className="p-4 border rounded-lg bg-gray-50/50 space-y-4 relative">
                                    <h4 className="font-semibold">Package {index + 1}</h4>
                                     <div className="grid md:grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label>Package Name</Label>
                                            <Input placeholder="e.g., Basic" value={pkg.name} onChange={(e) => handlePackageChange(index, 'name', e.target.value)} />
                                        </div>
                                         <div className="space-y-2">
                                            <Label>Price</Label>
                                            <Input placeholder="e.g., 500.00" value={pkg.price} onChange={(e) => handlePackageChange(index, 'price', e.target.value)} />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Description</Label>
                                        <Textarea placeholder="What's included in this package?" value={pkg.description} onChange={(e) => handlePackageChange(index, 'description', e.target.value)} />
                                    </div>
                                    {index > 0 && <Button variant="ghost" size="icon" className="absolute top-2 right-2" onClick={() => removePackage(index)}><Trash2 className="w-4 h-4 text-destructive" /></Button>}
                                </div>
                            ))}
                            <Button variant="outline" onClick={addPackage}><PlusCircle className="mr-2 h-4 w-4"/>Add Package</Button>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Availability</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label>Set Availability Range:</Label>
                                <AvailabilityRange />
                            </div>
                             <div className="grid md:grid-cols-2 gap-4 pt-4">
                                 <div className="space-y-2">
                                    <Label htmlFor="lead-time">Booking Lead Time</Label>
                                    <p className="text-xs text-muted-foreground">Minimum notice required before booking.</p>
                                    <div className="flex items-center gap-2">
                                        <Input id="lead-time" type="number" placeholder="2" className="w-20" />
                                        <Select defaultValue="days">
                                            <SelectTrigger><SelectValue /></SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="hours">Hours</SelectItem>
                                                <SelectItem value="days">Days</SelectItem>
                                                <SelectItem value="weeks">Weeks</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>
                                <div className="flex items-center space-x-2 pt-6">
                                    <Switch id="on-demand" />
                                    <Label htmlFor="on-demand">Offer on-demand/emergency services</Label>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                    
                     <Card>
                        <CardHeader>
                            <CardTitle>Assign Staff</CardTitle>
                            <CardDescription>Select which staff members can perform this service.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {staffMembers.map(staff => (
                                <div key={staff.id} className="flex items-center space-x-4 p-2 rounded-md hover:bg-accent">
                                    <Checkbox
                                        id={`staff-${staff.id}`}
                                        checked={assignedStaff.includes(staff.id)}
                                        onCheckedChange={() => handleStaffChange(staff.id)}
                                    />
                                    <Avatar>
                                        <AvatarImage src={staff.avatarUrl} data-ai-hint="person face" />
                                        <AvatarFallback>{staff.name.charAt(0)}</AvatarFallback>
                                    </Avatar>
                                    <Label htmlFor={`staff-${staff.id}`} className="flex-1 cursor-pointer">
                                        {staff.name}
                                    </Label>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                    
                    <Card>
                        <CardHeader>
                            <CardTitle>Portfolio</CardTitle>
                        </CardHeader>
                        <CardContent>
                             <div className="space-y-2">
                                <Label>Media Upload</Label>
                                <div className="flex items-center justify-center w-full">
                                    <label htmlFor="media-upload" className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100">
                                        <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                            <UploadCloud className="w-8 h-8 mb-2 text-gray-500" />
                                            <p className="mb-2 text-sm text-gray-500"><span className="font-semibold">Click to upload images or files</span></p>
                                        </div>
                                        <input id="media-upload" type="file" multiple className="hidden" />
                                    </label>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader><CardTitle>Optional Add-ons</CardTitle></CardHeader>
                        <CardContent>
                            <div className="space-y-2">
                                <div className="space-y-4">
                                    {addOns.map((addOn, index) => (
                                        <div key={addOn.id} className="p-4 border rounded-lg bg-gray-50/50 space-y-4 relative">
                                            <div className="flex items-end gap-2">
                                                <div className="flex-grow space-y-1">
                                                    <Label htmlFor={`addon-label-${index}`}>Field Label</Label>
                                                    <Input id={`addon-label-${index}`} value={addOn.label} onChange={(e) => handleAddOnChange(index, 'label', e.target.value)} />
                                                </div>
                                                <div className="space-y-1">
                                                    <Label htmlFor={`addon-type-${index}`}>Field Type</Label>
                                                    <Select value={addOn.type} onValueChange={(value) => handleAddOnChange(index, 'type', value)}>
                                                        <SelectTrigger className="w-[120px]"><SelectValue /></SelectTrigger>
                                                        <SelectContent>
                                                            <SelectItem value="text">Text Input</SelectItem>
                                                            <SelectItem value="textarea">Text Area</SelectItem>
                                                            <SelectItem value="checkbox">Checkbox</SelectItem>
                                                            <SelectItem value="file">File Upload</SelectItem>
                                                        </SelectContent>
                                                    </Select>
                                                </div>
                                                <div className="space-y-1">
                                                    <Label htmlFor={`addon-cost-${index}`}>Cost</Label>
                                                    <Input id={`addon-cost-${index}`} type="number" placeholder="0.00" className="w-28" value={addOn.cost} onChange={(e) => handleAddOnChange(index, 'cost', e.target.value)} />
                                                </div>
                                                <Button variant="ghost" size="icon" onClick={() => removeAddOn(index)}>
                                                    <Trash2 className="w-4 h-4 text-destructive" />
                                                </Button>
                                            </div>
                                             {addOn.type === 'checkbox' && (
                                                <div className="flex items-center space-x-2">
                                                    <Checkbox
                                                        id={`addon-checked-${index}`}
                                                        checked={addOn.checked}
                                                        onCheckedChange={(checked) => handleAddOnChange(index, 'checked', Boolean(checked))}
                                                    />
                                                    <Label htmlFor={`addon-checked-${index}`}>Checked by default</Label>
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                                <Button variant="outline" size="sm" onClick={addAddOn} className="mt-2"><PlusCircle className="mr-2 h-4 w-4" />Add Add-on</Button>
                            </div>
                        </CardContent>
                    </Card>
                    
                    <div className="flex items-center space-x-2">
                        <Checkbox id="terms" />
                        <Label htmlFor="terms">I agree to the <Link href="/terms" className="text-primary hover:underline">terms of service</Link>.</Label>
                    </div>

                    <div className="flex justify-end">
                        <Button size="lg">Add Service</Button>
                    </div>
                </div>
            </div>
        </main>
    );
}
