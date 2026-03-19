
"use client"

import { useState } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

import { Stepper } from "@/components/vendor/Stepper";
import Step1Account from "@/components/vendor/Step1Account";
import Step2StoreDetails from "@/components/vendor/Step2StoreDetails";
import Step3BusinessInfo from "@/components/vendor/Step3BusinessInfo";
import Step4Payment from "@/components/vendor/Step4Payment";
import Step5Shipping from "@/components/vendor/Step5Shipping";
import Step6Product from "@/components/vendor/Step6Product";
import Step7Review from "@/components/vendor/Step7Review";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { X } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";

const vendorSchema = z.object({
  // Step 1
  fullName: z.string().min(1, "Full name is required"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  confirmPassword: z.string(),
  agreeToTerms: z.boolean().refine(val => val === true, "You must agree to the terms and conditions"),
  
  // Step 2
  storeName: z.string().min(1, "Store name is required"),
  storeSlug: z.string().min(1, "Store slug is required"),
  storeLogo: z.any().optional(),
  storeBanner: z.any().optional(),
  storeDescription: z.string().optional(),
  storeCategories: z.array(z.string()).optional(),
  
  // Step 3
  businessRegNumber: z.string().optional(),
  taxId: z.string().optional(),
  phoneNumber: z.string().min(1, "Phone number is required"),
  street: z.string().min(1, "Street is required"),
  city: z.string().min(1, "City is required"),
  state: z.string().min(1, "State/Province is required"),
  country: z.string().min(1, "Country is required"),
  postalCode: z.string().min(1, "Postal code is required"),
  
  // Step 4
  paymentMethod: z.enum(["bank", "paypal"]),
  bankName: z.string().optional(),
  accountNumber: z.string().optional(),
  accountHolderName: z.string().optional(),
  routingNumber: z.string().optional(),
  sortCode: z.string().optional(),
  institutionNumber: z.string().optional(),
  transitNumber: z.string().optional(),
  swiftCode: z.string().optional(),
  paypalEmail: z.string().email("Invalid PayPal email").optional(),
  savePaymentMethod: z.boolean().optional(),
  
  // Step 5
  handleOwnShipping: z.boolean().optional(),
  logisticsPartner: z.string().optional(),
  flatRateShipping: z.string().optional(),
  freeShippingThreshold: z.string().optional(),

  // Step 6 (Optional Product)
  productName: z.string().optional(),
  productCategory: z.string().optional(),
  productImages: z.any().optional(),
  productDescription: z.string().optional(),
  shortDescription: z.string().optional(),
  fullDescription: z.string().optional(),
  price: z.string().optional(),
  discountedPrice: z.string().optional(),
  stock: z.string().optional(),
  productVariations: z.array(z.object({
      name: z.string(),
      price: z.string(),
      stock: z.string(),
      sku: z.string().optional(),
      weight: z.string().optional(),
      dimensions: z.string().optional(),
  })).optional(),

  // Step 7
  confirmInformation: z.boolean().refine(val => val === true, "You must confirm the information is accurate"),

}).refine(data => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
}).refine(data => {
    if (data.paymentMethod === 'bank') {
        return !!data.accountHolderName && !!data.accountNumber;
    }
    return true;
}, {
    message: "Bank details are required",
    path: ["bankName"],
}).refine(data => {
    if (data.paymentMethod === 'paypal') {
        return !!data.paypalEmail;
    }
    return true;
}, {
    message: "PayPal email is required",
    path: ["paypalEmail"],
});


export default function VendorRegistrationPage() {
    const [currentStep, setCurrentStep] = useState(1);
    const router = useRouter();
    const { login } = useAuth();
    const steps = [
        { num: 1, title: 'Account' },
        { num: 2, title: 'Store Details' },
        { num: 3, title: 'Business Info' },
        { num: 4, title: 'Payment' },
        { num: 5, title: 'Shipping' },
        { num: 6, title: 'First Product' },
        { num: 7, title: 'Review' },
    ];
    
    const methods = useForm({
        resolver: zodResolver(vendorSchema),
        defaultValues: {
            fullName: "",
            email: "",
            password: "",
            confirmPassword: "",
            agreeToTerms: false,
            confirmInformation: false,
            productVariations: [],
            paymentMethod: 'bank',
            storeName: "",
            storeSlug: "",
            storeDescription: "",
            businessRegNumber: "",
            taxId: "",
            phoneNumber: "",
            street: "",
            city: "",
            state: "",
            country: "USA",
            postalCode: "",
            bankName: "",
            accountNumber: "",
            accountHolderName: "",
            routingNumber: "",
            sortCode: "",
            institutionNumber: "",
            transitNumber: "",
            swiftCode: "",
            paypalEmail: "",
            logisticsPartner: "",
            flatRateShipping: "",
            freeShippingThreshold: "",
            productName: "",
            productCategory: "",
            productDescription: "",
            shortDescription: "",
            fullDescription: "",
            price: "",
            discountedPrice: "",
            stock: "",
        },
    });

    const { handleSubmit, trigger } = methods;

    const nextStep = async () => {
        let fieldsToValidate: (keyof z.infer<typeof vendorSchema>)[] = [];
        switch(currentStep) {
            case 1: fieldsToValidate = ['fullName', 'email', 'password', 'confirmPassword', 'agreeToTerms']; break;
            case 2: fieldsToValidate = ['storeName', 'storeSlug']; break;
            case 3: fieldsToValidate = ['phoneNumber', 'street', 'city', 'state', 'country', 'postalCode']; break;
            case 4: 
                const paymentMethod = methods.getValues('paymentMethod');
                if (paymentMethod === 'bank') {
                    const country = methods.getValues('country');
                    if (country === 'USA') fieldsToValidate = ['accountHolderName', 'accountNumber', 'routingNumber'];
                    else if (country === 'Nigeria') fieldsToValidate = ['accountHolderName', 'accountNumber', 'bankName'];
                    else if (country === 'UK') fieldsToValidate = ['accountHolderName', 'accountNumber', 'sortCode'];
                    else if (country === 'Canada') fieldsToValidate = ['accountHolderName', 'institutionNumber', 'transitNumber', 'accountNumber'];
                    else fieldsToValidate = ['accountHolderName', 'accountNumber', 'bankName'];
                } else {
                    fieldsToValidate = ['paypalEmail'];
                }
                break;
            case 5: break; // No required fields, validation handled inside component logic
            case 6: // This step is now handled by the component itself, which calls nextStep on save.
                setCurrentStep(prev => Math.min(prev + 1, steps.length));
                return;
            case 7:
                 const isConfirmed = await trigger(['confirmInformation']);
                 if(isConfirmed) {
                     handleSubmit(onSubmit)();
                 }
                 return;
        }
        
        const isValid = fieldsToValidate.length > 0 ? await trigger(fieldsToValidate) : true;
        
        if (isValid) {
            setCurrentStep(prev => Math.min(prev + 1, steps.length));
        }
    };

    const prevStep = () => {
        setCurrentStep(prev => Math.max(prev - 1, 1));
    };
    
    const onSubmit = (data: z.infer<typeof vendorSchema>) => {
        console.log("Form Submitted", data);
        login({
            userType: 'business',
            businessSlug: data.storeSlug
        });
        router.push('/dashboard');
    };
    
    return (
        <FormProvider {...methods}>
            <div className="min-h-screen bg-slate-50">
                <header className="sticky top-0 z-40 w-full bg-background/80 backdrop-blur-sm border-b">
                    <div className="container mx-auto h-16 flex items-center justify-between">
                         <h1 className="text-xl font-semibold">Vendor Registration</h1>
                         <Button variant="ghost" size="icon" onClick={() => router.push('/register')}>
                            <X className="h-5 w-5"/>
                            <span className="sr-only">Close</span>
                         </Button>
                    </div>
                </header>
                <main className="container mx-auto px-4 py-8 md:py-12">
                    <div className="max-w-4xl mx-auto">
                        <div className="mb-12 pt-4">
                            <Stepper steps={steps} currentStep={currentStep} />
                        </div>

                        <form onSubmit={handleSubmit(onSubmit)} className="mt-12 bg-card p-4 md:p-8 rounded-lg shadow-lg border">
                            {currentStep === 1 && <Step1Account />}
                            {currentStep === 2 && <Step2StoreDetails />}
                            {currentStep === 3 && <Step3BusinessInfo />}
                            {currentStep === 4 && <Step4Payment />}
                            {currentStep === 5 && <Step5Shipping />}
                            {currentStep === 6 && <Step6Product onProductsSaved={nextStep} />}
                            {currentStep === 7 && <Step7Review />}

                            <div className="mt-8 flex justify-between">
                                {currentStep > 1 && (
                                    <Button type="button" variant="outline" onClick={prevStep}>
                                        Previous
                                    </Button>
                                )}
                                <div className="ml-auto">
                                {currentStep < steps.length ? (
                                     <Button type="button" onClick={nextStep}>
                                        Next
                                    </Button>
                                ) : (
                                    <Button type="submit">
                                        Submit Application
                                    </Button>
                                )}
                                </div>
                            </div>
                        </form>
                    </div>
                </main>
            </div>
        </FormProvider>
    );
}
