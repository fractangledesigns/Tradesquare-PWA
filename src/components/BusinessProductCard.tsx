
"use client";

import Image from 'next/image';
import { cn } from '@/lib/utils';
import { ShoppingCart, Heart, Star, ChevronsDown, PauseCircle } from 'lucide-react';
import React, { useState, useEffect } from 'react';

type BusinessProductCardProps = {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
  imageHint: string;
  className?: string;
  description?: string;
  stockLevel?: number;
  sold: number;
  saves: number;
  rating: number;
};

export function BusinessProductCard({
  id,
  name,
  price,
  imageUrl,
  imageHint,
  className,
  description,
  stockLevel = 0,
  sold,
  saves,
  rating,
}: BusinessProductCardProps) {
  const [isAcceptingOrders, setIsAcceptingOrders] = useState(stockLevel > 0);
  const [maxStockLevel, setMaxStockLevel] = useState(25); // Assuming a max for demo

  useEffect(() => {
    // In a real app, you might fetch this or have it as a prop
    setMaxStockLevel(stockLevel > 25 ? stockLevel : 25);
  }, [stockLevel]);

  const handleToggleOrders = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsAcceptingOrders(!isAcceptingOrders);
  };
  
  const stockPercentage = maxStockLevel > 0 ? (stockLevel / maxStockLevel) * 100 : 0;
  const soldPercentage = 100 - stockPercentage;

  const getStatusBarColor = () => {
    if (!isAcceptingOrders) {
      return 'bg-gray-500';
    }
    // As per the request, the button should be red when accepting orders.
    // The ash red color is for the stock indicator, which is handled by the `soldPercentage` width on a black overlay.
    // The base color when accepting orders should be red.
    return 'bg-red-500';
  };

  return (
    <div className={cn(
      "w-full h-full relative bg-white shadow-lg overflow-hidden rounded-lg flex flex-col cursor-pointer transition-transform duration-300 hover:scale-[1.02]",
      className
    )}>
      <div className="relative w-full h-[220px] overflow-hidden">
        <Image
          src={imageUrl}
          alt={name}
          layout="fill"
          objectFit="cover"
          className="rounded-t-lg"
          data-ai-hint={imageHint}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-black/10" />
        
        <div className="absolute top-2 left-2 space-y-1">
            <div className="flex items-center gap-2 text-white text-xs bg-black/50 backdrop-blur-sm rounded-md px-2 py-1">
                <ShoppingCart className="w-4 h-4" /> <span>{sold} sold</span>
            </div>
            <div className="flex items-center gap-2 text-white text-xs bg-black/50 backdrop-blur-sm rounded-md px-2 py-1">
                <Heart className="w-4 h-4" /> <span>{saves} saves</span>
            </div>
            <div className="flex items-center gap-2 text-white text-xs bg-black/50 backdrop-blur-sm rounded-md px-2 py-1">
                <Star className="w-4 h-4" /> <span>{rating} ratings</span>
            </div>
        </div>
      </div>
      
      <div className="p-3 flex-grow flex flex-col">
        <h3 className="font-semibold text-gray-800 truncate">{name} <span className="text-gray-400 font-light">#{id.toUpperCase()}</span></h3>
        <p className="text-sm text-gray-500 flex-grow">{description}</p>
        <p className="text-lg font-bold text-gray-800 mt-2">${price.toFixed(2)}</p>
      </div>

      <button
        onClick={handleToggleOrders}
        className={cn(
          "w-full h-12 flex items-center justify-between px-4 text-white font-semibold text-sm transition-colors relative overflow-hidden",
          getStatusBarColor()
        )}
      >
        <div
            className="absolute top-0 bottom-0 right-0 bg-[#A18383] transition-all duration-500 ease-in-out"
            style={{ width: `${soldPercentage}%` }}
        />
        <div className="flex items-center gap-2 z-10">
            {isAcceptingOrders ? <ChevronsDown className="w-5 h-5" /> : <PauseCircle className="w-5 h-5" />}
            <span>{isAcceptingOrders ? 'Accepting orders' : 'Orders paused'}</span>
        </div>
        <div className="relative h-full flex items-center z-10">
             <div className="w-px h-6 bg-white/40 absolute left-[-8px]"></div>
             <span className="text-lg">{stockLevel}</span>
        </div>
      </button>
    </div>
  );
}
