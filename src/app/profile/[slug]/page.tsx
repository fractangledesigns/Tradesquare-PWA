

"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { GridProductCard } from "@/components/GridProductCard"
import { MoreVertical, Star, ThumbsUp, ShoppingBag, MessageSquare, Twitter, Instagram, Facebook, Settings, ArrowLeft, PlusCircle, LayoutGrid, Tag, Video, Info, SlidersHorizontal } from "lucide-react"
import Link from "next/link"
import { Sheet, SheetTrigger, SheetContent, SheetTitle, SheetHeader, SheetDescription } from "@/components/ui/sheet"
import { useParams } from "next/navigation"
import { unslugify } from "@/lib/utils"
import { useChatWidget } from "@/hooks/use-chat-widget"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"


// Mock data for different users
const userProfiles: { [key: string]: any } = {
    'john-doe': {
        name: 'John Doe',
        avatarUrl: 'https://picsum.photos/128/128?random=1',
        memberSince: 'March 2023',
        listings: 47,
        sold: 234,
        rating: 4.9,
        reviewsCount: 156,
        activeListings: [
            { id: '1', name: 'Vintage Leather Journal', description: 'The perfect companion for your thoughts and ideas.', price: 45, business: 'John Doe', imageUrl: 'https://picsum.photos/400/400?random=11', imageHint: 'leather journal' },
            { id: '2', name: 'Gourmet Coffee Beans', description: 'Rich and aromatic, a true delight for coffee lovers.', price: 18, business: 'John Doe', imageUrl: 'https://picsum.photos/401/401?random=12', imageHint: 'coffee beans' },
        ],
    },
    'tunde-o': {
        name: 'Tunde O.',
        avatarUrl: 'https://picsum.photos/128/128?random=2',
        memberSince: 'June 2023',
        listings: 12,
        sold: 5,
        rating: 4.8,
        reviewsCount: 10,
        activeListings: [
            { id: 't1', name: 'Handcrafted Leather Bag', description: 'A stylish and durable leather bag.', price: 120, business: 'Tunde O.', imageUrl: 'https://picsum.photos/400/400?random=13', imageHint: 'leather bag' },
        ],
    },
    'chioma-e': {
        name: 'Chioma E.',
        avatarUrl: 'https://picsum.photos/128/128?random=3',
        memberSince: 'May 2023',
        listings: 5,
        sold: 2,
        rating: 5.0,
        reviewsCount: 3,
        activeListings: [
             { id: 'c1', name: 'Aso-Oke Fabric', description: 'Authentic Nigerian fabric for all occasions.', price: 75, business: 'Chioma E.', imageUrl: 'https://picsum.photos/400/400?random=14', imageHint: 'nigerian fabric' },
        ],
    }
};

export default function DynamicProfilePage() {
    const params = useParams();
    const slug = params.slug as string;
    const profile = userProfiles[slug] || userProfiles['john-doe']; // Fallback to a default
    const { setOpen, setNewChatTarget } = useChatWidget();
    
    const { 
        name,
        avatarUrl,
        memberSince,
        listings,
        sold,
        rating,
        reviewsCount,
        activeListings 
    } = profile;
    
    const initials = name.split(' ').map((n: string) => n[0]).join('');

    const handleStartChat = () => {
        setNewChatTarget({
            name: profile.name,
            avatarUrl: profile.avatarUrl,
            welcomeMessage: `Hi, I'm interested in one of your items.`
        });
        setOpen(true);
    };

    const InfoTabContent = () => (
        <div className="space-y-8 py-4">
            <Card>
                <CardHeader>
                    <CardTitle className="font-bold text-slate-800">About Me</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-slate-600">
                        Passionate about handcrafted goods and unique finds. I've been a seller on Tradesquare for over a year, curating items that tell a story. Feel free to reach out if you have any questions!
                    </p>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle className="font-bold text-slate-800">Seller Rating</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="flex items-center gap-2 mb-3">
                        <div className="flex text-yellow-400">
                           {[...Array(5)].map((_, i) => <Star key={i} fill={i < Math.round(rating) ? "currentColor" : "none"} stroke="currentColor" className="w-5 h-5" />)}
                        </div>
                        <span className="font-semibold text-slate-800">{rating} ({reviewsCount} reviews)</span>
                    </div>
                    <p className="text-sm text-slate-600 italic">"Excellent seller! Fast shipping and great communication. Highly recommended!"</p>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle className="font-bold text-slate-800 text-center">Contact Seller</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col items-center gap-4">
                    <Button
                      className="w-full bg-gradient-to-r from-primary to-primary/80 text-white font-bold py-6 text-base hover:opacity-90 transition-opacity"
                      onClick={handleStartChat}
                    >
                        <MessageSquare className="mr-2" />
                        Send Message
                    </Button>
                    <div className="flex gap-4">
                        <Button variant="outline" size="icon" className="rounded-full border-slate-200 hover:bg-primary/10"><Twitter className="w-5 h-5 text-primary"/></Button>
                        <Button variant="outline" size="icon" className="rounded-full border-slate-200 hover:bg-primary/10"><Instagram className="w-5 h-5 text-primary"/></Button>
                        <Button variant="outline" size="icon" className="rounded-full border-slate-200 hover:bg-primary/10"><Facebook className="w-5 h-5 text-primary"/></Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    )

  return (
    <>
    <div className="bg-slate-50 font-sans">
      <div className="container mx-auto px-4 py-8">
        {/* Profile Header */}
        <div className="bg-white p-6 md:p-8 rounded-2xl mb-8 relative shadow-md border">
           <div className="flex flex-col md:flex-row items-center md:items-start md:gap-8">
             <Avatar className="w-32 h-32 border-4 border-white shadow-lg shrink-0">
                <AvatarImage src={avatarUrl} data-ai-hint="person face" />
                <AvatarFallback>{initials}</AvatarFallback>
             </Avatar>
             <div className="mt-6 md:mt-0 text-center md:text-left flex-1">
               <h1 className="text-4xl font-bold tracking-tight text-gray-800">{name}</h1>
               <p className="text-md text-gray-500 mt-1">Member since {memberSince}</p>
               <div className="flex flex-wrap justify-center md:justify-start gap-4 md:gap-8 mt-5 text-gray-700">
                 <div className="text-center">
                   <span className="text-2xl font-bold block">{listings}</span>
                   <span className="text-sm text-gray-500">Items Listed</span>
                 </div>
                 <div className="text-center">
                   <span className="text-2xl font-bold block">{sold}</span>
                   <span className="text-sm text-gray-500">Items Sold</span>
                 </div>
                 <div className="text-center">
                   <span className="text-2xl font-bold block flex items-center gap-1">{rating}<Star className="w-5 h-5 text-yellow-400" /></span>
                   <span className="text-sm text-gray-500">Rating</span>
                 </div>
                 <div className="text-center">
                   <span className="text-2xl font-bold block">{reviewsCount}</span>
                   <span className="text-sm text-gray-500">Reviews</span>
                 </div>
               </div>
             </div>
             <div className="md:ml-auto flex flex-col items-center md:items-end gap-2 mt-4 md:mt-0">
                 <Button className="w-full md:w-auto" onClick={handleStartChat}>
                    <MessageSquare className="mr-2 h-4 w-4" /> Message
                </Button>
                <Button variant="outline" className="w-full md:w-auto">Follow</Button>
             </div>
           </div>
           <div className="absolute top-4 right-4">
                <Button variant="ghost" size="icon">
                    <MoreVertical />
                </Button>
           </div>
        </div>

        <Tabs defaultValue="posts" className="w-full">
            <TabsList className="grid w-full grid-cols-3 md:w-auto md:inline-flex bg-gray-200 rounded-lg">
                <TabsTrigger value="posts" className="gap-2">
                    <LayoutGrid className="w-5 h-5"/> POSTS
                </TabsTrigger>
                <TabsTrigger value="reviews" className="gap-2">
                    <Video className="w-5 h-5"/> REVIEWS
                </TabsTrigger>
                <TabsTrigger value="info" className="gap-2">
                    <Info className="w-5 h-5"/> INFO
                </TabsTrigger>
            </TabsList>
            <TabsContent value="posts" className="mt-6">
                {activeListings.length > 0 ? (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2 md:gap-4">
                        {activeListings.map((item: any) => (
                            <GridProductCard key={item.id} {...item} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20 bg-white rounded-lg shadow-sm border">
                        <h3 className="text-2xl font-bold mb-2">No Listings Yet</h3>
                        <p className="text-muted-foreground">This user hasn't listed any items for sale.</p>
                    </div>
                )}
            </TabsContent>
            <TabsContent value="reviews" className="mt-6">
                <div className="text-center py-20 bg-white rounded-lg shadow-sm border">
                    <h3 className="text-2xl font-bold mb-2">No Reviews</h3>
                    <p className="text-muted-foreground">This user doesn't have any video reviews yet.</p>
                </div>
            </TabsContent>
            <TabsContent value="info" className="mt-6">
                <div className="max-w-2xl mx-auto">
                    <InfoTabContent />
                </div>
            </TabsContent>
        </Tabs>
      </div>
    </div>
    </>
  );
}


