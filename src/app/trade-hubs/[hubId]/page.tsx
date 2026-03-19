
"use client"

import { useState } from 'react';
import Image from "next/image";
import Link from "next/link";
import { useParams } from 'next/navigation';
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, Camera, Heart, MessageCircle, MoreVertical, Send, ThumbsUp, Users, Video, Search, Package, X } from "lucide-react";
import { Separator } from '@/components/ui/separator';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { slugify } from '@/lib/utils';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { ProductCard } from '@/components/ProductCard';


const hubData = {
    id: "naija-business-hub",
    name: "Naija Business Hub",
    bannerUrl: "https://placehold.co/1200x300.png",
    bannerHint: "abstract nigerian pattern",
    avatarUrl: "https://placehold.co/80x80.png",
    avatarHint: "nigerian landmark",
    members: 120,
    posts: [
        {
            id: 1,
            author: "Tunde O.",
            avatar: "https://placehold.co/40x40.png",
            time: "2 hours ago",
            content: "Just launched my new line of handcrafted leather bags! Check them out at my store page. #MadeInNigeria",
            likes: 15,
            comments: 4,
            sharedProduct: null,
        },
        {
            id: 2,
            author: "Chioma E.",
            avatar: "https://placehold.co/40x40.png",
            time: "5 hours ago",
            content: "Looking for a reliable supplier for Aso-Oke fabric. Any recommendations? 🤔",
            likes: 8,
            comments: 12,
            sharedProduct: null,
        },
    ],
    chatMessages: [
        { id: 1, author: "Admin", message: "Welcome to the Hub! Feel free to introduce yourself.", avatar: "https://placehold.co/40x40.png" },
        { id: 2, author: "Femi", message: "Hello everyone, I'm a graphics designer based in Lagos.", avatar: "https://placehold.co/40x40.png" },
        { id: 3, author: "Aisha", message: "Nice to meet you, Femi! I'm a fashion designer.", avatar: "https://placehold.co/40x40.png" },
    ],
};

const userProducts = [
    { id: '1', name: 'Handcrafted Ceramic Mug', price: 25, business: 'ClayWorks', imageUrl: 'https://placehold.co/600x400.png', imageHint: 'ceramic mug', description: "A beautiful mug for your coffee." },
    { id: '5', name: 'Minimalist Clay Vase', price: 55, business: 'ClayWorks', imageUrl: 'https://placehold.co/600x400.png', imageHint: 'clay vase', description: "A minimalist vase." },
    { id: 'c1', name: 'Red Velvet Cake', description: 'Uncovered cake. Available in 6-12 inches.', price: 80.00, business: 'Cakelyn', imageUrl: 'https://placehold.co/600x400.png', imageHint: 'red velvet cake' },
    { id: 'c2', name: 'Carrot Cake', description: 'Uncovered carrot cake. Available in 6-12 inches', price: 9000.00, business: 'Cakelyn', imageUrl: 'https://placehold.co/600x400.png', imageHint: 'carrot cake' },
];

type Product = typeof userProducts[0];
type Post = typeof hubData.posts[0] & { sharedProduct: Product | null };
type Message = typeof hubData.chatMessages[0];

export default function HubPage() {
    const params = useParams();
    const hubId = params.hubId as string;
    const [posts, setPosts] = useState<Post[]>(hubData.posts as Post[]);
    const [messages, setMessages] = useState<Message[]>(hubData.chatMessages);
    const [newPost, setNewPost] = useState("");
    const [sharedProduct, setSharedProduct] = useState<Product | null>(null);
    const [newMessage, setNewMessage] = useState("");
    const [isSearchVisible, setIsSearchVisible] = useState(false);
    const [isProductSelectorOpen, setIsProductSelectorOpen] = useState(false);

    const handlePostSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (newPost.trim() || sharedProduct) {
            const newPostData: Post = {
                id: posts.length + 1,
                author: "You",
                avatar: "https://placehold.co/40x40.png",
                time: "Just now",
                content: newPost,
                likes: 0,
                comments: 0,
                sharedProduct: sharedProduct,
            };
            setPosts([newPostData, ...posts]);
            setNewPost("");
            setSharedProduct(null);
        }
    };

     const handleMessageSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (newMessage.trim()) {
            const newMessageData: Message = {
                id: messages.length + 1,
                author: "You",
                message: newMessage,
                avatar: "https://placehold.co/40x40.png"
            };
            setMessages([...messages, newMessageData]);
            setNewMessage("");
        }
    };
    
    const handleSelectProduct = (product: Product) => {
        setSharedProduct(product);
        setIsProductSelectorOpen(false);
    }


    return (
        <div className="bg-slate-50 min-h-screen">
            <div className="relative h-48 md:h-64 w-full">
                <Image src={hubData.bannerUrl} alt={hubData.name} layout="fill" objectFit="cover" data-ai-hint={hubData.bannerHint}/>
                <div className="absolute inset-0 bg-black/40" />
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2">
                    <Avatar className="w-24 h-24 md:w-32 md:h-32 border-4 border-slate-50">
                        <AvatarImage src={hubData.avatarUrl} data-ai-hint={hubData.avatarHint}/>
                        <AvatarFallback>{hubData.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                </div>
            </div>

            <div className="container mx-auto px-4">
                <div className="flex flex-col items-center pt-16 md:pt-20 pb-6 text-center">
                    <h1 className="text-3xl md:text-4xl font-extrabold">{hubData.name}</h1>
                    <div className="flex items-center gap-4 text-muted-foreground mt-2">
                        <div className="flex items-center gap-1">
                            <Users className="w-4 h-4" />
                            <span>{hubData.members} Members</span>
                        </div>
                    </div>
                    <Button className="mt-4">
                        Join Hub
                    </Button>
                </div>
            </div>

            <main className="container mx-auto px-4 pb-12">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Posts Column */}
                    <div className="lg:col-span-2 space-y-6">
                        <Card>
                            <CardHeader className="p-4">
                               <form onSubmit={handlePostSubmit}>
                                 <Textarea
                                     placeholder="Share something with the hub..."
                                     className="w-full border-0 focus-visible:ring-0 text-base"
                                     value={newPost}
                                     onChange={(e) => setNewPost(e.target.value)}
                                     rows={3}
                                 />
                                 {sharedProduct && (
                                     <div className="mt-2 p-2 border rounded-lg relative">
                                        <div className="flex items-start gap-3">
                                            <Image src={sharedProduct.imageUrl} alt={sharedProduct.name} width={64} height={64} className="rounded-md" />
                                            <div>
                                                <p className="font-semibold">{sharedProduct.name}</p>
                                                <p className="text-sm text-muted-foreground">${sharedProduct.price.toFixed(2)}</p>
                                            </div>
                                        </div>
                                         <Button variant="ghost" size="icon" className="absolute top-1 right-1 h-6 w-6" onClick={() => setSharedProduct(null)}>
                                             <X className="w-4 h-4"/>
                                         </Button>
                                     </div>
                                 )}
                                 <Separator className="my-2" />
                                 <div className="flex justify-between items-center">
                                     <div className="flex gap-2 text-muted-foreground">
                                         <Button variant="ghost" size="icon"><Camera className="w-5 h-5"/></Button>
                                         <Button variant="ghost" size="icon"><Video className="w-5 h-5"/></Button>
                                         <Dialog open={isProductSelectorOpen} onOpenChange={setIsProductSelectorOpen}>
                                            <DialogTrigger asChild>
                                                <Button variant="ghost" size="icon"><Package className="w-5 h-5"/></Button>
                                            </DialogTrigger>
                                            <DialogContent className="sm:max-w-lg">
                                                <DialogHeader>
                                                    <DialogTitle>Share a Product</DialogTitle>
                                                </DialogHeader>
                                                <div className="max-h-[60vh] overflow-y-auto space-y-2 p-1">
                                                    {userProducts.map(product => (
                                                        <div key={product.id} className="flex items-center gap-3 p-2 rounded-md hover:bg-accent cursor-pointer" onClick={() => handleSelectProduct(product)}>
                                                            <Image src={product.imageUrl} alt={product.name} width={48} height={48} className="rounded-md" />
                                                            <div>
                                                                <p className="font-semibold">{product.name}</p>
                                                                <p className="text-sm text-muted-foreground">${product.price.toFixed(2)}</p>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </DialogContent>
                                         </Dialog>
                                     </div>
                                     <Button type="submit">Post</Button>
                                 </div>
                               </form>
                            </CardHeader>
                        </Card>
                        
                        {posts.map(post => (
                            <Card key={post.id} className="overflow-hidden hover:shadow-md transition-shadow">
                                <CardHeader className="p-4 flex flex-row items-start gap-3 space-y-0">
                                    <Link href={`/profile/${slugify(post.author)}`}>
                                        <Avatar>
                                            <AvatarImage src={post.avatar} data-ai-hint="person face" />
                                            <AvatarFallback>{post.author.charAt(0)}</AvatarFallback>
                                        </Avatar>
                                    </Link>
                                    <div className="flex-1">
                                        <div className="flex justify-between">
                                            <div>
                                                <Link href={`/profile/${slugify(post.author)}`}>
                                                    <p className="font-semibold hover:underline">{post.author}</p>
                                                </Link>
                                                <p className="text-xs text-muted-foreground">{post.time}</p>
                                            </div>
                                            <DropdownMenu>
                                                <DropdownMenuTrigger asChild>
                                                    <Button variant="ghost" size="icon"><MoreVertical className="w-5 h-5"/></Button>
                                                </DropdownMenuTrigger>
                                                <DropdownMenuContent align="end">
                                                    <DropdownMenuItem asChild>
                                                        <Link href={`/trade-hubs/${hubId}/${post.id}`}>View Post</Link>
                                                    </DropdownMenuItem>
                                                    <DropdownMenuItem>Report</DropdownMenuItem>
                                                </DropdownMenuContent>
                                            </DropdownMenu>
                                        </div>
                                    </div>
                                </CardHeader>
                                <CardContent className="p-4 pt-0">
                                    <Link href={`/trade-hubs/${hubId}/${post.id}`} className="block">
                                        <p className="mb-4">{post.content}</p>
                                    </Link>
                                    {post.sharedProduct && (
                                        <div className="mt-4">
                                            <ProductCard {...post.sharedProduct} />
                                        </div>
                                    )}
                                </CardContent>
                                <div className="border-t p-2 flex justify-around">
                                    <Button variant="ghost" className="w-full text-muted-foreground">
                                        <ThumbsUp className="w-5 h-5 mr-2"/> {post.likes}
                                    </Button>
                                    <Button variant="ghost" className="w-full text-muted-foreground">
                                        <MessageCircle className="w-5 h-5 mr-2"/> {post.comments}
                                    </Button>
                                    <Button variant="ghost" className="w-full text-muted-foreground">
                                        <Heart className="w-5 h-5 mr-2"/> Favorite
                                    </Button>
                                </div>
                            </Card>
                        ))}
                    </div>

                    {/* Chat Column */}
                    <div className="hidden lg:block">
                        <Card className="sticky top-20">
                            <CardHeader className="p-4 border-b">
                                <h3 className="font-semibold">Hub Chat</h3>
                            </CardHeader>
                            <CardContent className="p-0">
                                <div className="h-[50vh] overflow-y-auto p-4 space-y-4">
                                    {messages.map(msg => (
                                        <div key={msg.id} className="flex items-start gap-3">
                                            <Avatar className="w-8 h-8">
                                                <AvatarImage src={msg.avatar} data-ai-hint="person face"/>
                                                <AvatarFallback>{msg.author.charAt(0)}</AvatarFallback>
                                            </Avatar>
                                            <div>
                                                <p className="font-semibold text-sm">{msg.author}</p>
                                                <div className="bg-muted p-2 rounded-lg text-sm">
                                                    {msg.message}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <div className="p-4 border-t">
                                    <form onSubmit={handleMessageSubmit} className="flex gap-2">
                                        <Input 
                                            placeholder="Type a message..."
                                            value={newMessage}
                                            onChange={e => setNewMessage(e.target.value)}
                                        />
                                        <Button type="submit" size="icon" className="shrink-0"><Send /></Button>
                                    </form>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </main>
        </div>
    );
}
