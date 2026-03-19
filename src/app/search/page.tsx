
"use client"

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { ProductCard } from '@/components/ProductCard';
import { BusinessCard } from '@/components/BusinessCard';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

const mockResults = {
    products: [
        { id: '1', name: 'Handcrafted Ceramic Mug', price: 25, business: 'ClayWorks', imageUrl: 'https://placehold.co/600x400.png', imageHint: 'ceramic mug', description: "A beautiful mug for your coffee." },
        { id: 'ts1', name: 'AI Product Description Generator', price: 20, business: 'TradeSquare', imageUrl: 'https://placehold.co/600x400.png', imageHint: 'ai writing tool', description: 'Generate compelling product descriptions with AI.' },
    ],
    businesses: [
        { name: 'Cakelyn', slug: 'cakelyn', address: '2 Barrister Aliu street, Ologo estate Lagos...', rating: 5, isVerified: true, bannerUrl: 'https://placehold.co/600x300.png', bannerHint: 'assorted cakes', profileUrl: 'https://placehold.co/80x80.png', profileHint: 'cake logo', tags: ['Cakes', 'Pastries'], status: 'Closed' as const},
        { name: 'ClayWorks', slug: 'clayworks', address: '123 Artisan Alley, Potterstown', rating: 4, isVerified: true, bannerUrl: 'https://placehold.co/600x300.png', bannerHint: 'pottery workshop', profileUrl: 'https://placehold.co/80x80.png', profileHint: 'pottery logo', tags: ['Ceramics', 'Pottery'], status: 'Open' as const },
    ],
};

const suggestedCategories = [
    "Cakes", "Handmade", "Digital Services", "Fashion", "Mugs", "AI", "Home Decor", "Gifts", "Wedding", "Birthday"
];

function SearchResultsPageContent() {
    const searchParams = useSearchParams();
    const query = searchParams.get('q') || '';

    return (
        <div className="container mx-auto px-4 py-8">
            
            <div className="mb-8">
                <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
                    {suggestedCategories.map(category => (
                        <Button key={category} variant="outline" className="shrink-0">{category}</Button>
                    ))}
                </div>
            </div>

            <Separator />

            <div className="mt-8">
                <h2 className="text-2xl font-bold font-headline mb-6">Showing results for &quot;{query}&quot;</h2>

                <div className="space-y-12">
                    <div>
                        <h3 className="text-xl font-semibold mb-4">Products ({mockResults.products.length})</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                            {mockResults.products.map(product => (
                                <ProductCard key={product.id} {...product} />
                            ))}
                        </div>
                    </div>
                    
                    <div>
                        <h3 className="text-xl font-semibold mb-4">Businesses ({mockResults.businesses.length})</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {mockResults.businesses.map(business => (
                                <BusinessCard key={business.slug} {...business} />
                            ))}
                        </div>
                    </div>
                </div>
            </div>

        </div>
    );
}


export default function SearchPage() {
    return (
        <Suspense fallback={<div>Loading search results...</div>}>
            <SearchResultsPageContent />
        </Suspense>
    );
}
