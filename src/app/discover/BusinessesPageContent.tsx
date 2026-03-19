

"use client"

import { useState, useEffect } from "react";
import { BusinessCard } from "@/components/BusinessCard";
import { Button } from "@/components/ui/button";
import { DepartmentsMenu } from "@/components/DepartmentsMenu";
import { Filter } from "lucide-react";
import { cn } from "@/lib/utils";
import { useSearch } from "@/hooks/use-search";
import { Badge } from "@/components/ui/badge";

const allBusinesses = [
    {
        name: 'TradeSquare',
        slug: 'tradesquare',
        address: '100 Digital Avenue, Innovation City, USA',
        rating: 5,
        isVerified: true,
        bannerUrl: 'https://placehold.co/600x300.png',
        bannerHint: 'modern office',
        profileUrl: 'https://placehold.co/80x80.png',
        profileHint: 'modern company logo',
        tags: ['Plugins', 'AI Credits', 'Logistics', 'Business Tools'],
        status: 'Open' as const
    },
    {
        name: 'Cakelyn',
        slug: 'cakelyn',
        address: '2 Barrister Aliu street, Ologo estate Lagos, Lagos, Nigeria',
        rating: 5,
        isVerified: true,
        bannerUrl: 'https://placehold.co/600x300.png',
        bannerHint: 'assorted cakes',
        profileUrl: 'https://placehold.co/80x80.png',
        profileHint: 'cake logo',
        tags: ['Red velvet', 'Vanilla', 'Cupcakes', 'Butterscotch', 'Wedding cakes', 'Birthday cakes', 'fruit cakes'],
        status: 'Closed' as const
    },
    {
        name: 'ClayWorks',
        slug: 'clayworks',
        address: '123 Artisan Alley, Potterstown',
        rating: 4,
        isVerified: true,
        bannerUrl: 'https://placehold.co/600x300.png',
        bannerHint: 'pottery workshop',
        profileUrl: 'https://placehold.co/80x80.png',
        profileHint: 'pottery logo',
        tags: ['Ceramics', 'Pottery', 'Handmade', 'Home Decor'],
        status: 'Open' as const
    },
    {
        name: 'EcoThreads',
        slug: 'ecothreads',
        address: '45 Green Way, Sustania',
        rating: 5,
        isVerified: false,
        bannerUrl: 'https://placehold.co/600x300.png',
        bannerHint: 'sustainable clothing',
        profileUrl: 'https://placehold.co/80x80.png',
        profileHint: 'leaf logo',
        tags: ['Organic Cotton', 'Eco-Friendly', 'Fashion'],
        status: 'Open' as const
    },
    {
        name: 'Paper & Quill',
        slug: 'paper-and-quill',
        address: '789 Scroll Street, Papyrus City',
        rating: 4,
        isVerified: true,
        bannerUrl: 'https://placehold.co/600x300.png',
        bannerHint: 'vintage journals',
        profileUrl: 'https://placehold.co/80x80.png',
        profileHint: 'quill logo',
        tags: ['Journals', 'Stationery', 'Vintage'],
        status: 'Closed' as const
    }
];

export default function BusinessesPageContent() {
    const [activeCategory, setActiveCategory] = useState("Digital Services");
    const [businesses, setBusinesses] = useState(allBusinesses);
    const { submittedSearchQuery, setSubmittedSearchQuery } = useSearch();

    useEffect(() => {
        if (submittedSearchQuery) {
            const filtered = allBusinesses.filter(b => 
                b.name.toLowerCase().includes(submittedSearchQuery.toLowerCase())
            );
            setBusinesses(filtered);
        } else {
            setBusinesses(allBusinesses);
        }
    }, [submittedSearchQuery]);


    const categories = [
        { name: "Following", badgeCount: 5 },
        { name: "Food & Catering" },
        { name: "Digital Services" },
        { name: "Hair Care" },
        { name: "Grocery Retail" },
        { name: "Fashion" },
        { name: "Body Care & Beauty" },
        { name: "Arts & Crafts" },
        { name: "Home Services" }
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
                        {categories.map((category) => (
                            <Button
                                key={category.name}
                                variant='outline'
                                onClick={() => setActiveCategory(category.name)}
                                className={cn(
                                    "rounded-md border-gray-300 shrink-0",
                                    activeCategory === category.name && "bg-[#EDFAFA] text-[#36D4D3] border-[#36D4D3] hover:bg-[#EDFAFA] hover:text-[#36D4D3]"
                                )}
                            >
                            {category.name}
                            {category.badgeCount && <Badge className="ml-2 bg-primary/80">{category.badgeCount}</Badge>}
                            </Button>
                        ))}
                        </div>
                    </div>
                </div>
            </div>
            <div className="container mx-auto px-4 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8 justify-items-center">
                    {businesses.map(business => (
                        <BusinessCard key={business.slug} {...business} />
                    ))}
                </div>
            </div>
        </div>
    );
}
