
"use client"

import { useFormContext } from "react-hook-form";
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { PlusCircle, Trash2, UploadCloud, Wand2, Loader2, FileText, X, PlayCircle, Image as ImageIcon, Check } from "lucide-react";
import { CardTitle, CardDescription, Card, CardHeader, CardContent } from "../ui/card";
import { useState, useEffect, useRef } from "react";
import { createProductsFromListAction } from "@/lib/actions";
import { useToast } from "@/hooks/use-toast";
import Papa from "papaparse";
import Image from "next/image";
import { GeneratedProduct } from "@/ai/schemas/product-schema";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Attribute, AttributeCard } from "../dashboard/AttributeCard";
import { GenerateButton } from "../ui/GenerateButton";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter, DialogClose } from "../ui/dialog";

type Step6ProductProps = {
    onProductsSaved: () => void;
};


export default function Step6Product({ onProductsSaved }: Step6ProductProps) {
    const { setValue, control } = useFormContext();
    const [pastedList, setPastedList] = useState("");
    const [isGenerating, setIsGenerating] = useState(false);
    const [generatedProducts, setGeneratedProducts] = useState<GeneratedProduct[]>([]);
    const [isReviewing, setIsReviewing] = useState(false);
    const { toast } = useToast();
    const [manualMediaFiles, setManualMediaFiles] = useState<File[]>([]);
    const [attributes, setAttributes] = useState<Attribute[]>([]);

    const addAttribute = () => {
        setAttributes([...attributes, { id: Date.now(), name: '', values: [], forVariations: false }]);
    };

    const updateAttribute = (id: number, updatedAttribute: Attribute) => {
        setAttributes(attributes.map(attr => attr.id === id ? updatedAttribute : attr));
    };

    const removeAttribute = (id: number) => {
        setAttributes(attributes.filter(attr => attr.id !== id));
    };
    
    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            Papa.parse(file, {
                header: true,
                complete: (results) => {
                    const csvText = Papa.unparse(results.data);
                    setPastedList(csvText);
                    toast({ title: "CSV Loaded", description: "CSV content is ready for AI generation." });
                },
                error: (error: any) => {
                    toast({ title: "Error reading CSV", description: error.message, variant: "destructive" });
                }
            });
        }
    };
    
    const handleManualFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            setManualMediaFiles(prev => [...prev, ...Array.from(e.target.files!)]);
        }
    }

    const removeManualMedia = (index: number) => {
        setManualMediaFiles(prev => prev.filter((_, i) => i !== index));
    }


    const handleGenerateProducts = async () => {
        if (!pastedList.trim()) {
            toast({ title: "Input Required", description: "Please paste a product list or upload a CSV first.", variant: "destructive"});
            return;
        }
        setIsGenerating(true);
        setGeneratedProducts([]);
        try {
            const result = await createProductsFromListAction({ productList: pastedList });
            if (result && result.products) {
                setGeneratedProducts(result.products);
                setIsReviewing(true);
                toast({ title: "Products Generated!", description: "Review and accept the products below." });
            } else {
                throw new Error("AI did not return products.");
            }
        } catch (error) {
            console.error(error);
            toast({ title: "AI Generation Failed", description: "Something went wrong. Please try again.", variant: "destructive" });
        } finally {
            setIsGenerating(false);
        }
    }

    const handleProductChange = (index: number, field: keyof GeneratedProduct, value: string | number | string[]) => {
        const updatedProducts = [...generatedProducts];
        (updatedProducts[index] as any)[field] = value;
        setGeneratedProducts(updatedProducts);
    };

    const handleDeleteProduct = (index: number) => {
        setGeneratedProducts(prev => prev.filter((_, i) => i !== index));
    };
    
    const handleSaveProducts = () => {
        if (generatedProducts.length > 0) {
            const firstProduct = generatedProducts[0];
            setValue('productName', firstProduct.name);
            setValue('productDescription', firstProduct.description);
            setValue('productCategory', firstProduct.category);
            setValue('price', firstProduct.price);
        }
        toast({ title: `Saved ${generatedProducts.length} products!`, description: "You can continue with registration."});
        setIsReviewing(false);
        onProductsSaved();
    }
    
    const handleStartOver = () => {
        setGeneratedProducts([]);
        setIsReviewing(false);
        setPastedList("");
    }
    
    return (
        <div className="space-y-6">
            <div>
                <CardTitle>List Your First Product (Optional)</CardTitle>
                <CardDescription>Get a head start by listing your first product. You can add one manually, or use AI to generate products from a list or CSV file.</CardDescription>
            </div>

            <Tabs defaultValue="ai-generate">
                <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="ai-generate">Generate with AI</TabsTrigger>
                    <TabsTrigger value="manual">Add Manually</TabsTrigger>
                </TabsList>
                <TabsContent value="ai-generate" className="mt-6">
                    <div className="space-y-4 rounded-lg border p-4 bg-secondary/30">
                        <div className="flex items-center gap-2">
                            <Wand2 className="w-5 h-5 text-primary"/>
                            <h3 className="text-lg font-semibold">Generate Products from a List</h3>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="product-list-paste">Paste a product list or upload a CSV</Label>
                            <Textarea 
                                id="product-list-paste"
                                placeholder={`Example:\nRed Velvet Cake, 80.00, A classic red velvet with cream cheese frosting.\nChocolate Chip Cookies (dozen), 25.00, Soft and chewy, packed with chocolate.`}
                                className="min-h-[150px] bg-background"
                                value={pastedList}
                                onChange={(e) => setPastedList(e.target.value)}
                            />
                        </div>
                        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2">
                             <GenerateButton type="button" onClick={handleGenerateProducts} disabled={isGenerating}>
                                {isGenerating ? <Loader2 className="mr-2 h-4 w-4 animate-spin"/> : null}
                                {isGenerating ? 'Generating...' : 'Generate'}
                             </GenerateButton>
                             <Button type="button" variant="outline" className="bg-background" asChild>
                                <label htmlFor="csv-upload" className="cursor-pointer">
                                    <FileText className="mr-2 h-4 w-4" /> Upload CSV
                                    <input id="csv-upload" type="file" accept=".csv" className="hidden" onChange={handleFileChange} />
                                </label>
                            </Button>
                            <Button type="button" variant="link" asChild>
                                <a href="/sample-products.csv" download>Download Sample CSV</a>
                            </Button>
                        </div>
                    </div>
                </TabsContent>
                <TabsContent value="manual" className="mt-6">
                    <div className="space-y-6 rounded-lg border p-4">
                        <FormField
                            control={control}
                            name="productName"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Product Name</FormLabel>
                                    <FormControl>
                                        <Input placeholder="e.g., Handcrafted Leather Wallet" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                         <FormField
                            control={control}
                            name="shortDescription"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Short Description</FormLabel>
                                    <FormControl>
                                        <Textarea placeholder="A brief, catchy summary of your product." {...field} rows={2}/>
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                         <FormField
                            control={control}
                            name="fullDescription"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Full Description</FormLabel>
                                    <FormControl>
                                        <Textarea placeholder="Describe your product in detail..." {...field} className="min-h-[120px]" />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                         <FormField
                            control={control}
                            name="productCategory"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Product Category</FormLabel>
                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                        <FormControl>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select a category" />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            <SelectItem value="electronics">Electronics</SelectItem>
                                            <SelectItem value="apparel">Apparel</SelectItem>
                                            <SelectItem value="home-goods">Home Goods</SelectItem>
                                            <SelectItem value="handmade">Handmade</SelectItem>
                                            <SelectItem value="food">Food & Catering</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <FormField
                                control={control}
                                name="price"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Price</FormLabel>
                                        <FormControl>
                                            <Input type="number" placeholder="0.00" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                             <FormField
                                control={control}
                                name="discountedPrice"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Discounted Price (Optional)</FormLabel>
                                        <FormControl>
                                            <Input type="number" placeholder="0.00" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>

                         <div className="space-y-2">
                            <Label>Product Media</Label>
                             <div className="flex items-center justify-center w-full">
                                <label htmlFor="manual-media-upload" className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100">
                                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                        <UploadCloud className="w-8 h-8 mb-2 text-gray-500" />
                                        <p className="mb-2 text-sm text-gray-500"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                                        <p className="text-xs text-gray-500">Images or video</p>
                                    </div>
                                    <input id="manual-media-upload" type="file" multiple className="hidden" onChange={handleManualFileChange} />
                                </label>
                            </div>
                            {manualMediaFiles.length > 0 && (
                                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2 mt-2">
                                    {manualMediaFiles.map((file, index) => (
                                        <div key={index} className="relative group aspect-square">
                                            {file.type.startsWith('image/') ? (
                                                <Image src={URL.createObjectURL(file)} alt={`preview-${index}`} width={200} height={200} className="rounded-md object-cover w-full h-full" />
                                            ) : (
                                                <div className="w-full h-full bg-black rounded-md flex items-center justify-center">
                                                    <PlayCircle className="w-8 h-8 text-white"/>
                                                </div>
                                            )}
                                             <Button
                                                type="button"
                                                variant="destructive"
                                                size="icon"
                                                className="absolute -top-2 -right-2 h-6 w-6 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                                                onClick={() => removeManualMedia(index)}
                                            >
                                                <X className="h-4 w-4"/>
                                            </Button>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                        
                        <div className="space-y-4">
                             <div className="space-y-2">
                                <Label>Product Attributes</Label>
                                <div className="space-y-4">
                                    {attributes.map((attr) => (
                                        <AttributeCard
                                            key={attr.id}
                                            attribute={attr}
                                            onUpdate={updateAttribute}
                                            onRemove={removeAttribute}
                                        />
                                    ))}
                                </div>
                            </div>
                            <div className="pt-2">
                                <Button type="button" variant="outline" onClick={addAttribute}>
                                    <PlusCircle className="mr-2 h-4 w-4" /> Add Attribute
                                </Button>
                            </div>
                        </div>

                         <FormField
                            control={control}
                            name="stock"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Stock Quantity</FormLabel>
                                    <FormControl>
                                        <Input type="number" placeholder="e.g., 100" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </div>
                </TabsContent>
            </Tabs>
            
            <Dialog open={isReviewing} onOpenChange={setIsReviewing}>
                <DialogContent className="max-w-4xl w-full p-0 flex flex-col h-full md:h-[90vh]">
                     <DialogHeader className="p-6 pb-0">
                        <DialogTitle className="text-xl">Bulk Add Products with AI</DialogTitle>
                        <DialogDescription>Review and edit the products generated by AI. Click "Save Products" when you're done.</DialogDescription>
                    </DialogHeader>
                    
                    <div className="flex-1 overflow-y-auto px-6 space-y-4">
                        {generatedProducts.map((product, index) => (
                            <div key={index} className="p-4 border bg-background rounded-lg flex flex-col md:flex-row gap-4">
                                <div className="md:w-1/4 space-y-2 flex-shrink-0">
                                    <div className="relative aspect-square w-full rounded-md overflow-hidden bg-slate-100 flex flex-col items-center justify-center">
                                        {product.imageUrl ? (
                                            <Image 
                                                src={product.imageUrl} 
                                                alt={product.name} 
                                                layout="fill" 
                                                objectFit="cover"
                                                data-ai-hint={product.imageHint}
                                            />
                                        ) : (
                                            <ImageIcon className="w-10 h-10 text-slate-400"/>
                                        )}
                                        <Button type="button" variant="link" className="absolute bottom-0 w-full bg-black/30 text-white backdrop-blur-sm rounded-none">
                                            Generate
                                        </Button>
                                    </div>
                                </div>
                                <div className="flex-1 space-y-4">
                                    <div className="grid grid-cols-1 sm:grid-cols-6 gap-4">
                                        <div className="sm:col-span-3 space-y-1">
                                            <Label className="text-xs">Name</Label>
                                            <Input 
                                                value={product.name} 
                                                onChange={(e) => handleProductChange(index, 'name', e.target.value)}
                                            />
                                        </div>
                                        <div className="sm:col-span-2 space-y-1">
                                            <Label className="text-xs">Price</Label>
                                            <Input 
                                                type="number"
                                                value={product.price}
                                                onChange={(e) => handleProductChange(index, 'price', parseFloat(e.target.value) || 0)}
                                            />
                                        </div>
                                        <div className="sm:col-span-1 space-y-1">
                                            <Label className="text-xs">Stock</Label>
                                            <Input
                                                type="number"
                                                defaultValue={100}
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-1">
                                        <Label className="text-xs">Description</Label>
                                        <Textarea 
                                            value={product.description} 
                                            onChange={(e) => handleProductChange(index, 'description', e.target.value)}
                                            className="min-h-[80px]"
                                            rows={3}
                                        />
                                    </div>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div className="space-y-1">
                                            <Label className="text-xs">Category</Label>
                                            <Input
                                                value={product.category || ''} 
                                                onChange={(e) => handleProductChange(index, 'category', e.target.value)}
                                            />
                                        </div>
                                        <div className="space-y-1">
                                            <Label className="text-xs">Tags</Label>
                                            <Input
                                                value={Array.isArray(product.tags) ? product.tags.join(', ') : ''} 
                                                onChange={(e) => handleProductChange(index, 'tags', e.target.value.split(',').map(s => s.trim()))}
                                            />
                                        </div>
                                    </div>
                                </div>
                                <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-destructive self-start shrink-0" onClick={() => handleDeleteProduct(index)}>
                                    <Trash2 className="w-5 h-5"/>
                                </Button>
                            </div>
                        ))}
                    </div>
                     <DialogFooter className="p-6 pt-4 border-t bg-background">
                        <Button variant="outline" onClick={handleStartOver}>Start Over</Button>
                        <Button className="bg-primary hover:bg-primary/90" onClick={handleSaveProducts}>
                            <Check className="mr-2 h-4 w-4" />
                            Save {generatedProducts.length} Products
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}
