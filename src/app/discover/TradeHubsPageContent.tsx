
"use client";

import { useState, useEffect } from 'react';
import { HubCard } from '@/components/HubCard';
import { Button } from '@/components/ui/button';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { useSearch } from '@/hooks/use-search';
import { cn } from '@/lib/utils';

const allHubs = [
    {
        name: "Naija Business Hub",
        slug: "naija-business-hub",
        bannerUrl: "https://placehold.co/600x200.png",
        bannerHint: "abstract nigerian pattern",
        avatarUrl: "https://placehold.co/80x80.png",
        avatarHint: "nigerian landmark",
        posts: 24,
        members: 120,
        avatars: [
            "https://placehold.co/40x40.png",
            "https://placehold.co/40x40.png",
            "https://placehold.co/40x40.png",
            "https://placehold.co/40x40.png",
        ]
    },
    {
        name: "Creative Corner",
        slug: "creative-corner",
        bannerUrl: "https://placehold.co/600x200.png",
        bannerHint: "art supplies",
        avatarUrl: "https://placehold.co/80x80.png",
        avatarHint: "paint palette",
        posts: 8,
        members: 75,
        avatars: [
            "https://placehold.co/40x40.png",
            "https://placehold.co/40x40.png",
            "https://placehold.co/40x40.png",
        ]
    },
    {
        name: "Tech Innovators",
        slug: "tech-innovators",
        bannerUrl: "https://placehold.co/600x200.png",
        bannerHint: "circuit board",
        avatarUrl: "https://placehold.co/80x80.png",
        avatarHint: "glowing lightbulb",
        posts: 15,
        members: 250,
        avatars: [
            "https://placehold.co/40x40.png",
            "https://placehold.co/40x40.png",
            "https://placehold.co/40x40.png",
            "https://placehold.co/40x40.png",
            "https://placehold.co/40x40.png",
        ]
    },
     {
        name: "Foodies Unite",
        slug: "foodies-unite",
        bannerUrl: "https://placehold.co/600x200.png",
        bannerHint: "gourmet food spread",
        avatarUrl: "https://placehold.co/80x80.png",
        avatarHint: "chef hat",
        posts: 42,
        members: 500,
        avatars: [
            "https://placehold.co/40x40.png",
            "https://placehold.co/40x40.png",
            "https://placehold.co/40x40.png",
            "https://placehold.co/40x40.png",
        ]
    },
    {
        name: "Winnipeg Naija Thrift Hub",
        slug: "winnipeg-naija-thrift-hub",
        bannerUrl: "https://placehold.co/600x200.png",
        bannerHint: "thrift store clothing",
        avatarUrl: "https://placehold.co/80x80.png",
        avatarHint: "winnipeg landmark",
        posts: 56,
        members: 310,
        avatars: [
            "https://placehold.co/40x40.png",
            "https://placehold.co/40x40.png",
            "https://placehold.co/40x40.png",
            "https://placehold.co/40x40.png",
        ]
    },
];

export default function TradeHubsPageContent() {
    const { submittedSearchQuery } = useSearch();
    const [hubs, setHubs] = useState(allHubs);
    const [activeFilter, setActiveFilter] = useState("Suggested Hubs");

    useEffect(() => {
        if (submittedSearchQuery) {
            const filtered = allHubs.filter(hub =>
                hub.name.toLowerCase().includes(submittedSearchQuery.toLowerCase())
            );
            setHubs(filtered);
        } else {
            setHubs(allHubs);
        }
    }, [submittedSearchQuery]);

    const filters = [
        { name: "Joined Hubs", badgeCount: 3 },
        { name: "My Hubs", badgeCount: 1 },
        { name: "Suggested Hubs", badgeCount: Math.floor(Math.random() * 20) },
        { name: "Featured", badgeCount: Math.floor(Math.random() * 20) },
    ];
    const sortOptions = ["Last Active", "Most Members", "Newest"];

    return (
        <div className="bg-background">
            <div className="container mx-auto px-4 py-8">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
                    <div className="flex items-center gap-2">
                        {filters.map((filter) => (
                            <Button 
                                key={filter.name} 
                                variant="outline" 
                                className={cn(
                                    "rounded-md border-gray-300",
                                    activeFilter === filter.name && "bg-primary/10 text-primary border-primary"
                                )}
                                onClick={() => setActiveFilter(filter.name)}
                            >
                                {filter.name}
                                {filter.badgeCount && <Badge variant={activeFilter === filter.name ? "default" : "secondary"} className="ml-2">{filter.badgeCount}</Badge>}
                            </Button>
                        ))}
                         <Button asChild variant="outline" className="rounded-md border-primary text-primary border-dashed">
                            <Link href="/trade-hubs/create">Create Hub</Link>
                        </Button>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-muted-foreground">Sort By:</span>
                        <Select defaultValue={sortOptions[0]}>
                            <SelectTrigger className="w-[180px]">
                                <SelectValue placeholder="Sort by" />
                            </SelectTrigger>
                            <SelectContent>
                                {sortOptions.map(option => (
                                    <SelectItem key={option} value={option}>{option}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {hubs.map(hub => (
                        <HubCard key={hub.name} {...hub} />
                    ))}
                </div>
            </div>
        </div>
    );
}
