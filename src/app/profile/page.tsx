
"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { GridProductCard } from "@/components/GridProductCard"
import { MoreVertical, Star, ThumbsUp, ShoppingBag, MessageSquare, Twitter, Instagram, Facebook, Settings, ArrowLeft, PlusCircle, LayoutGrid, Tag, Video, Info, Edit } from "lucide-react"
import { ChatWidget } from "@/components/ChatWidget"
import Link from "next/link"
import { Sheet, SheetTrigger, SheetContent, SheetTitle, SheetHeader, SheetDescription } from "@/components/ui/sheet"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function ProfilePage() {
    const [isChatOpen, setIsChatOpen] = React.useState(false);

    const activeListings = [
        { id: '1', name: 'Vintage Leather Journal', description: 'The perfect companion for your thoughts and ideas.', price: 45, business: 'John Doe', imageUrl: 'https://picsum.photos/400/400?random=1', imageHint: 'leather journal' },
        { id: '2', name: 'Gourmet Coffee Beans', description: 'Rich and aromatic, a true delight for coffee lovers.', price: 18, business: 'John Doe', imageUrl: 'https://picsum.photos/401/401?random=2', imageHint: 'coffee beans' },
        { id: '3', name: 'Handcrafted Ceramic Mug', description: 'A beautifully crafted mug for your morning coffee.', price: 25, business: 'John Doe', imageUrl: 'https://picsum.photos/402/402?random=3', imageHint: 'ceramic mug' },
        { id: '4', name: 'Organic Cotton T-Shirt', description: 'Soft, breathable, and sustainably made.', price: 35, business: 'John Doe', imageUrl: 'https://picsum.photos/403/403?random=4', imageHint: 'cotton t-shirt' },
        { id: '5', name: 'Artisanal Sourdough Bread', description: 'Freshly baked with organic flour.', price: 12, business: 'John Doe', imageUrl: 'https://picsum.photos/404/404?random=5', imageHint: 'sourdough bread' },
        { id: '6', name: 'Soy Wax Candle', description: 'Scented with essential oils.', price: 22, business: 'John Doe', imageUrl: 'https://picsum.photos/405/405?random=6', imageHint: 'scented candle' },
    ];

    const reviews = [
        { reviewer: "Sarah M.", comment: "Excellent seller! Fast shipping and great communication. Highly recommended!", rating: 5 },
        { reviewer: "Mike P.", comment: "Item was exactly as described. A pleasure to do business with.", rating: 5 },
    ]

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
                    <CardTitle className="font-bold text-slate-800">My Rating</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="flex items-center gap-2 mb-3">
                        <div className="flex text-yellow-400">
                           <Star fill="currentColor" className="w-5 h-5" />
                           <Star fill="currentColor" className="w-5 h-5" />
                           <Star fill="currentColor" className="w-5 h-5" />
                           <Star fill="currentColor" className="w-5 h-5" />
                           <Star fill="currentColor" className="w-5 h-5" />
                        </div>
                        <span className="font-semibold text-slate-800">4.9 (156 reviews)</span>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle className="font-bold text-slate-800 text-center">Social Profiles</CardTitle>
                </CardHeader>
                <CardContent className="flex justify-center gap-4">
                    <Button variant="outline" size="icon" className="rounded-full border-slate-200 hover:bg-primary/10"><Twitter className="w-5 h-5 text-primary"/></Button>
                    <Button variant="outline" size="icon" className="rounded-full border-slate-200 hover:bg-primary/10"><Instagram className="w-5 h-5 text-primary"/></Button>
                    <Button variant="outline" size="icon" className="rounded-full border-slate-200 hover:bg-primary/10"><Facebook className="w-5 h-5 text-primary"/></Button>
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
                <AvatarImage src="https://picsum.photos/128/128?random=1" data-ai-hint="person face" />
                <AvatarFallback>JD</AvatarFallback>
             </Avatar>
             <div className="mt-6 md:mt-0 text-center md:text-left flex-1">
               <h1 className="text-4xl font-bold tracking-tight text-gray-800">John Doe</h1>
               <p className="text-md text-gray-500 mt-1">Member since March 2023</p>
               <div className="flex flex-wrap justify-center md:justify-start gap-4 md:gap-8 mt-5 text-gray-700">
                 <div className="text-center">
                   <span className="text-2xl font-bold block">47</span>
                   <span className="text-sm text-gray-500">Items Listed</span>
                 </div>
                 <div className="text-center">
                   <span className="text-2xl font-bold block">234</span>
                   <span className="text-sm text-gray-500">Items Sold</span>
                 </div>
                 <div className="text-center">
                   <span className="text-2xl font-bold block flex items-center gap-1">4.9<Star className="w-5 h-5 text-yellow-400" /></span>
                   <span className="text-sm text-gray-500">Rating</span>
                 </div>
                 <div className="text-center">
                   <span className="text-2xl font-bold block">156</span>
                   <span className="text-sm text-gray-500">Reviews</span>
                 </div>
               </div>
             </div>
              <div className="md:ml-auto flex items-center gap-2 mt-4 md:mt-0">
                 <Button variant="outline" asChild>
                    <Link href="/profile/settings">
                        <Edit className="mr-2 h-4 w-4" /> Edit Profile
                    </Link>
                </Button>
             </div>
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
                        <h3 className="text-2xl font-bold mb-2">Share Photos</h3>
                        <p className="text-muted-foreground">When you share photos, they will appear on your profile.</p>
                        <Button variant="link" asChild className="text-primary mt-2">
                            <Link href="/profile/new-listing">Share your first photo</Link>
                        </Button>
                    </div>
                )}
            </TabsContent>
            <TabsContent value="reviews" className="mt-6">
                <div className="text-center py-20 bg-white rounded-lg shadow-sm border">
                    <Video className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-2xl font-bold mb-2">Your Video Reviews</h3>
                    <p className="text-muted-foreground">This is where your video reviews of products will appear.</p>
                    <Button variant="link" className="text-primary mt-2">
                        Create your first review
                    </Button>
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
