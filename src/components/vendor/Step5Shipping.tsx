
"use client"

import { useFormContext } from "react-hook-form";
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { CardTitle, CardDescription } from "../ui/card";
import { cn } from "@/lib/utils";

export default function Step5Shipping() {
    const { control, watch } = useFormContext();
    const handleOwnShipping = watch("handleOwnShipping");
    const shippingPartners = ["DHL", "FedEx", "UPS", "Local Courier"]; // Mock data

    return (
        <div className="space-y-6">
            <div>
                <CardTitle>Shipping Preferences</CardTitle>
                <CardDescription>Set up how you'll handle shipping for your products.</CardDescription>
            </div>
            <FormField
                control={control}
                name="handleOwnShipping"
                render={({ field }) => (
                    <FormItem className="flex flex-row items-center space-x-3 space-y-0 rounded-md border p-4">
                        <FormControl>
                            <Checkbox
                                checked={field.value}
                                onCheckedChange={field.onChange}
                            />
                        </FormControl>
                        <div className="space-y-1 leading-none">
                            <FormLabel>
                                I handle my own shipping
                            </FormLabel>
                        </div>
                    </FormItem>
                )}
            />

            <div className={cn("space-y-6 transition-opacity", handleOwnShipping ? 'opacity-50 pointer-events-none' : 'opacity-100')}>
                <FormField
                    control={control}
                    name="logisticsPartner"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Preferred Logistics Partner</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value} disabled={handleOwnShipping}>
                                <FormControl>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select a logistics partner" />
                                    </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                    {shippingPartners.map(partner => (
                                        <SelectItem key={partner} value={partner}>{partner}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            <FormMessage />
                        </FormItem>
                    )}
                />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <FormField
                    control={control}
                    name="flatRateShipping"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Flat Rate Shipping (per order)</FormLabel>
                            <FormControl>
                               <Input type="number" placeholder="e.g., 10.00" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                 <FormField
                    control={control}
                    name="freeShippingThreshold"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Free Shipping Threshold (optional)</FormLabel>
                            <FormControl>
                               <Input type="number" placeholder="e.g., 100.00" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
            </div>
        </div>
    );
}
