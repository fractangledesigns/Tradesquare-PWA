
"use client"

import React, { useState, useEffect, useCallback } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import { useToast } from "@/hooks/use-toast"
import { cn } from "@/lib/utils"
import { DateRange } from "react-day-picker"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

import {
  Package,
  UploadCloud,
  Trash2,
  X,
  PlusCircle,
  GripVertical,
  CalendarIcon,
  Info,
  Link as LinkIcon,
  PlayCircle,
  Search,
  Book,
  Tag,
  BedDouble,
  Bath,
  Armchair as ArmchairIcon,
  Wifi,
  Car,
  Wind,
  CarFront,
} from "lucide-react"
import { format } from "date-fns"
import { useChatWidget } from "@/hooks/use-chat-widget"
import { CloseButton } from "@/components/ui/close-button"

type MediaItem = {
    id: number;
    url: string;
    file?: File;
    isPrimary: boolean;
    type: 'image' | 'video';
}

type LinkedProduct = {
    id: string;
    name: string;
    imageUrl: string;
    price: number;
}

const allProducts: LinkedProduct[] = [
    { id: '1', name: 'Handcrafted Ceramic Mug', price: 25, imageUrl: 'https://placehold.co/600x400.png' },
    { id: '5', name: 'Minimalist Clay Vase', price: 55, imageUrl: 'https://placehold.co/600x400.png' },
    { id: '6', name: 'Ceramic Dinner Plate Set', price: 120, imageUrl: 'https://placehold.co/600x400.png' },
    { id: 'c1', name: 'Red Velvet Cake', price: 80, imageUrl: 'https://placehold.co/600x400.png' },
    { id: 'c2', name: 'Carrot Cake', price: 90, imageUrl: 'https://placehold.co/600x400.png' },
]

const initialProductState = {
    basicInfo: {
        name: "",
        shortDescription: "",
        fullDescription: "",
        price: "",
        discountedPrice: "",
        discountDateRange: undefined as DateRange | undefined,
        category: "",
        groups: [] as string[],
        tags: [] as string[],
        media: [] as MediaItem[],
    },
    rentalInfo: {
        media: [] as MediaItem[],
    },
    promotionalMedia: {
        landscape: [] as MediaItem[],
        portrait: [] as MediaItem[],
    },
    variants: {
        attributes: [
            { name: 'Color', options: ['Black', 'White'] },
            { name: 'Size', options: ['S', 'M', 'L'] },
        ] as { name: string; options: string[] }[],
        combinations: [
            { id: 1, Color: 'Black', Size: 'M', price: '', sku: '', weight: '', dimensions: { l: '', w: '', h: '' }, stock: '' },
        ] as any[]
    },
    customOptions: [
        { id: 1, label: 'Gift Wrap', type: 'checkbox', cost: '2.00', description: '', showDescription: false, date: null as Date | null }
    ] as { id: number, label: string, type: string, cost: string, description: string, showDescription: boolean, date?: Date | null }[],
    inventory: {
        tracking: 'enable',
        lowStockThreshold: 10,
        allowBackorders: 'no',
    },
    shipping: {
        type: 'courier',
        weight: '',
        dimensions: { l: '', w: '', h: '' },
        freeInLocal: false,
        notes: '',
    },
    seo: {
        title: '',
        description: '',
        visibility: 'draft',
        publishDate: null as Date | null,
    },
    linkedProducts: {
        upsells: [] as LinkedProduct[],
        crossSells: [] as LinkedProduct[],
    }
};

const categories = ["Electronics", "Apparel", "Home Goods", "Books", "Toys & Games", "Handmade", "Food & Catering"];


export default function AddProductPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [product, setProduct] = useState(initialProductState)
  const [productType, setProductType] = useState('standard');
  const [isDragging, setIsDragging] = useState<string | false>(false);
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const promoLandscapeInputRef = React.useRef<HTMLInputElement>(null);
  const promoPortraitInputRef = React.useRef<HTMLInputElement>(null);
  const [mediaUrl, setMediaUrl] = useState('');
  const [promoUrls, setPromoUrls] = useState({ landscape: '', portrait: '' });
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<LinkedProduct[]>([]);
  const { setAiProductData } = useChatWidget();

  useEffect(() => {
    if (searchQuery.trim() === '') {
        setSearchResults([]);
        return;
    }

    const filteredProducts = allProducts.filter(p =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !product.linkedProducts.upsells.some(lp => lp.id === p.id) &&
        !product.linkedProducts.crossSells.some(lp => lp.id === p.id)
    );
    setSearchResults(filteredProducts);
  }, [searchQuery, product.linkedProducts]);

  useEffect(() => {
    setAiProductData(product);
  }, [product, setAiProductData]);

  const handleAiData = (data: any) => {
    setProduct(prev => ({
        ...prev,
        basicInfo: {
            ...prev.basicInfo,
            name: data.name || prev.basicInfo.name,
            shortDescription: data.shortDescription || prev.basicInfo.shortDescription,
            fullDescription: data.fullDescription || prev.basicInfo.fullDescription,
            price: data.price?.toString() || prev.basicInfo.price,
            category: data.category || prev.basicInfo.category,
            tags: data.tags || prev.basicInfo.tags,
        }
    }))
  }

  useEffect(() => {
    // This is a bit of a hack to get the AI data into the form.
    // In a real app, you'd use a more robust state management solution.
    // @ts-ignore
    window.updateProductForm = handleAiData;
    return () => {
        // @ts-ignore
        delete window.updateProductForm;
    }
  }, []);



  const handleAttributeChange = (index: number, field: 'name' | 'options', value: string) => {
    setProduct(prev => {
        const newAttributes = JSON.parse(JSON.stringify(prev.variants.attributes));
        const oldAttributeName = newAttributes[index].name;

        if (field === 'name') {
            newAttributes[index].name = value;
        } else if (field === 'options') {
            newAttributes[index].options = value.split(',').map(s => s.trim()).filter(Boolean);
        }

        const updatedProduct = {
            ...prev,
            variants: {
                ...prev.variants,
                attributes: newAttributes,
            }
        };

        const activeAttributes = updatedProduct.variants.attributes.filter(attr => attr.options.length > 0 && attr.name);

        if (activeAttributes.length > 0) {
            const newCombinations = generateCombinations(activeAttributes);
            
            updatedProduct.variants.combinations = newCombinations.map((combo, i) => {
                const existingCombo = prev.variants.combinations.find(c => {
                    return Object.keys(combo).every(key => {
                        const currentKeyInOldCombo = key === value && field === 'name' ? oldAttributeName : key;
                        return c[currentKeyInOldCombo] === combo[key];
                    });
                }) || {};

                // Remap properties from old attribute name to new if changed
                const remappedCombo = { ...combo };
                if (field === 'name' && oldAttributeName && oldAttributeName !== value) {
                    if (existingCombo.hasOwnProperty(oldAttributeName)) {
                        delete existingCombo[oldAttributeName];
                    }
                }
                
                return {
                    ...existingCombo,
                    ...remappedCombo,
                    id: existingCombo.id || Date.now() + i + Math.random(),
                    price: existingCombo.price || '',
                    sku: existingCombo.sku || '',
                    weight: existingCombo.weight || '',
                    dimensions: existingCombo.dimensions || { l: '', w: '', h: '' },
                    stock: existingCombo.stock || ''
                };
            });
        } else {
            updatedProduct.variants.combinations = [];
        }

        return updatedProduct;
    });
};


  const addAttribute = () => {
      setProduct(prev => ({
          ...prev,
          variants: {
              ...prev.variants,
              attributes: [...prev.variants.attributes, { name: '', options: [] }]
          }
      }))
  }

  const removeAttribute = (indexToRemove: number) => {
    setProduct(prev => {
        const newAttributes = prev.variants.attributes.filter((_, index) => index !== indexToRemove);
        const updatedProduct = {
            ...prev,
            variants: {
                ...prev.variants,
                attributes: newAttributes,
            }
        };
        const activeAttributes = updatedProduct.variants.attributes.filter(attr => attr.options.length > 0 && attr.name);
        if (activeAttributes.length > 0) {
            const newCombinations = generateCombinations(activeAttributes);
            updatedProduct.variants.combinations = newCombinations.map((combo, i) => ({
                id: Date.now() + i,
                ...combo,
                price: '', sku: '', weight: '', dimensions: { l: '', w: '', h: '' }, stock: ''
            }));
        } else {
            updatedProduct.variants.combinations = [];
        }

        return updatedProduct;
    });
  }

  const handleCustomOptionChange = (id: number, field: 'label' | 'type' | 'cost' | 'date' | 'description' | 'showDescription', value: string | Date | null | boolean) => {
    setProduct(prev => ({
        ...prev,
        customOptions: prev.customOptions.map(opt =>
            opt.id === id ? { ...opt, [field]: value } : opt
        )
    }));
  };

  const addCustomOption = () => {
      setProduct(prev => ({
          ...prev,
          customOptions: [...prev.customOptions, { id: Date.now(), label: '', type: 'text', cost: '', description: '', showDescription: false, date: null }]
      }));
  };

  const removeCustomOption = (id: number) => {
      setProduct(prev => ({
          ...prev,
          customOptions: prev.customOptions.filter(opt => opt.id !== id)
      }));
  };


const generateCombinations = (attributes: {name: string, options: string[]}[]) => {
    if (attributes.length === 0) return [];
    
    let result: Record<string, string>[] = [{}];

    for (const attribute of attributes) {
        if (!attribute.name || attribute.options.length === 0) continue;
        const newResult: Record<string, string>[] = [];
        for (const existingCombo of result) {
            for (const option of attribute.options) {
                newResult.push({ ...existingCombo, [attribute.name]: option });
            }
        }
        result = newResult;
    }

    return result[0] && Object.keys(result[0]).length > 0 ? result : [];
};


const addCombination = () => {
    setProduct(prev => {
        const newCombination: any = { id: Date.now() };
        prev.variants.attributes.forEach(attr => {
            if (attr.name) {
                newCombination[attr.name] = '';
            }
        });
        newCombination.price = '';
        newCombination.sku = '';
        newCombination.weight = '';
        newCombination.dimensions = { l: '', w: '', h: '' };
        newCombination.stock = '';

        return {
            ...prev,
            variants: {
                ...prev.variants,
                combinations: [...prev.variants.combinations, newCombination]
            }
        }
    })
}

const removeCombination = (id: number) => {
    setProduct(prev => ({
        ...prev,
        variants: {
            ...prev.variants,
            combinations: prev.variants.combinations.filter(c => c.id !== id)
        }
    }))
}


  const handleFileChange = (files: FileList | null, type: 'basic' | 'promo-landscape' | 'promo-portrait' | 'rental') => {
    if (files) {
      const newMedia = Array.from(files).map(file => ({
        id: Date.now() + Math.random(),
        url: URL.createObjectURL(file),
        file: file,
        isPrimary: false,
        type: file.type.startsWith('video') ? 'video' : 'image',
      } as MediaItem));

      if (type === 'basic') {
          setProduct(prev => ({
            ...prev,
            basicInfo: { ...prev.basicInfo, media: [...prev.basicInfo.media, ...newMedia] },
          }));
      } else if (type === 'promo-landscape') {
          setProduct(prev => ({
            ...prev,
            promotionalMedia: { ...prev.promotionalMedia, landscape: [...prev.promotionalMedia.landscape, ...newMedia] },
          }));
      } else if (type === 'promo-portrait') {
           setProduct(prev => ({
            ...prev,
            promotionalMedia: { ...prev.promotionalMedia, portrait: [...prev.promotionalMedia.portrait, ...newMedia] },
          }));
      } else if (type === 'rental') {
            setProduct(prev => ({
            ...prev,
            rentalInfo: { ...prev.rentalInfo, media: [...prev.rentalInfo.media, ...newMedia] },
          }));
      }
    }
  };

  const handleAddFromUrl = (type: 'basic' | 'promo-landscape' | 'promo-portrait' | 'rental') => {
    const url = type === 'basic' ? mediaUrl : (type === 'rental' ? mediaUrl : promoUrls[type.replace('promo-', '') as 'landscape' | 'portrait']);
    if (!url) return;
    
    const isVideo = url.match(/\.(mp4|webm|ogg)$/i) || url.startsWith('data:video');
    
    const newMedia: MediaItem = {
        id: Date.now() + Math.random(),
        url: url,
        isPrimary: false,
        type: isVideo ? 'video' : 'image',
    };

    if (type === 'basic') {
        newMedia.isPrimary = product.basicInfo.media.length === 0;
        setProduct(prev => ({ ...prev, basicInfo: { ...prev.basicInfo, media: [...prev.basicInfo.media, newMedia] } }));
        setMediaUrl('');
    } else if (type === 'promo-landscape') {
        newMedia.isPrimary = product.promotionalMedia.landscape.length === 0;
        setProduct(prev => ({ ...prev, promotionalMedia: { ...prev.promotionalMedia, landscape: [...prev.promotionalMedia.landscape, newMedia] } }));
        setPromoUrls(prev => ({...prev, landscape: ''}));
    } else if (type === 'promo-portrait') {
        newMedia.isPrimary = product.promotionalMedia.portrait.length === 0;
        setProduct(prev => ({ ...prev, promotionalMedia: { ...prev.promotionalMedia, portrait: [...prev.promotionalMedia.portrait, newMedia] } }));
        setPromoUrls(prev => ({...prev, portrait: ''}));
    } else if (type === 'rental') {
        newMedia.isPrimary = product.rentalInfo.media.length === 0;
        setProduct(prev => ({ ...prev, rentalInfo: { ...prev.rentalInfo, media: [...prev.rentalInfo.media, newMedia] } }));
        setMediaUrl('');
    }
  };


  const handleDrop = (e: React.DragEvent<HTMLDivElement>, type: 'basic' | 'promo-landscape' | 'promo-portrait' | 'rental') => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFileChange(e.dataTransfer.files, type);
    }
  };

  const removeMedia = (id: number, type: 'basic' | 'promo-landscape' | 'promo-portrait' | 'rental') => {
    if (type === 'basic') {
        setProduct(prev => ({ ...prev, basicInfo: { ...prev.basicInfo, media: prev.basicInfo.media.filter(item => item.id !== id) } }))
    } else if (type === 'promo-landscape') {
        setProduct(prev => ({ ...prev, promotionalMedia: { ...prev.promotionalMedia, landscape: prev.promotionalMedia.landscape.filter(item => item.id !== id) } }))
    } else if (type === 'promo-portrait') {
        setProduct(prev => ({ ...prev, promotionalMedia: { ...prev.promotionalMedia, portrait: prev.promotionalMedia.portrait.filter(item => item.id !== id) } }))
    } else if (type === 'rental') {
        setProduct(prev => ({ ...prev, rentalInfo: { ...prev.rentalInfo, media: prev.rentalInfo.media.filter(item => item.id !== id) } }))
    }
  }

  const setPrimaryMedia = (id: number, type: 'basic' | 'promo-landscape' | 'promo-portrait' | 'rental') => {
      if (type === 'basic') {
          setProduct(prev => ({ ...prev, basicInfo: { ...prev.basicInfo, media: prev.basicInfo.media.map(item => ({...item, isPrimary: item.id === id})) } }))
      } else if (type === 'promo-landscape') {
          setProduct(prev => ({ ...prev, promotionalMedia: { ...prev.promotionalMedia, landscape: prev.promotionalMedia.landscape.map(item => ({...item, isPrimary: item.id === id})) } }))
      } else if (type === 'promo-portrait') {
          setProduct(prev => ({ ...prev, promotionalMedia: { ...prev.promotionalMedia, portrait: prev.promotionalMedia.portrait.map(item => ({...item, isPrimary: item.id === id})) } }))
      } else if (type === 'rental') {
          setProduct(prev => ({ ...prev, rentalInfo: { ...prev.rentalInfo, media: prev.rentalInfo.media.map(item => ({...item, isPrimary: item.id === id})) } }))
      }
  }

  const addLinkedProduct = (linkedProduct: LinkedProduct, type: 'upsells' | 'crossSells') => {
    setProduct(prev => ({
        ...prev,
        linkedProducts: {
            ...prev.linkedProducts,
            [type]: [...prev.linkedProducts[type], linkedProduct]
        }
    }));
    setSearchQuery('');
  }

  const removeLinkedProduct = (productId: string, type: 'upsells' | 'crossSells') => {
      setProduct(prev => ({
          ...prev,
          linkedProducts: {
              ...prev.linkedProducts,
              [type]: prev.linkedProducts[type].filter(p => p.id !== productId)
          }
      }))
  }

  const MediaUploader = ({
    type
  }: {
    type: 'basic' | 'promo-landscape' | 'promo-portrait' | 'rental'
  }) => {
    const fileRef = React.useRef<HTMLInputElement>(null);
    const mediaItems = type === 'basic' ? product.basicInfo.media : 
                       type === 'rental' ? product.rentalInfo.media : 
                       (type === 'promo-landscape' ? product.promotionalMedia.landscape : product.promotionalMedia.portrait);
    const urlValue = mediaUrl;
    const setUrlValue = setMediaUrl;
    const uploaderId = `uploader-${type}`;
    const title = type === 'basic' ? 'Product Media (Images & Videos)' : 
                  type === 'rental' ? 'Upload Photos/Videos' : 
                  (type === 'promo-landscape' ? 'Landscape Banners' : 'Portrait Banners');
    const uploaderHeight = type === 'basic' ? 'h-48' : 'h-32';
    
    return (
        <div className="space-y-2">
            <Label>{title}</Label>
            <div
                className={cn(
                    "relative flex flex-col items-center justify-center w-full border-2 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 transition-colors",
                    isDragging === uploaderId && "bg-blue-50 border-blue-500",
                    uploaderHeight
                )}
                onDragEnter={(e) => { e.preventDefault(); e.stopPropagation(); setIsDragging(uploaderId); }}
                onDragLeave={(e) => { e.preventDefault(); e.stopPropagation(); setIsDragging(false); }}
                onDragOver={(e) => { e.preventDefault(); e.stopPropagation(); }}
                onDrop={(e) => handleDrop(e, type)}
                onClick={() => fileRef.current?.click()}
            >
                <UploadCloud className="w-8 h-8 mb-2 text-gray-400" />
                <p className="mb-1 text-xs text-gray-500 text-center"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                <p className="text-xs text-gray-500">Images or Videos</p>
                <Input
                    ref={fileRef}
                    type="file"
                    accept="image/*,video/*"
                    multiple
                    className="hidden"
                    onChange={(e) => handleFileChange(e.target.files, type)}
                />
            </div>
             {type === 'basic' && <div className="flex gap-2 items-center">
                <Input 
                    placeholder="Or add from URL"
                    value={urlValue}
                    onChange={(e) => setUrlValue(e.target.value)}
                    onClick={e => e.stopPropagation()}
                />
                <Button onClick={(e) => {e.stopPropagation(); handleAddFromUrl(type)}} variant="outline" size="icon"><LinkIcon className="h-4 w-4"/></Button>
            </div>}
             <div className="grid grid-cols-3 gap-2 mt-2">
                {mediaItems.map((media, index) => (
                    <div key={media.id} className="relative group aspect-square">
                        {media.type === 'image' ? (
                            <Image src={media.url} alt={`upload-preview-${index}`} layout="fill" className="object-cover rounded-md" />
                        ) : (
                            <video src={media.url} className="w-full h-full object-cover rounded-md" />
                        )}
                        {media.type === 'video' && (
                            <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                                <PlayCircle className="w-8 h-8 text-white"/>
                            </div>
                        )}
                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                            <Button variant="ghost" size="icon" className="h-7 w-7 text-white" onClick={() => setPrimaryMedia(media.id, type)}><Info className={cn(media.isPrimary && "text-yellow-400")}/></Button>
                            <Button variant="destructive" size="icon" className="h-7 w-7" onClick={() => removeMedia(media.id, type)}><Trash2 className="h-4 w-4" /></Button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
  }

  const StandardProductForm = () => (
    <Accordion type="multiple" defaultValue={['basic-info']} className="w-full space-y-6">

        {/* Section 1: Basic Product Information */}
        <AccordionItem value="basic-info">
            <AccordionTrigger className="p-4 bg-gray-50 rounded-t-lg">
                <h2 className="text-xl font-semibold">Basic Product Information</h2>
            </AccordionTrigger>
            <AccordionContent className="border border-t-0 rounded-b-lg p-6 shadow-sm bg-white">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="md:col-span-2 space-y-6">
                        <div className="space-y-2">
                            <Label htmlFor="product-name">Product Name</Label>
                            <Input 
                                id="product-name" 
                                placeholder="e.g., Handcrafted Leather Wallet"
                                value={product.basicInfo.name}
                                onChange={(e) => setProduct(prev => ({...prev, basicInfo: {...prev.basicInfo, name: e.target.value}}))}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="product-short-description">Short Description</Label>
                            <Textarea 
                                id="product-short-description" 
                                placeholder="A brief summary of your product..."
                                value={product.basicInfo.shortDescription}
                                onChange={(e) => setProduct(prev => ({...prev, basicInfo: {...prev.basicInfo, shortDescription: e.target.value}}))}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="product-full-description">Full Description</Label>
                            <Textarea 
                                id="product-full-description" 
                                placeholder="Describe your product in detail..." 
                                className="min-h-[150px]"
                                value={product.basicInfo.fullDescription}
                                onChange={(e) => setProduct(prev => ({...prev, basicInfo: {...prev.basicInfo, fullDescription: e.target.value}}))}
                            />
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <Label htmlFor="product-price">Price</Label>
                                <Input 
                                    id="product-price" 
                                    type="number" 
                                    placeholder="0.00"
                                    value={product.basicInfo.price}
                                    onChange={(e) => setProduct(prev => ({...prev, basicInfo: {...prev.basicInfo, price: e.target.value}}))}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="product-discounted-price">Discounted Price</Label>
                                <div className="flex items-center gap-2">
                                    <Input id="product-discounted-price" type="number" placeholder="0.00" />
                                    <Popover>
                                        <PopoverTrigger asChild>
                                            <Button variant="outline" size="icon"><CalendarIcon className="h-4 w-4" /></Button>
                                        </PopoverTrigger>
                                        <PopoverContent className="w-auto p-0">
                                            <Calendar
                                                mode="range"
                                                selected={product.basicInfo.discountDateRange}
                                                onSelect={(range) => setProduct(prev => ({...prev, basicInfo: {...prev.basicInfo, discountDateRange: range}}))}
                                                numberOfMonths={1}
                                            />
                                        </PopoverContent>
                                    </Popover>
                                </div>
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="product-category">Category</Label>
                            <Select 
                                value={product.basicInfo.category}
                                onValueChange={(value) => setProduct(prev => ({...prev, basicInfo: {...prev.basicInfo, category: value}}))}
                            >
                                <SelectTrigger id="product-category">
                                    <SelectValue placeholder="Select a category" />
                                </SelectTrigger>
                                <SelectContent>
                                    {categories.map(cat => <SelectItem key={cat} value={cat}>{cat}</SelectItem>)}
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <Label htmlFor="product-groups">Product Groups (for your store catalogue)</Label>
                                <Input 
                                    id="product-groups" 
                                    placeholder="e.g., Summer Collection, Best Sellers"
                                    value={product.basicInfo.groups.join(', ')}
                                    onChange={(e) => setProduct(prev => ({...prev, basicInfo: {...prev.basicInfo, groups: e.target.value.split(',').map(t => t.trim())}}))}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="product-tags">Tags (for search)</Label>
                                <Input 
                                    id="product-tags" 
                                    placeholder="e.g., handmade, leather, gift"
                                    value={product.basicInfo.tags.join(', ')}
                                    onChange={(e) => setProduct(prev => ({...prev, basicInfo: {...prev.basicInfo, tags: e.target.value.split(',').map(t => t.trim())}}))}
                                />
                            </div>
                        </div>
                    </div>

                    <div className="md:col-span-1 space-y-2">
                        <MediaUploader type="basic" />
                    </div>
                </div>
            </AccordionContent>
        </AccordionItem>
        
        {/* Promotional Media Section */}
        <AccordionItem value="promotional-media">
            <AccordionTrigger className="p-4 bg-gray-50 rounded-t-lg">
                <h2 className="text-xl font-semibold">Promotional Media</h2>
            </AccordionTrigger>
            <AccordionContent className="border border-t-0 rounded-b-lg p-6 shadow-sm bg-white">
                <div className="grid md:grid-cols-2 gap-8">
                    <MediaUploader type="promo-landscape" />
                    <MediaUploader type="promo-portrait" />
                </div>
            </AccordionContent>
        </AccordionItem>

        {/* Section 2: Variants */}
        <AccordionItem value="variants">
            <AccordionTrigger className="p-4 bg-gray-50 rounded-t-lg">
                <h2 className="text-xl font-semibold">Variants</h2>
            </AccordionTrigger>
            <AccordionContent className="border border-t-0 rounded-b-lg p-6 shadow-sm bg-white">
            <div className="space-y-4">
                    <div className="space-y-4">
                        {product.variants.attributes.map((attr, index) => (
                            <div key={index} className="flex flex-col sm:flex-row items-start sm:items-end gap-4 p-4 border rounded-lg bg-gray-50/50">
                                <div className="space-y-2 flex-grow">
                                    <Label>Attribute Name</Label>
                                    <Input 
                                        placeholder="e.g., Color"
                                        value={attr.name}
                                        onChange={e => handleAttributeChange(index, 'name', e.target.value)}
                                    />
                                </div>
                                <div className="space-y-2 flex-grow-[2]">
                                    <Label>Options (comma-separated)</Label>
                                    <Input 
                                        placeholder={`e.g., Red, Green, Blue`} 
                                        value={attr.options.join(', ')}
                                        onChange={e => handleAttributeChange(index, 'options', e.target.value)}
                                    />
                                </div>
                                <Button variant="ghost" size="icon" onClick={() => removeAttribute(index)}>
                                    <Trash2 className="w-4 h-4 text-destructive" />
                                </Button>
                            </div>
                        ))}
                        <Button variant="outline" onClick={addAttribute}><PlusCircle className="mr-2 h-4 w-4"/>Add Attribute</Button>
                    </div>
                    {product.variants.combinations.length > 0 && (
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    {product.variants.attributes.map(attr => attr.name && <TableHead key={attr.name}>{attr.name}</TableHead>)}
                                    <TableHead>Price</TableHead>
                                    <TableHead>SKU</TableHead>
                                    <TableHead>Weight (kg)</TableHead>
                                    <TableHead>Dimensions (cm)</TableHead>
                                    <TableHead>Stock</TableHead>
                                    <TableHead></TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {product.variants.combinations.map(combo => (
                                    <TableRow key={combo.id}>
                                        {product.variants.attributes.map(attr => attr.name && (
                                            <TableCell key={attr.name}>{combo[attr.name]}</TableCell>
                                        ))}
                                        <TableCell><Input placeholder="0.00" className="w-24" /></TableCell>
                                        <TableCell><Input placeholder="SKU-123" className="w-28" /></TableCell>
                                        <TableCell><Input type="number" placeholder="0.5" className="w-20" /></TableCell>
                                        <TableCell className="flex gap-1">
                                            <Input type="number" placeholder="L" className="w-12"/>
                                            <Input type="number" placeholder="W" className="w-12"/>
                                            <Input type="number" placeholder="H" className="w-12"/>
                                        </TableCell>
                                        <TableCell><Input type="number" placeholder="100" className="w-20" /></TableCell>
                                        <TableCell><Button variant="ghost" size="icon" onClick={() => removeCombination(combo.id)}><Trash2 className="w-4 h-4 text-destructive" /></Button></TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    )}
                </div>
            </AccordionContent>
        </AccordionItem>
        
        {/* Section 3: Custom Options */}
        <AccordionItem value="custom-options">
            <AccordionTrigger className="p-4 bg-gray-50 rounded-t-lg"><h2 className="text-xl font-semibold">Custom Options (for customers)</h2></AccordionTrigger>
            <AccordionContent className="border border-t-0 rounded-b-lg p-6 shadow-sm bg-white">
                <div className="space-y-4">
                    {product.customOptions.map(opt => (
                        <div key={opt.id} className="p-4 border rounded-lg bg-gray-50/50 space-y-4">
                            <div className="flex items-end gap-4">
                                <div className="space-y-2 flex-1">
                                    <Label>Field Label</Label>
                                    <Input
                                        value={opt.label}
                                        onChange={(e) => handleCustomOptionChange(opt.id, 'label', e.target.value)}
                                        placeholder="e.g., Custom Text"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label>Field Type</Label>
                                    <Select
                                        value={opt.type}
                                        onValueChange={(value) => handleCustomOptionChange(opt.id, 'type', value)}
                                    >
                                        <SelectTrigger className="w-[180px]"><SelectValue /></SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="text">Text Input</SelectItem>
                                            <SelectItem value="select">Select</SelectItem>
                                            <SelectItem value="checkbox">Checkbox</SelectItem>
                                            <SelectItem value="radio">Radio</SelectItem>
                                            <SelectItem value="file">File Upload</SelectItem>
                                            <SelectItem value="date">Date Picker</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <Label>Additional Cost</Label>
                                    <Input
                                        type="number"
                                        value={opt.cost}
                                        onChange={(e) => handleCustomOptionChange(opt.id, 'cost', e.target.value)}
                                        className="w-28"
                                        placeholder="0.00"
                                    />
                                </div>
                                {opt.type === 'date' && (
                                    <div className="space-y-2">
                                        <Label>&nbsp;</Label>
                                        <Popover>
                                            <PopoverTrigger asChild>
                                            <Button
                                                variant={"outline"}
                                                className={cn(
                                                "w-[240px] justify-start text-left font-normal",
                                                !opt.date && "text-muted-foreground"
                                                )}
                                            >
                                                <CalendarIcon className="mr-2 h-4 w-4" />
                                                {opt.date ? format(opt.date, "PPP") : <span>Pick a date</span>}
                                            </Button>
                                            </PopoverTrigger>
                                            <PopoverContent className="w-auto p-0" align="start">
                                            <Calendar
                                                mode="single"
                                                selected={opt.date}
                                                onSelect={(date) => handleCustomOptionChange(opt.id, 'date', date ?? null)}
                                                initialFocus
                                            />
                                            </PopoverContent>
                                        </Popover>
                                    </div>
                                )}
                                <Button variant="ghost" size="icon" onClick={() => removeCustomOption(opt.id)}>
                                    <Trash2 className="w-4 h-4 text-destructive" />
                                </Button>
                            </div>
                            <div className="space-y-2">
                                <div className="flex items-center gap-2">
                                    <Switch
                                        id={`show-desc-${opt.id}`}
                                        checked={opt.showDescription}
                                        onCheckedChange={(checked) => handleCustomOptionChange(opt.id, 'showDescription', checked)}
                                    />
                                    <Label htmlFor={`show-desc-${opt.id}`}>Add field description</Label>
                                </div>
                                {opt.showDescription && (
                                    <Textarea
                                        value={opt.description}
                                        onChange={(e) => handleCustomOptionChange(opt.id, 'description', e.target.value)}
                                        placeholder="Enter a description for this option"
                                        className="mt-2"
                                    />
                                )}
                            </div>
                        </div>
                    ))}
                    <Button variant="outline" onClick={addCustomOption}><PlusCircle className="mr-2 h-4 w-4"/>Add Custom Option</Button>
                </div>
            </AccordionContent>
        </AccordionItem>

        {/* Linked Products Section */}
        <AccordionItem value="linked-products">
            <AccordionTrigger className="p-4 bg-gray-50 rounded-t-lg">
                <h2 className="text-xl font-semibold">Linked Products</h2>
            </AccordionTrigger>
            <AccordionContent className="border border-t-0 rounded-b-lg p-6 shadow-sm bg-white">
                <div className="grid md:grid-cols-2 gap-8">
                    {/* Upsells */}
                    <div className="space-y-4">
                        <Label className="text-base font-medium">Upsells</Label>
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input 
                                placeholder="Search for a product to add..."
                                className="pl-10"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                            {searchResults.length > 0 && (
                                <div className="absolute z-10 w-full mt-1 bg-background border rounded-md shadow-lg">
                                    {searchResults.slice(0, 5).map(p => (
                                        <div 
                                            key={p.id} 
                                            className="flex items-center gap-2 p-2 hover:bg-accent cursor-pointer"
                                            onClick={() => addLinkedProduct(p, 'upsells')}
                                        >
                                            <Image src={p.imageUrl} alt={p.name} width={32} height={32} className="rounded-sm" />
                                            <span className="text-sm">{p.name}</span>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                        <div className="space-y-2">
                            {product.linkedProducts.upsells.map(p => (
                                <div key={p.id} className="flex items-center gap-2 p-2 border rounded-md bg-gray-50">
                                    <Image src={p.imageUrl} alt={p.name} width={40} height={40} className="rounded" />
                                    <div className="flex-1">
                                        <p className="text-sm font-medium">{p.name}</p>
                                        <p className="text-xs text-muted-foreground">${p.price.toFixed(2)}</p>
                                    </div>
                                    <Button variant="ghost" size="icon" onClick={() => removeLinkedProduct(p.id, 'upsells')}>
                                        <X className="w-4 h-4 text-destructive" />
                                    </Button>
                                </div>
                            ))}
                        </div>
                    </div>
                    {/* Cross-sells */}
                    <div className="space-y-4">
                        <Label className="text-base font-medium">Cross-sells</Label>
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input placeholder="Search for a product to add..." className="pl-10" />
                        </div>
                        <div className="space-y-2">
                            {product.linkedProducts.crossSells.map(p => (
                                <div key={p.id} className="flex items-center gap-2 p-2 border rounded-md bg-gray-50">
                                    <Image src={p.imageUrl} alt={p.name} width={40} height={40} className="rounded" />
                                    <div className="flex-1">
                                        <p className="text-sm font-medium">{p.name}</p>
                                        <p className="text-xs text-muted-foreground">${p.price.toFixed(2)}</p>
                                    </div>
                                    <Button variant="ghost" size="icon" onClick={() => removeLinkedProduct(p.id, 'crossSells')}>
                                        <X className="w-4 h-4 text-destructive" />
                                    </Button>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </AccordionContent>
        </AccordionItem>

        {/* Section 4: Inventory Management */}
        <AccordionItem value="inventory">
            <AccordionTrigger className="p-4 bg-gray-50 rounded-t-lg"><h2 className="text-xl font-semibold">Inventory Management</h2></AccordionTrigger>
            <AccordionContent className="border border-t-0 rounded-b-lg p-6 shadow-sm bg-white">
                <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                        <div className="space-y-2">
                            <Label>Inventory Tracking</Label>
                            <RadioGroup defaultValue={product.inventory.tracking} className="flex gap-4">
                                <div className="flex items-center space-x-2"><RadioGroupItem value="enable" id="track-yes" /><Label htmlFor="track-yes">Enable</Label></div>
                                <div className="flex items-center space-x-2"><RadioGroupItem value="disable" id="track-no" /><Label htmlFor="track-no">Disable</Label></div>
                            </RadioGroup>
                        </div>
                        <div className="space-y-2">
                            <Label>Allow Backorders?</Label>
                            <RadioGroup defaultValue={product.inventory.allowBackorders} className="flex gap-4">
                                <div className="flex items-center space-x-2"><RadioGroupItem value="yes" id="backorder-yes" /><Label htmlFor="backorder-yes">Yes</Label></div>
                                <div className="flex items-center space-x-2"><RadioGroupItem value="no" id="backorder-no" /><Label htmlFor="backorder-no">No</Label></div>
                            </RadioGroup>
                        </div>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="low-stock">Low Stock Alert Threshold</Label>
                        <Input id="low-stock" type="number" defaultValue={product.inventory.lowStockThreshold} className="max-w-xs" />
                    </div>
                </div>
            </AccordionContent>
        </AccordionItem>

        {/* Section 5: Shipping Details */}
        <AccordionItem value="shipping">
            <AccordionTrigger className="p-4 bg-gray-50 rounded-t-lg"><h2 className="text-xl font-semibold">Shipping Details</h2></AccordionTrigger>
            <AccordionContent className="border border-t-0 rounded-b-lg p-6 shadow-sm bg-white">
                <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-6">
                        <div className="space-y-2">
                            <Label>Shipping Type</Label>
                            <RadioGroup defaultValue={product.shipping.type}>
                                <div className="flex items-center space-x-2"><RadioGroupItem value="vendor" id="ship-vendor" /><Label htmlFor="ship-vendor">Vendor Delivery</Label></div>
                                <div className="flex items-center space-x-2"><RadioGroupItem value="pickup" id="ship-pickup" /><Label htmlFor="ship-pickup">Customer Pickup</Label></div>
                                <div className="flex items-center space-x-2"><RadioGroupItem value="courier" id="ship-courier" /><Label htmlFor="ship-courier">Courier</Label></div>
                                <div className="flex items-center space-x-2"><RadioGroupItem value="digital" id="ship-digital" /><Label htmlFor="ship-digital">Digital Download</Label></div>
                            </RadioGroup>
                        </div>
                        <div className="flex items-center space-x-2">
                            <Checkbox id="free-local" />
                            <Label htmlFor="free-local">Offer Free Delivery in Local Area</Label>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="delivery-notes">Delivery Notes</Label>
                            <Textarea id="delivery-notes" placeholder="e.g., ships in 3-5 business days" />
                        </div>
                    </div>
                    <div className="space-y-6">
                        <div className="space-y-2">
                            <Label htmlFor="shipping-weight">Shipping Weight (kg)</Label>
                            <Input id="shipping-weight" type="number" defaultValue={product.shipping.weight} className="max-w-xs" />
                        </div>
                        <div className="grid grid-cols-3 gap-3">
                            <div>
                                <Label htmlFor="shipping-length">Length (cm)</Label>
                                <Input id="shipping-length" type="number" placeholder="L" defaultValue={product.shipping.dimensions.l} />
                            </div>
                            <div>
                                <Label htmlFor="shipping-width">Width (cm)</Label>
                                <Input id="shipping-width" type="number" placeholder="W" defaultValue={product.shipping.dimensions.w} />
                            </div>
                            <div>
                                <Label htmlFor="shipping-height">Height (cm)</Label>
                                <Input id="shipping-height" type="number" placeholder="H" defaultValue={product.shipping.dimensions.h} />
                            </div>
                        </div>
                    </div>
                </div>
            </AccordionContent>
        </AccordionItem>

        {/* Section 6: SEO Details */}
        <AccordionItem value="seo">
            <AccordionTrigger className="p-4 bg-gray-50 rounded-t-lg"><h2 className="text-xl font-semibold">SEO Details</h2></AccordionTrigger>
            <AccordionContent className="border border-t-0 rounded-b-lg p-6 shadow-sm bg-white">
                <div className="space-y-6">
                    <div className="space-y-2">
                        <Label htmlFor="seo-title">SEO Title</Label>
                        <Input id="seo-title" placeholder="e.g., Buy Handcrafted Leather Wallet Online" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="seo-description">SEO Description</Label>
                        <Textarea id="seo-description" placeholder="Write a compelling description for search engines..." className="min-h-[100px]" />
                    </div>
                    <div className="space-y-2">
                        <Label>Visibility</Label>
                        <RadioGroup defaultValue={product.seo.visibility} className="flex gap-4">
                            <div className="flex items-center space-x-2"><RadioGroupItem value="public" id="visibility-public" /><Label htmlFor="visibility-public">Public</Label></div>
                            <div className="flex items-center space-x-2"><RadioGroupItem value="private" id="visibility-private" /><Label htmlFor="visibility-private">Private</Label></div>
                            <div className="flex items-center space-x-2"><RadioGroupItem value="draft" id="visibility-draft" /><Label htmlFor="visibility-draft">Draft</Label></div>
                        </RadioGroup>
                    </div>
                    <div className="space-y-2">
                        <Label>Publish Date</Label>
                        <Popover>
                            <PopoverTrigger asChild>
                            <Button
                                variant={"outline"}
                                className={cn(
                                "w-[240px] justify-start text-left font-normal",
                                !product.seo.publishDate && "text-muted-foreground"
                                )}
                            >
                                <CalendarIcon className="mr-2 h-4 w-4" />
                                {product.seo.publishDate ? format(product.seo.publishDate, "PPP") : <span>Pick a date</span>}
                            </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0" align="start">
                            <Calendar
                                mode="single"
                                selected={product.seo.publishDate}
                                onSelect={(date) => setProduct(prev => ({...prev, seo: {...prev.seo, publishDate: date ?? null}}))}
                                initialFocus
                            />
                            </PopoverContent>
                        </Popover>
                    </div>
                </div>
            </AccordionContent>
        </AccordionItem>
    </Accordion>
  );

  const RentalProductForm = () => {
    const [rentalCategory, setRentalCategory] = useState<string>('equipment');
    const [amenities, setAmenities] = useState<string[]>([]);
    const [utilities, setUtilities] = useState<string[]>([]);
    const [vehicleFeatures, setVehicleFeatures] = useState<string[]>([]);

    const allAmenities = ["Wi-Fi", "Parking", "Air Conditioning", "Furniture", "Security", "Kitchen Access"];
    const allUtilities = ["Electricity", "Water", "Gas", "Internet", "Heating", "AC"];
    const allVehicleFeatures = ["GPS", "Sunroof", "Bluetooth", "Backup Camera", "Heated Seats"];

    const toggleSelection = (item: string, list: string[], setList: React.Dispatch<React.SetStateAction<string[]>>) => {
        setList(prev => prev.includes(item) ? prev.filter(i => i !== item) : [...prev, item]);
    }

    const RentalDetails = () => {
        switch (rentalCategory) {
            case 'equipment':
                return (
                    <div className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="condition">Condition</Label>
                            <Select>
                                <SelectTrigger><SelectValue placeholder="Select condition" /></SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="new">New</SelectItem>
                                    <SelectItem value="like-new">Like New</SelectItem>
                                    <SelectItem value="good">Good</SelectItem>
                                    <SelectItem value="fair">Fair</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label>Delivery Options</Label>
                            <div className="flex flex-col gap-2">
                                <div className="flex items-center space-x-2"><Checkbox id="pickup" /><Label htmlFor="pickup">Customer Pickup</Label></div>
                                <div className="flex items-center space-x-2"><Checkbox id="delivery" /><Label htmlFor="delivery">Vendor Delivery</Label></div>
                            </div>
                        </div>
                    </div>
                );
            case 'property':
                return (
                    <div className="space-y-4">
                         <div className="space-y-2">
                            <Label htmlFor="address">Address</Label>
                            <Input id="address" placeholder="e.g., 123 Main St, San Francisco, CA" />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="size">Size (sq ft)</Label>
                                <Input id="size" type="number" placeholder="e.g., 1000" />
                            </div>
                             <div className="space-y-2">
                                <Label htmlFor="capacity">Capacity (people)</Label>
                                <Input id="capacity" type="number" placeholder="e.g., 50" />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label>Amenities</Label>
                            <div className="grid grid-cols-2 gap-2">
                                {allAmenities.map(amenity => (
                                    <div key={amenity} className="flex items-center space-x-2">
                                        <Checkbox id={`amenity-${amenity}`} checked={amenities.includes(amenity)} onCheckedChange={() => toggleSelection(amenity, amenities, setAmenities)} />
                                        <Label htmlFor={`amenity-${amenity}`}>{amenity}</Label>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                );
            case 'apartment':
                 return (
                    <div className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="address">Address</Label>
                            <Input id="address" placeholder="e.g., 456 Oak Ave, New York, NY" />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                             <div className="space-y-2">
                                <Label htmlFor="bedrooms"><BedDouble className="inline mr-2 h-4 w-4"/>Bedrooms</Label>
                                <Input id="bedrooms" type="number" placeholder="e.g., 2" />
                            </div>
                             <div className="space-y-2">
                                <Label htmlFor="bathrooms"><Bath className="inline mr-2 h-4 w-4"/>Bathrooms</Label>
                                <Input id="bathrooms" type="number" placeholder="e.g., 1.5" />
                            </div>
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="furnishing">Furnishing</Label>
                            <Select>
                                <SelectTrigger><SelectValue placeholder="Select furnishing" /></SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="furnished">Furnished</SelectItem>
                                    <SelectItem value="semi-furnished">Semi-Furnished</SelectItem>
                                    <SelectItem value="unfurnished">Unfurnished</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label>Utilities Included</Label>
                             <div className="grid grid-cols-2 gap-2">
                                {allUtilities.map(util => (
                                    <div key={util} className="flex items-center space-x-2">
                                        <Checkbox id={`util-${util}`} checked={utilities.includes(util)} onCheckedChange={() => toggleSelection(util, utilities, setUtilities)} />
                                        <Label htmlFor={`util-${util}`}>{util}</Label>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                );
            case 'vehicle':
                return (
                    <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="make">Make</Label>
                                <Input id="make" placeholder="e.g., Toyota" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="model">Model</Label>
                                <Input id="model" placeholder="e.g., Camry" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="year">Year</Label>
                                <Input id="year" type="number" placeholder="e.g., 2023" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="vehicle-type">Type</Label>
                                <Select>
                                    <SelectTrigger><SelectValue placeholder="Select type" /></SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="sedan">Sedan</SelectItem>
                                        <SelectItem value="suv">SUV</SelectItem>
                                        <SelectItem value="truck">Truck</SelectItem>
                                        <SelectItem value="van">Van</SelectItem>
                                        <SelectItem value="coupe">Coupe</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="transmission">Transmission</Label>
                                <Select>
                                    <SelectTrigger><SelectValue placeholder="Select transmission" /></SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="automatic">Automatic</SelectItem>
                                        <SelectItem value="manual">Manual</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label>Features</Label>
                            <div className="grid grid-cols-2 gap-2">
                                {allVehicleFeatures.map(feature => (
                                    <div key={feature} className="flex items-center space-x-2">
                                        <Checkbox id={`feat-${feature}`} checked={vehicleFeatures.includes(feature)} onCheckedChange={() => toggleSelection(feature, vehicleFeatures, setVehicleFeatures)} />
                                        <Label htmlFor={`feat-${feature}`}>{feature}</Label>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                );
            default:
                return null;
        }
    }

    return (
        <div className="space-y-6 mt-4">
            <Card>
                <CardHeader>
                    <CardTitle>Rental Basics</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="rental-name">Rental Item Name</Label>
                        <Input id="rental-name" placeholder="e.g., Professional Camera Kit" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="rental-description">Description</Label>
                        <Textarea id="rental-description" placeholder="Describe the item, its condition, and what's included." />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="rental-category">Category</Label>
                        <Select value={rentalCategory} onValueChange={setRentalCategory}>
                            <SelectTrigger><SelectValue /></SelectTrigger>
                            <SelectContent>
                                <SelectItem value="equipment">Equipment</SelectItem>
                                <SelectItem value="property">Property/Space</SelectItem>
                                <SelectItem value="apartment">Apartment/Housing</SelectItem>
                                <SelectItem value="vehicle">Vehicle/Automobile</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <MediaUploader type="rental" />
                </CardContent>
            </Card>

            <Accordion type="multiple" className="w-full space-y-6">
                <AccordionItem value="pricing">
                    <AccordionTrigger className="p-4 bg-gray-50 rounded-lg text-xl font-semibold">Pricing & Booking</AccordionTrigger>
                    <AccordionContent className="border border-t-0 rounded-b-lg p-6 shadow-sm bg-white space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                             <div className="space-y-2">
                                <Label htmlFor="booking-unit">Booking Unit</Label>
                                <Select>
                                    <SelectTrigger><SelectValue placeholder="Select unit" /></SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="hour">Per Hour</SelectItem>
                                        <SelectItem value="day">Per Day</SelectItem>
                                        <SelectItem value="week">Per Week</SelectItem>
                                        <SelectItem value="month">Per Month</SelectItem>
                                        <SelectItem value="lease">Lease</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="price-per-unit">Price per Unit</Label>
                                <Input id="price-per-unit" type="number" placeholder="$0.00" />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="security-deposit">Security Deposit (Optional)</Label>
                            <Input id="security-deposit" type="number" placeholder="$0.00" />
                        </div>
                         <div className="space-y-2">
                            <Label>Discounts (Optional)</Label>
                            <div className="flex items-center space-x-4">
                                <div className="flex items-center space-x-2"><Switch id="weekly-discount"/><Label htmlFor="weekly-discount">Weekly Discount</Label></div>
                                <div className="flex items-center space-x-2"><Switch id="monthly-discount"/><Label htmlFor="monthly-discount">Monthly Discount</Label></div>
                            </div>
                        </div>
                    </AccordionContent>
                </AccordionItem>
                <AccordionItem value="availability">
                     <AccordionTrigger className="p-4 bg-gray-50 rounded-lg text-xl font-semibold">Availability</AccordionTrigger>
                     <AccordionContent className="border border-t-0 rounded-b-lg p-6 shadow-sm bg-white space-y-4">
                        <div className="space-y-2">
                            <Label>Set Available Dates</Label>
                            <Calendar mode="multiple" className="rounded-md border flex justify-center" />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                             <div className="space-y-2">
                                <Label htmlFor="min-duration">Min Duration</Label>
                                <Input id="min-duration" type="number" placeholder="1" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="max-duration">Max Duration</Label>
                                <Input id="max-duration" type="number" placeholder="30" />
                            </div>
                        </div>
                        {rentalCategory === 'equipment' && (
                             <div className="space-y-2">
                                <Label htmlFor="quantity">Quantity Available</Label>
                                <Input id="quantity" type="number" placeholder="e.g., 10" />
                            </div>
                        )}
                    </AccordionContent>
                </AccordionItem>
                <AccordionItem value="details">
                     <AccordionTrigger className="p-4 bg-gray-50 rounded-lg text-xl font-semibold">Rental-Specific Details</AccordionTrigger>
                     <AccordionContent className="border border-t-0 rounded-b-lg p-6 shadow-sm bg-white">
                        <RentalDetails />
                    </AccordionContent>
                </AccordionItem>
            </Accordion>
             <Card>
                <CardHeader>
                    <CardTitle>Review & Publish</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="p-4 border rounded-lg bg-muted">
                        <h4 className="font-semibold mb-2">Listing Preview</h4>
                        {/* Simplified preview card */}
                        <div className="flex gap-4">
                            <div className="w-24 h-24 bg-gray-300 rounded-md"></div>
                            <div>
                                <h5 className="font-bold">Rental Item Name</h5>
                                <p className="text-sm">$XX.XX / unit</p>
                                <p className="text-xs text-muted-foreground">Availability: Set</p>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
  };


  return (
    <main className="flex flex-col min-h-screen bg-slate-50">
        <header className="sticky top-0 z-40 w-full bg-background/80 backdrop-blur-sm border-b">
            <div className="container mx-auto h-16 flex items-center justify-between">
                    <h1 className="text-xl font-semibold">Add New Product</h1>
                    <Button variant="ghost" onClick={() => router.back()}>
                    <CloseButton />
                    <span className="sr-only">Close</span>
                    </Button>
            </div>
        </header>
        <div className="flex-1 p-4 md:p-6 overflow-y-auto pb-24 md:pb-6">
            <div className="max-w-5xl mx-auto">
                <div className="mb-8">
                    <Label className="text-base font-semibold">Product Type</Label>
                    <RadioGroup 
                        defaultValue="standard" 
                        className="flex gap-4 mt-2"
                        value={productType}
                        onValueChange={setProductType}
                    >
                        <div className="flex-1">
                            <RadioGroupItem value="standard" id="type-standard" className="peer sr-only" />
                            <Label htmlFor="type-standard" className="flex items-center gap-3 rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                                <Tag className="w-6 h-6" />
                                <div>
                                    <p className="font-semibold">Standard Product</p>
                                    <p className="text-xs text-muted-foreground">A physical or digital item for sale.</p>
                                </div>
                            </Label>
                        </div>
                        <div className="flex-1">
                            <RadioGroupItem value="rental" id="type-rental" className="peer sr-only" />
                            <Label htmlFor="type-rental" className="flex items-center gap-3 rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                                <Book className="w-6 h-6" />
                                <div>
                                    <p className="font-semibold">Rental Product</p>
                                    <p className="text-xs text-muted-foreground">A bookable item for a set duration.</p>
                                </div>
                            </Label>
                        </div>
                    </RadioGroup>
                </div>
                
                {productType === 'standard' ? <StandardProductForm /> : <RentalProductForm />}
                
                <div className="hidden md:flex items-center gap-2 mt-8">
                    <Button variant="outline">Save as Draft</Button>
                    <Button>Publish Product</Button>
                </div>
            </div>
        </div>
        
        {/* --- Action Buttons for Mobile --- */}
        <div className="fixed bottom-0 left-0 right-0 md:hidden bg-background border-t p-4 shadow-[0_-2px_10px_rgba(0,0,0,0.05)]">
            <div className="flex items-center gap-2 w-full max-w-5xl mx-auto">
                <Button variant="outline" className="flex-grow">Save as Draft</Button>
                <Button className="flex-grow">Publish Product</Button>
            </div>
        </div>
    </main>
  )
}
