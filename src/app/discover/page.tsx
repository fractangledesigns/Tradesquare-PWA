
"use client"

import { useState, Suspense } from "react";
import { useSearchParams } from 'next/navigation';
import { ArticleCard } from '@/components/ArticleCard';
import { Button } from '@/components/ui/button';
import { DepartmentsMenu } from '@/components/DepartmentsMenu';
import Image from 'next/image';
import Link from 'next/link';
import { cn } from "@/lib/utils";

import BusinessesPageContent from "./BusinessesPageContent";
import FreelancePageContent from "./FreelancePageContent";
import TradeHubsPageContent from "./TradeHubsPageContent";

function DiscoverPageContent() {
  const [activeCategory, setActiveCategory] = useState("trending");

  const articles = [
    {
      id: '1',
      title: '10 Tips for Sustainable Living',
      author: 'Jane Doe',
      business: 'GreenScape',
      imageUrl: 'https://picsum.photos/600/400?random=1',
      imageHint: 'sustainable living'
    },
    {
      id: '2',
      title: 'The Rise of Artisanal Crafts',
      author: 'John Smith',
      business: 'Craftopia',
      imageUrl: 'https://picsum.photos/600/400?random=2',
      imageHint: 'artisanal crafts'
    },
    {
      id: '3',
      title: 'A Guide to Perfect Pastries',
      author: 'Chef Antoine',
      business: 'The Sweet Spot',
      imageUrl: 'https://picsum.photos/600/400?random=3',
      imageHint: 'fresh pastries'
    },
    {
      id: '4',
      title: 'Unlocking Creativity: A Journey into Digital Art',
      author: 'Digital Nomad',
      business: 'Artisan Digital',
      imageUrl: 'https://picsum.photos/600/400?random=4',
      imageHint: 'digital art'
    },
    {
      id: '5',
      title: 'Home Fitness: Staying Active Without a Gym',
      author: 'FitPro',
      business: 'HomeBody Fitness',
      imageUrl: 'https://picsum.photos/600/400?random=5',
      imageHint: 'home fitness'
    },
    {
      id: '6',
      title: 'Mastering the Art of Woodworking',
      author: 'Woody',
      business: 'The Carver\'s Nook',
      imageUrl: 'https://picsum.photos/600/400?random=6',
      imageHint: 'woodworking tools'
    },
  ];

  const categories = ["Near me", "trending", "promotions", "free stuff", "reviews", "trade fairs", "new", "popular"];

  const adBanners = [
      { id: 'ad1', type: 'banner' as const, href: "#", imageUrl: 'https://picsum.photos/600/300?random=10', imageHint: 'sale event', altText: 'Ad Banner 1', className: 'col-span-1 md:col-span-2 lg:col-span-2 xl:col-span-2' },
      { id: 'ad2', type: 'banner' as const, href: "#", imageUrl: 'https://picsum.photos/300/300?random=11', imageHint: 'new product', altText: 'Ad Banner 2', className: 'col-span-1' },
      { id: 'ad3', type: 'banner' as const, href: "#", imageUrl: 'https://picsum.photos/300/300?random=12', imageHint: 'limited offer', altText: 'Ad Banner 3', className: 'col-span-1' },
      { id: 'ad4', type: 'banner' as const, href: "#", imageUrl: 'https://picsum.photos/600/300?random=13', imageHint: 'seasonal promotion', altText: 'Ad Banner 4', className: 'col-span-1 md:col-span-2 lg:col-span-2 xl:col-span-2' },
  ];

  const content = [
    ...articles.slice(0, 2).map(a => ({ ...a, type: 'article' as const, id: `article-${a.id}` })),
    adBanners[0],
    ...articles.slice(2, 3).map(a => ({ ...a, type: 'article' as const, id: `article-${a.id}` })),
    adBanners[1],
    adBanners[2],
    ...articles.slice(3, 5).map(a => ({ ...a, type: 'article' as const, id: `article-${a.id}` })),
    adBanners[3],
    ...articles.slice(5, 6).map(a => ({ ...a, type: 'article' as const, id: `article-${a.id}` })),
  ];

  return (
    <div>
      <div>
        <div className="container mx-auto px-4 py-3 flex items-center gap-4">
            <div className="hidden md:flex">
                <DepartmentsMenu />
            </div>
            <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
                  {categories.map(category => (
                    <Button
                      key={category}
                      variant="outline"
                      onClick={() => setActiveCategory(category)}
                      className={cn(
                          "rounded-md border-gray-300 shrink-0",
                          activeCategory === category && "bg-[#EDFAFA] text-[#36D4D3] border-[#36D4D3] hover:bg-[#EDFAFA] hover:text-[#36D4D3]"
                      )}
                    >
                      {category}
                    </Button>
                  ))}
                </div>
            </div>
        </div>
      </div>
       <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {content.map(item => {
            if (!item) return null;
            
            if (item.type === 'article') {
              const { type, ...articleProps } = item;
              return <ArticleCard key={item.id} {...articleProps} />;
            }
            if (item.type === 'banner') {
              const { type, ...bannerProps } = item;
              return (
                <div key={item.id} className={`relative block overflow-hidden rounded-lg shadow-lg group ${item.className}`}>
                    <Link href={item.href}>
                        <Image
                            src={item.imageUrl}
                            alt={item.altText}
                            width={600}
                            height={300}
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                            data-ai-hint={item.imageHint}
                        />
                    </Link>
                </div>
              );
            }
            return null;
          })}
        </div>
      </div>
    </div>
  );
}

function SpaContent() {
  const searchParams = useSearchParams();
  const view = searchParams.get('view');

  switch (view) {
    case 'businesses':
      return <BusinessesPageContent />;
    case 'freelance':
      return <FreelancePageContent />;
    case 'trade-hubs':
      return <TradeHubsPageContent />;
    default:
      return <DiscoverPageContent />;
  }
}

export default function DiscoverPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <SpaContent />
        </Suspense>
    )
}
