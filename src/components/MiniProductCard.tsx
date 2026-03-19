
"use client"

import Image from "next/image"
import Link from "next/link"
import { ShoppingCart } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

type MiniProductCardProps = {
  id: string
  name: string
  price: number | string
  imageUrl: string
  imageHint: string
  className?: string
}

export function MiniProductCard({
  id,
  name,
  price,
  imageUrl,
  imageHint,
  className,
}: MiniProductCardProps) {
  const priceDisplay =
    typeof price === "number" ? `₦${price.toFixed(2)}` : price

  return (
    <Link
      href={`/products/${id}`}
      className={cn(
        "group relative block overflow-hidden rounded-lg",
        className
      )}
    >
      <div className="relative aspect-square w-full">
        <Image
          src={imageUrl}
          alt={name}
          layout="fill"
          objectFit="cover"
          className="rounded-lg transition-transform duration-300 group-hover:scale-105"
          data-ai-hint={imageHint}
        />
        <Button
          size="icon"
          className="absolute bottom-2 right-2 h-8 w-8 rounded-full bg-[#36D4D3] text-white shadow-lg transition-transform duration-300 hover:bg-[#36D4D3]/90 group-hover:scale-110"
        >
          <ShoppingCart className="h-4 w-4" />
        </Button>
      </div>
      <div className="p-2">
        <h3 className="text-sm font-medium text-[#737D7E] truncate">{name}</h3>
        <p className="mt-1 text-base font-semibold text-foreground">
          {priceDisplay}
        </p>
      </div>
    </Link>
  )
}
