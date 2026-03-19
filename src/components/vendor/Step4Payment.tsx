
"use client"

import { useFormContext } from "react-hook-form";
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { CardTitle, CardDescription } from "../ui/card";
import { cn } from "@/lib/utils";
import { Label } from "@/components/ui/label";

type Country = 'USA' | 'Nigeria' | 'UK' | 'Canada';

export default function Step4Payment() {
    const { control, watch } = useFormContext();
    const paymentMethod = watch("paymentMethod");
    const selectedCountry = watch('country') as Country;

    const bankFieldConfigs: Record<Country, { name: string; label: string; placeholder: string; required?: boolean }[]> = {
        'USA': [
            { name: 'accountHolderName', label: 'Account Holder Name*', placeholder: 'John Doe', required: true },
            { name: 'accountNumber', label: 'Account Number*', placeholder: '123456789', required: true },
            { name: 'routingNumber', label: 'Routing Number*', placeholder: '110000000', required: true }
        ],
        'Nigeria': [
            { name: 'accountHolderName', label: 'Account Holder Name*', placeholder: 'Tunde Oladipo', required: true },
            { name: 'accountNumber', label: 'Account Number (NUBAN)*', placeholder: '0123456789', required: true },
            { name: 'bankName', label: 'Bank Name*', placeholder: 'GTBank', required: true }
        ],
        'UK': [
            { name: 'accountHolderName', label: 'Account Holder Name*', placeholder: 'Jane Smith', required: true },
            { name: 'accountNumber', label: 'Account Number*', placeholder: '12345678', required: true },
            { name: 'sortCode', label: 'Sort Code*', placeholder: '12-34-56', required: true }
        ],
        'Canada': [
            { name: 'accountHolderName', label: 'Account Holder Name*', placeholder: 'John Appleseed', required: true },
            { name: 'institutionNumber', label: 'Institution Number*', placeholder: '001', required: true },
            { name: 'transitNumber', label: 'Transit Number*', placeholder: '12345', required: true },
            { name: 'accountNumber', label: 'Account Number*', placeholder: '1234567', required: true },
        ]
    };
    
    const currentBankFields = bankFieldConfigs[selectedCountry] || bankFieldConfigs['USA'];

    return (
        <div className="space-y-6">
             <div>
                <CardTitle>Payment & Withdrawal Setup</CardTitle>
                <CardDescription>How would you like to receive your payments?</CardDescription>
            </div>
             <FormField
                control={control}
                name="paymentMethod"
                render={({ field }) => (
                    <FormItem className="space-y-3">
                        <FormLabel>Payment Method*</FormLabel>
                        <FormControl>
                            <RadioGroup
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                            className="flex flex-col md:flex-row gap-4"
                            >
                                <FormItem className="flex-1">
                                    <FormControl>
                                        <RadioGroupItem value="bank" id="bank" className="peer sr-only" />
                                    </FormControl>
                                    <Label htmlFor="bank" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                                        Bank Transfer
                                    </Label>
                                </FormItem>
                                <FormItem className="flex-1">
                                    <FormControl>
                                        <RadioGroupItem value="paypal" id="paypal" className="peer sr-only" />
                                    </FormControl>
                                    <Label htmlFor="paypal" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                                        PayPal
                                    </Label>
                                </FormItem>
                            </RadioGroup>
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                )}
            />
            
            <div className={cn("space-y-6 transition-opacity", paymentMethod === 'bank' ? 'opacity-100' : 'opacity-50 pointer-events-none')}>
                <h3 className="text-lg font-medium">Bank Details for {selectedCountry}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   {currentBankFields.map(fieldConfig => (
                         <FormField
                            key={fieldConfig.name}
                            control={control}
                            name={fieldConfig.name}
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>{fieldConfig.label}</FormLabel>
                                    <FormControl>
                                        <Input 
                                            {...field}
                                            placeholder={fieldConfig.placeholder}
                                            disabled={paymentMethod !== 'bank'} 
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                   ))}
                </div>
            </div>

            <div className={cn("space-y-6 transition-opacity", paymentMethod === 'paypal' ? 'opacity-100' : 'opacity-50 pointer-events-none')}>
                <h3 className="text-lg font-medium">PayPal Details</h3>
                <FormField
                    control={control}
                    name="paypalEmail"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>PayPal Email*</FormLabel>
                            <FormControl><Input type="email" {...field} disabled={paymentMethod !== 'paypal'} /></FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
            </div>
        </div>
    );
}
