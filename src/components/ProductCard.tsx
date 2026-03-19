
"use client"

import Image from 'next/image';
import { cn } from '@/lib/utils';
import { Heart, Share2, Plus, Minus, Edit } from 'lucide-react';
import { Button } from './ui/button';
import Link from 'next/link';
import { useState } from 'react';
import { Badge } from './ui/badge';
import { useToast } from '@/hooks/use-toast';

type ProductCardProps = {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  imageUrl: string;
  imageHint: string;
  className?: string;
  business?: string;
  description?: string;
  hasVariations?: boolean;
};

export function ProductCard({ 
    id, 
    name, 
    price, 
    originalPrice, 
    imageUrl, 
    imageHint, 
    className, 
    business, 
    description,
    hasVariations = true,
}: ProductCardProps) {
    const [quantity, setQuantity] = useState(0);
    const [isFavorited, setIsFavorited] = useState(false);
    const { toast } = useToast();

    const handleAddToCart = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setQuantity(1);
    };

    const handleQuantityChange = (e: React.MouseEvent, amount: number) => {
        e.preventDefault();
        e.stopPropagation();
        setQuantity(prev => Math.max(0, prev + amount));
    };
    
    const handleEditClick = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setQuantity(1); // Re-opens the stepper
    }
    
    const toggleFavorite = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setIsFavorited(!isFavorited);
        toast({
            title: isFavorited ? 'Removed from favorites' : 'Added to favorites',
        });
    };

    const handleShare = async (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        
        const shareData = {
            title: name,
            text: description || `Check out ${name} on TradeSquare!`,
            url: window.location.origin + `/products/${id}`,
        };

        if (navigator.share) {
            try {
                await navigator.share(shareData);
            } catch (error) {
                console.error('Error sharing:', error);
                // Fallback to clipboard if user cancels share dialog
                if ((error as Error).name !== 'AbortError') {
                    copyToClipboard();
                }
            }
        } else {
            copyToClipboard();
        }
    };
    
    const copyToClipboard = () => {
        navigator.clipboard.writeText(window.location.origin + `/products/${id}`);
        toast({
            title: 'Link Copied!',
            description: 'Product link copied to clipboard.',
        });
    };

  return (
    <div className={cn("w-full relative bg-white shadow-lg overflow-hidden rounded-lg flex flex-col cursor-pointer group", className)}>
        <Link href={`/products/${id}`} className="contents">
            <div className="relative w-full aspect-[4/3] overflow-hidden">
                <Image 
                    src={imageUrl}
                    alt={name}
                    layout="fill"
                    objectFit="cover"
                    className="rounded-t-lg group-hover:scale-105 transition-transform duration-300"
                    data-ai-hint={imageHint}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
                
                <div className="absolute top-2 right-2 flex flex-col gap-2">
                    <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full bg-black/30 backdrop-blur-sm text-white hover:bg-black/50 hover:text-white" onClick={toggleFavorite}>
                        <Heart className={cn("w-4 h-4", isFavorited && "text-red-500 fill-current")} />
                    </Button>
                     <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full bg-black/30 backdrop-blur-sm text-white hover:bg-black/50 hover:text-white" onClick={handleShare}>
                        <Share2 className="w-4 h-4" />
                    </Button>
                </div>
                
                {hasVariations && (
                    <Badge variant="secondary" className="absolute bottom-2 left-2 bg-gray-800/60 text-white border-transparent">
                        variations
                    </Badge>
                )}
            </div>
            <div className="flex-grow flex flex-col p-3">
                <div className="flex justify-between items-start">
                    <h3 className="font-semibold text-gray-800 text-base leading-tight pr-2">{name}</h3>
                </div>
                <p className="text-sm text-gray-500 mt-1 flex-grow line-clamp-2">{description}</p>
                <div className="flex items-center gap-2 mt-2">
                     <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6 0L7.75683 4.24317L12 6L7.75683 7.75683L6 12L4.24317 7.75683L0 6L4.24317 4.24317L6 0Z" fill="#00A4AE"/></svg>
                    <span className="text-[#00A4AE] text-xs font-medium uppercase">{business}</span>
                </div>
                <div className="flex justify-between items-center mt-3">
                     <p className="text-lg font-bold text-gray-800">
                        ₦{price.toLocaleString()}
                        {originalPrice && <span className="text-sm text-muted-foreground line-through ml-2">₦{originalPrice.toLocaleString()}</span>}
                    </p>
                     <div className="flex items-center gap-2" onClick={(e) => e.preventDefault()}>
                        {quantity === 0 ? (
                             <Button size="sm" className="bg-[#36D4D3] hover:bg-[#36D4D3]/90 h-9 text-sm px-4 rounded-lg" onClick={handleAddToCart}>Add to cart</Button>
                        ) : quantity > 0 && quantity <= 10 ? (
                            <div className="flex items-center gap-1 border border-gray-300 rounded-lg p-0.5">
                                <Button size="icon" variant="ghost" className="h-7 w-7 rounded-md" onClick={(e) => handleQuantityChange(e, -1)}>
                                    <Minus className="w-4 h-4"/>
                                </Button>
                                <span className="text-sm font-semibold w-6 text-center">{quantity}</span>
                                <Button size="icon" variant="ghost" className="h-7 w-7 rounded-md" onClick={(e) => handleQuantityChange(e, 1)}>
                                    <Plus className="w-4 h-4"/>
                                </Button>
                            </div>
                        ) : (
                             <Button size="sm" variant="outline" className="h-9 text-sm px-4 rounded-lg border-primary text-primary" onClick={handleEditClick}>
                                <span className="font-bold mr-2">{quantity}</span> Edit
                            </Button>
                        )}
                     </div>
                </div>
            </div>
        </Link>
    </div>
  );
}
