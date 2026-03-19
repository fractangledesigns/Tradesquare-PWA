
"use client"

import { useFormContext } from "react-hook-form";
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { CardTitle, CardDescription } from "../ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { cn } from "@/lib/utils";

type Country = 'USA' | 'Nigeria' | 'UK' | 'Canada';

export default function Step3BusinessInfo() {
    const { control, watch } = useFormContext();
    const selectedCountry = watch('country') as Country;

    const addressFieldConfigs: Record<Country, { name: string; label: string; placeholder: string; className?: string; required: boolean; }[]> = {
        'USA': [
            { name: 'street', label: 'Street Address', placeholder: '123 Main St', className: 'md:col-span-2', required: true },
            { name: 'city', label: 'City', placeholder: 'San Francisco', required: true },
            { name: 'state', label: 'State', placeholder: 'CA', required: true },
            { name: 'postalCode', label: 'ZIP Code', placeholder: '94103', required: true }
        ],
        'Nigeria': [
            { name: 'street', label: 'Street Address', placeholder: '2 Barrister Aliu Street, Ologo Estate', className: 'md:col-span-2', required: true },
            { name: 'city', label: 'City', placeholder: 'Lagos', required: true },
            { name: 'state', label: 'State', placeholder: 'Lagos', required: true },
            { name: 'postalCode', label: 'Postal Code', placeholder: '100001', required: true }
        ],
        'UK': [
            { name: 'street', label: 'Street Address', placeholder: '10 Downing St', className: 'md:col-span-2', required: true },
            { name: 'city', label: 'Town/City', placeholder: 'London', required: true },
            { name: 'postalCode', label: 'Postcode', placeholder: 'SW1A 2AA', required: true }
        ],
        'Canada': [
            { name: 'street', label: 'Street Address', placeholder: '1600 Amphitheatre Parkway', className: 'md:col-span-2', required: true },
            { name: 'city', label: 'City', placeholder: 'Mountain View', required: true },
            { name: 'state', label: 'Province', placeholder: 'ON', required: true },
            { name: 'postalCode', label: 'Postal Code', placeholder: 'M5V 2T6', required: true }
        ]
    };

    const currentFields = addressFieldConfigs[selectedCountry] || addressFieldConfigs['USA'];

    return (
        <div className="space-y-6">
            <div>
                <CardTitle>Business Information</CardTitle>
                <CardDescription>Provide your official business details.</CardDescription>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                    control={control}
                    name="businessRegNumber"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Business Registration Number (Optional)</FormLabel>
                            <FormControl>
                                <Input placeholder="e.g., 12345678" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={control}
                    name="taxId"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Tax/VAT ID (Optional)</FormLabel>
                            <FormControl>
                                <Input placeholder="e.g., 123-456-789" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
            </div>
            <FormField
                control={control}
                name="phoneNumber"
                render={({ field }) => (
                    <FormItem>
                        <FormLabel>Phone Number*</FormLabel>
                        <FormControl>
                            <Input placeholder="+1 (555) 123-4567" {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                )}
            />
            <div>
                 <FormLabel>Business Address*</FormLabel>
                <div className="space-y-4 mt-2">
                     <FormField
                        control={control}
                        name="country"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel className="text-xs text-muted-foreground">Country*</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select a country" />
                                    </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                    <SelectItem value="USA">United States</SelectItem>
                                    <SelectItem value="Nigeria">Nigeria</SelectItem>
                                    <SelectItem value="UK">United Kingdom</SelectItem>
                                    <SelectItem value="Canada">Canada</SelectItem>
                                </SelectContent>
                                </Select>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
                        {currentFields.map(formField => (
                             <FormField
                                key={formField.name}
                                control={control}
                                name={formField.name}
                                render={({ field }) => (
                                    <FormItem className={cn(formField.className)}>
                                        <FormLabel className="text-xs text-muted-foreground">{formField.label}{formField.required ? '*' : ''}</FormLabel>
                                        <FormControl>
                                            <Input placeholder={formField.placeholder} {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
