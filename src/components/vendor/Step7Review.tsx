
"use client"

import { useFormContext } from "react-hook-form";
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../ui/card";
import { Separator } from "../ui/separator";

export default function Step7Review() {
    const { control, getValues } = useFormContext();
    const data = getValues();

    const InfoSection = ({ title, children }: { title: string, children: React.ReactNode }) => (
        <div>
            <h3 className="text-lg font-semibold mb-2">{title}</h3>
            <div className="space-y-1 text-sm text-muted-foreground">{children}</div>
        </div>
    );

    const InfoItem = ({ label, value }: { label: string, value: any }) => (
        <div className="flex justify-between">
            <span className="font-medium text-foreground">{label}:</span>
            <span>{value || "N/A"}</span>
        </div>
    );

    return (
        <div className="space-y-6">
            <div>
                <CardTitle>Review & Submit</CardTitle>
                <CardDescription>Please review all the information you've provided before submitting.</CardDescription>
            </div>

            <Card className="p-6">
                <CardHeader className="p-0 mb-4">
                    <CardTitle className="text-xl">Account & Store Details</CardTitle>
                </CardHeader>
                <CardContent className="p-0 space-y-4">
                    <InfoSection title="Account">
                        <InfoItem label="Full Name" value={data.fullName} />
                        <InfoItem label="Email" value={data.email} />
                    </InfoSection>
                    <Separator />
                    <InfoSection title="Store">
                        <InfoItem label="Store Name" value={data.storeName} />
                        <InfoItem label="Store Slug" value={data.storeSlug} />
                        <InfoItem label="Store Description" value={data.storeDescription} />
                    </InfoSection>
                </CardContent>
            </Card>

             <Card className="p-6">
                <CardHeader className="p-0 mb-4">
                    <CardTitle className="text-xl">Business & Payment</CardTitle>
                </CardHeader>
                <CardContent className="p-0 space-y-4">
                    <InfoSection title="Business Information">
                        <InfoItem label="Phone Number" value={data.phoneNumber} />
                        <InfoItem label="Address" value={`${data.street}, ${data.city}, ${data.state}, ${data.country} ${data.postalCode}`} />
                    </InfoSection>
                    <Separator />
                    <InfoSection title="Payment">
                        <InfoItem label="Method" value={data.paymentMethod} />
                        {data.paymentMethod === 'bank' ? (
                            <>
                                <InfoItem label="Bank Name" value={data.bankName} />
                                <InfoItem label="Account Name" value={data.accountHolderName} />
                                <InfoItem label="Account Number" value={data.accountNumber} />
                            </>
                        ) : (
                            <InfoItem label="PayPal Email" value={data.paypalEmail} />
                        )}
                    </InfoSection>
                </CardContent>
            </Card>

            {data.productName && (
                 <Card className="p-6">
                    <CardHeader className="p-0 mb-4">
                        <CardTitle className="text-xl">First Product</CardTitle>
                    </CardHeader>
                    <CardContent className="p-0 space-y-4">
                        <InfoItem label="Product Name" value={data.productName} />
                        <InfoItem label="Category" value={data.productCategory} />
                    </CardContent>
                </Card>
            )}

            <FormField
                control={control}
                name="confirmInformation"
                render={({ field }) => (
                    <FormItem className="flex flex-row items-start space-x-3 space-y-0 mt-8">
                         <FormControl>
                            <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                        </FormControl>
                        <div className="space-y-1 leading-none">
                            <FormLabel>
                                I confirm all the information provided is accurate.
                            </FormLabel>
                             <FormMessage />
                        </div>
                    </FormItem>
                )}
            />
        </div>
    );
}
