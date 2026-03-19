

"use client"

import Image from "next/image"
import Link from "next/link"
import { Building2, Network, Search, Store, User } from "lucide-react"
import { Button } from "./ui/button"
import { useSearch } from "@/hooks/use-search"

type SearchResultItem = {
  id?: string
  name: string
  business?: string
  slug?: string
  imageUrl?: string
  imageHint?: string
  profileUrl?: string
  profileHint?: string
  address?: string,
  members?: number;
}

type CategorizedSearchResults = {
    business?: {
        name: string;
        products: SearchResultItem[];
    };
    global: {
        products: SearchResultItem[];
        businesses: SearchResultItem[];
        tradeHubs: SearchResultItem[];
        users: SearchResultItem[];
    }
}

type SearchResultsProps = {
  pageContext?: any;
  searchQuery?: string;
  selectedCategory?: string | null;
}

const mockResults: CategorizedSearchResults = {
    business: {
        name: 'Cakelyn',
        products: [
            { id: 'c1', name: 'Red Velvet Cake', business: 'Cakelyn', imageUrl: 'https://placehold.co/600x400.png', imageHint: 'red velvet cake' },
            { id: 'c4', name: 'Caramel Butterscotch Cake', business: 'Cakelyn', imageUrl: 'https://placehold.co/600x400.png', imageHint: 'caramel cake' },
        ]
    },
    global: {
        products: [
            { id: '1', name: 'Handcrafted Ceramic Mug', business: 'ClayWorks', imageUrl: 'https://placehold.co/600x400.png', imageHint: 'ceramic mug' },
            { id: 'ts1', name: 'AI Product Description Generator', business: 'TradeSquare', imageUrl: 'https://placehold.co/600x400.png', imageHint: 'ai writing tool' },
        ],
        businesses: [
            { name: 'Cakelyn', slug: 'cakelyn', profileUrl: 'https://placehold.co/80x80.png', profileHint: 'cake logo', address: '2 Barrister Aliu street...' },
            { name: 'ClayWorks', slug: 'clayworks', profileUrl: 'https://placehold.co/80x80.png', profileHint: 'pottery logo', address: '123 Artisan Alley...' },
        ],
        tradeHubs: [
            { name: 'Naija Business Hub', slug: 'naija-business-hub', profileUrl: 'https://placehold.co/80x80.png', profileHint: 'nigerian landmark', members: 120 },
        ],
        users: [
            { name: 'John Doe', slug: 'john-doe', profileUrl: 'https://placehold.co/80x80.png', profileHint: 'person face', address: 'Member since March 2023' },
        ]
    }
}


const ProductResult = ({ product }: { product: SearchResultItem }) => {
    const { setIsSearchOpen } = useSearch();
    return (
    <Link
        key={`product-${product.id}`}
        href={`/products/${product.id}`}
        onClick={() => setIsSearchOpen(false)}
        className="flex items-center gap-4 px-4 py-3 hover:bg-accent"
    >
        <Image
        src={product.imageUrl!}
        alt={product.name}
        width={40}
        height={40}
        className="rounded-md object-cover"
        data-ai-hint={product.imageHint}
        />
        <div className="flex-1">
        <p className="font-medium">{product.name}</p>
        <p className="text-sm text-muted-foreground">{product.business}</p>
        </div>
    </Link>
)};

const BusinessResult = ({ business }: { business: SearchResultItem }) => {
    const { setIsSearchOpen } = useSearch();
    return (
     <Link
        key={`business-${business.slug}`}
        href={`/${business.slug}`}
        onClick={() => setIsSearchOpen(false)}
        className="flex items-center gap-4 px-4 py-3 hover:bg-accent"
    >
        <Image
        src={business.profileUrl!}
        alt={business.name}
        width={40}
        height={40}
        className="rounded-full object-cover"
        data-ai-hint={business.profileHint}
        />
        <div className="flex-1">
        <p className="font-medium">{business.name}</p>
        <p className="text-sm text-muted-foreground truncate">{business.address}</p>
        </div>
    </Link>
)};

const TradeHubResult = ({ hub }: { hub: SearchResultItem }) => {
    const { setIsSearchOpen } = useSearch();
    return (
    <Link
        key={`hub-${hub.slug}`}
        href={`/trade-hubs/${hub.slug}`}
        onClick={() => setIsSearchOpen(false)}
        className="flex items-center gap-4 px-4 py-3 hover:bg-accent"
    >
        <Image
            src={hub.profileUrl!}
            alt={hub.name}
            width={40}
            height={40}
            className="rounded-full object-cover"
            data-ai-hint={hub.profileHint}
        />
        <div className="flex-1">
            <p className="font-medium">{hub.name}</p>
            <p className="text-sm text-muted-foreground">{hub.members} members</p>
        </div>
    </Link>
)};

const UserResult = ({ user }: { user: SearchResultItem }) => {
    const { setIsSearchOpen } = useSearch();
    return (
    <Link
        key={`user-${user.slug}`}
        href={`/profile/${user.slug}`}
        onClick={() => setIsSearchOpen(false)}
        className="flex items-center gap-4 px-4 py-3 hover:bg-accent"
    >
        <Image
            src={user.profileUrl!}
            alt={user.name}
            width={40}
            height={40}
            className="rounded-full object-cover"
            data-ai-hint={user.profileHint}
        />
        <div className="flex-1">
            <p className="font-medium">{user.name}</p>
            <p className="text-sm text-muted-foreground">{user.address}</p>
        </div>
    </Link>
)};


export function SearchResults({ pageContext, searchQuery, selectedCategory }: SearchResultsProps) {
    const isBusinessContext = pageContext?.type === 'business';

    const filterResults = (items: SearchResultItem[], type: string) => {
        if (!selectedCategory || selectedCategory === 'Popular' || selectedCategory === 'Trending' || selectedCategory === 'New Arrivals' || selectedCategory === 'Special Deals' || selectedCategory === 'Posts') {
             // For discovery categories, we show all types for now
            return items;
        }

        const categoryMap: { [key: string]: string[] } = {
            'Products': ['product'],
            'Services': ['service'],
            'Businesses': ['business'],
            'Trade Hubs': ['tradeHub'],
            'Users': ['user'],
        }

        const allowedTypes = categoryMap[selectedCategory];
        if (!allowedTypes) return items;

        if (allowedTypes.includes(type)) return items;

        return [];
    }

    const businessProducts = isBusinessContext ? filterResults(mockResults.business?.products || [], 'product') : [];
    const globalProducts = filterResults(mockResults.global.products, 'product');
    const globalBusinesses = filterResults(mockResults.global.businesses, 'business');
    const globalTradeHubs = filterResults(mockResults.global.tradeHubs, 'tradeHub');
    const globalUsers = filterResults(mockResults.global.users || [], 'user');

    const noResults = businessProducts.length === 0 && globalProducts.length === 0 && globalBusinesses.length === 0 && globalTradeHubs.length === 0 && globalUsers.length === 0;

    if (noResults) {
         return (
            <div className="p-6 text-center text-sm text-muted-foreground">
                No results found for "{searchQuery}"
                {selectedCategory && ` in ${selectedCategory}`}.
            </div>
        )
    }

    return (
         <div className="max-h-[70vh] overflow-y-auto">
            {businessProducts.length > 0 && (
                <div>
                    <h4 className="px-4 py-2 text-xs font-semibold text-muted-foreground flex items-center gap-2"><Store className="w-4 h-4" /> In {mockResults.business?.name}</h4>
                    <div className="flex flex-col">
                        {businessProducts.map((product) => <ProductResult key={product.id} product={product} />)}
                    </div>
                </div>
            )}
             {globalProducts.length > 0 && (
                <div>
                    <h4 className="px-4 py-2 text-xs font-semibold text-muted-foreground"><Search className="w-4 h-4 inline-block mr-2"/>Global Products</h4>
                    {globalProducts.map((product) => <ProductResult key={product.id} product={product} />)}
                </div>
             )}
             {globalBusinesses.length > 0 && (
                <div>
                    <h4 className="px-4 py-2 text-xs font-semibold text-muted-foreground"><Building2 className="w-4 h-4 inline-block mr-2"/>Global Businesses</h4>
                    {globalBusinesses.map((business) => <BusinessResult key={business.slug} business={business} />)}
                </div>
             )}
             {globalTradeHubs.length > 0 && (
                <div>
                    <h4 className="px-4 py-2 text-xs font-semibold text-muted-foreground"><Network className="w-4 h-4 inline-block mr-2"/>Trade Hubs</h4>
                    {globalTradeHubs.map((hub) => <TradeHubResult key={hub.slug} hub={hub} />)}
                </div>
             )}
             {globalUsers.length > 0 && (
                <div>
                    <h4 className="px-4 py-2 text-xs font-semibold text-muted-foreground"><User className="w-4 h-4 inline-block mr-2"/>Users</h4>
                    {globalUsers.map((user) => <UserResult key={user.slug} user={user} />)}
                </div>
             )}
            <div className="p-2 sticky bottom-0 bg-background border-t">
                <Button variant="ghost" className="w-full justify-start text-sm text-muted-foreground" asChild>
                    <Link href={`/search?q=${encodeURIComponent(searchQuery || '')}`}>
                        <Search className="mr-2 h-4 w-4" />
                        See all results for &quot;{searchQuery}&quot;
                    </Link>
                </Button>
            </div>
        </div>
    )
}
