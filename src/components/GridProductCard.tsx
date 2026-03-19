
"use client"

import Image from 'next/image';
import Link from 'next/link';
import { Heart, MessageCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from './ui/button';
import { Card, CardContent, CardFooter } from './ui/card';

type GridProductCardProps = {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
  imageHint: string;
  className?: string;
  likes?: number;
  comments?: number;
  description?: string;
};

export function GridProductCard({
  id,
  name,
  price,
  imageUrl,
  imageHint,
  className,
  likes = 0,
  comments = 0,
  description,
}: GridProductCardProps) {
  return (
    <Card className={cn("group w-full overflow-hidden rounded-lg shadow-sm transition-shadow hover:shadow-md", className)}>
        <Link href={`/products/${id}`} className="block">
            <div className="relative aspect-square w-full overflow-hidden">
                <Image
                    src={imageUrl}
                    alt={name}
                    layout="fill"
                    objectFit="cover"
                    className="transition-transform duration-300 group-hover:scale-110"
                    data-ai-hint={imageHint}
                />
            </div>
        </Link>
        <CardContent className="p-3">
            <h3 className="font-semibold text-sm truncate group-hover:underline">{name}</h3>
            <p className="text-xs text-muted-foreground line-clamp-2 mt-1">{description}</p>
            <p className="font-bold text-base mt-2">${price.toFixed(2)}</p>
        </CardContent>
        <CardFooter className="p-3 pt-0">
             <Button 
                variant="outline" 
                size="sm"
                className="w-full"
                onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    // Add make offer logic here
                    console.log("Make offer for", name);
                }}
            >
                Make Offer
            </Button>
        </CardFooter>
    </Card>
  );
}
