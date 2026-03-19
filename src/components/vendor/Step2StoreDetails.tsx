
"use client"

import { useFormContext } from "react-hook-form";
import { FormField, FormItem, FormLabel, FormControl, FormMessage, FormDescription } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { slugify } from "@/lib/utils";
import { CardTitle, CardDescription } from "../ui/card";
import { Bot, Loader2, UploadCloud, Wand2 } from "lucide-react";
import { useState } from "react";
import { createStorefrontAction } from "@/lib/actions";
import { Button } from "../ui/button";
import { GenerateButton } from "../ui/GenerateButton";

const initialState = {
  storeName: "",
  storeSlug: "",
  storefrontDescription: "",
};


export default function Step2StoreDetails() {
    const { control, setValue, watch, getValues } = useFormContext();
    const storeName = watch("storeName");
    const [isGenerating, setIsGenerating] = useState(false);

    const handleStoreNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const name = e.target.value;
        setValue("storeName", name);
        setValue("storeSlug", slugify(name));
    }
    
    const handleGenerateWithAi = async () => {
        const prompt = getValues("storeDescription");
        if (!prompt) {
            // Maybe set an error message
            return;
        }
        setIsGenerating(true);
        try {
            // The action now needs different arguments, but we can fake a FormData object
            const formData = new FormData();
            formData.append('prompt', prompt);
            
            const result = await createStorefrontAction(initialState, formData);
            
            setValue("storeName", result.storeName, { shouldValidate: true });
            setValue("storeSlug", result.storeSlug, { shouldValidate: true });
            setValue("storeDescription", result.storefrontDescription, { shouldValidate: true });
        } catch (error) {
            console.error("Failed to generate with AI", error);
            // Handle error state
        } finally {
            setIsGenerating(false);
        }
    }

    return (
        <div className="space-y-6">
            <div>
                <CardTitle>Store Details</CardTitle>
                <CardDescription>Tell us more about your store. You can also use our AI to generate details based on a description.</CardDescription>
            </div>
            
            <FormField
                control={control}
                name="storeDescription"
                render={({ field }) => (
                    <FormItem>
                        <FormLabel>Store Description</FormLabel>
                        <FormControl>
                            <Textarea placeholder="Describe what your store sells in a few sentences..." className="min-h-[120px]" {...field} />
                        </FormControl>
                         <FormDescription>
                           Describe your business, and our AI will generate a store name, slug, and refined description for you.
                        </FormDescription>
                        <FormMessage />
                    </FormItem>
                )}
            />

            <GenerateButton type="button" onClick={handleGenerateWithAi} disabled={isGenerating}>
                 {isGenerating ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                 {isGenerating ? 'Generating...' : 'Generate'}
            </GenerateButton>


            <FormField
                control={control}
                name="storeName"
                render={({ field }) => (
                    <FormItem>
                        <FormLabel>Store Name*</FormLabel>
                        <FormControl>
                            <Input placeholder="e.g., My Awesome Store" {...field} onChange={handleStoreNameChange} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                )}
            />
            <FormField
                control={control}
                name="storeSlug"
                render={({ field }) => (
                    <FormItem>
                        <FormLabel>Store Slug*</FormLabel>
                        <FormControl>
                            <Input placeholder="my-awesome-store" {...field} />
                        </FormControl>
                        <FormDescription>This will be your store's unique URL.</FormDescription>
                        <FormMessage />
                    </FormItem>
                )}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                    control={control}
                    name="storeLogo"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Store Logo</FormLabel>
                            <FormControl>
                                <div className="flex items-center justify-center w-full">
                                    <label htmlFor="logo-upload" className="flex flex-col items-center justify-center w-32 h-32 border-2 border-dashed rounded-full cursor-pointer bg-gray-50 hover:bg-gray-100">
                                        <div className="flex flex-col items-center justify-center text-center">
                                            <UploadCloud className="w-8 h-8 mb-2 text-gray-500" />
                                            <p className="text-xs text-gray-500"><span className="font-semibold">Upload Logo</span></p>
                                        </div>
                                        <input id="logo-upload" type="file" className="hidden" onChange={(e) => field.onChange(e.target.files)} />
                                    </label>
                                </div> 
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={control}
                    name="storeBanner"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Store Banner</FormLabel>
                            <FormControl>
                                <div className="flex items-center justify-center w-full">
                                    <label htmlFor="banner-upload" className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100">
                                        <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                            <UploadCloud className="w-8 h-8 mb-2 text-gray-500" />
                                            <p className="mb-2 text-sm text-gray-500"><span className="font-semibold">Click to upload</span></p>
                                        </div>
                                        <input id="banner-upload" type="file" className="hidden" onChange={(e) => field.onChange(e.target.files)} />
                                    </label>
                                </div> 
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
            </div>
        </div>
    );
}
