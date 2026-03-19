
"use client"

import React, { useState, useEffect, useRef } from 'react';
import Image from "next/image";
import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { BusinessProductCard } from "@/components/BusinessProductCard";
import { Button } from "@/components/ui/button";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Separator } from "@/components/ui/separator";
import { ChevronDown, ChevronLeft, ChevronRight, Clock, Filter, Info, Mail, MapPin, Phone, Rss, Send, Star, Users, Briefcase, LayoutGrid, Heart, ShoppingCart, ArrowLeft, Bot, Store, BookOpen } from "lucide-react";
import { VerifiedIcon } from "@/components/VerifiedIcon";
import { Badge } from "@/components/ui/badge";
import { useAuth } from '@/hooks/use-auth';
import { useEditMode } from '@/hooks/use-edit-mode';
import { cn } from '@/lib/utils';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { useChatWidget } from '@/hooks/use-chat-widget';
import { ChatWidget } from '@/components/ChatWidget';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardHeader, CardContent, CardTitle } from '@/components/ui/card';
import { useRouter } from 'next/navigation';
import { PostCard } from '@/components/PostCard';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useToast } from '@/hooks/use-toast';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

type Product = {
  id: string;
  name: string;
  price: number;
  business: string;
  imageUrl: string;
  imageHint: string;
  description?: string;
  stockLevel?: number;
  sold: number;
  saves: number;
  rating: number;
};

const mockPosts = [
    {
      id: 'post1',
      title: '10 Tips for Sustainable Living',
      excerpt: 'We are thrilled to announce the arrival of our new summer collection. Full of vibrant colors and fresh designs, perfect for the sunny days ahead...',
      imageUrl: 'https://placehold.co/600x400.png',
      imageHint: 'sustainable living',
      author: 'TradeSquare',
      authorAvatar: 'https://placehold.co/40x40.png',
      date: 'June 15, 2024',
      likes: 42,
      comments: 8,
    },
    {
      id: 'post2',
      title: 'The Rise of Artisanal Crafts',
      excerpt: 'Ever wondered what goes into making your favorite ceramic mug? We are taking you behind the scenes to show you the love and dedication poured into every piece...',
      imageUrl: 'https://placehold.co/600x400.png',
      imageHint: 'pottery workshop',
      author: 'TradeSquare',
      authorAvatar: 'https://placehold.co/40x40.png',
      date: 'June 12, 2024',
      likes: 15,
      comments: 3,
    }
  ];

  const mockReviews = [
    { id: 1, author: 'Emily R.', avatar: 'https://placehold.co/40x40.png', rating: 5, date: '2 weeks ago', comment: 'The red velvet cake was absolutely divine! So moist and the frosting was perfect. Will be ordering for all our family events from now on.' },
    { id: 2, author: 'David L.', avatar: 'https://placehold.co/40x40.png', rating: 4, date: '1 month ago', comment: 'Great selection of cakes. The chocolate fudge was a bit too rich for my taste, but my kids loved it. The staff was very friendly and helpful.' },
    { id: 3, author: 'Jessica P.', avatar: 'https://placehold.co/40x40.png', rating: 5, date: '3 months ago', comment: 'Ordered a custom birthday cake and it was a huge hit! They brought my vision to life perfectly. Thank you, Cakelyn!' },
  ];


type BusinessPageClientProps = {
    businessName: string;
};

const getBusinessData = async (slug: string) => {
    const businesses: { [key: string]: any } = {
        'tradesquare': {
            name: 'TradeSquare',
            description: 'Your one-stop shop for business-enhancing plugins, AI credits, and logistics services. Empowering vendors to succeed in the digital marketplace.',
            logoUrl: 'https://placehold.co/150x150.png',
            logoHint: 'modern company logo',
            isVerified: true,
            rating: 5,
            reviews: 1000,
            address: '100 Digital Avenue, Innovation City, USA',
            phone: '+1 (800) 555-0100',
            email: 'support@tradesquare.com',
            status: 'open',
            openingTime: '24/7',
            closingTime: '',
            followers: 10000,
            carousel: {
                title: 'Supercharge Your Business',
                description: 'Explore our suite of tools and services designed to help you grow your online store, reach more customers, and streamline your operations.',
                images: [
                    { src: 'https://placehold.co/1200x600.png', hint: 'business growth chart' },
                    { src: 'https://placehold.co/1200x600.png', hint: 'warehouse logistics' },
                    { src: 'https://placehold.co/1200x600.png', hint: 'ai technology' },
                ]
            },
            filters: ['Plugins', 'Credits', 'Logistics'],
            products: [
                { id: 'ts1', name: 'AI Product Description Generator', price: 20, business: 'TradeSquare', imageUrl: 'https://placehold.co/600x400.png', imageHint: 'ai writing tool', stockLevel: 1000, sold: 150, saves: 300, rating: 4.9 },
                { id: 'ts2', name: 'Advanced SEO Toolkit', price: 50, business: 'TradeSquare', imageUrl: 'https://placehold.co/600x400.png', imageHint: 'seo analytics dashboard', stockLevel: 1000, sold: 80, saves: 250, rating: 4.8 },
                { id: 'ts3', name: '100 AI Credits', price: 10, business: 'TradeSquare', imageUrl: 'https://placehold.co/600x400.png', imageHint: 'digital credits icon', stockLevel: 10000, sold: 500, saves: 400, rating: 5.0 },
                 { id: 'ts4', name: '500 AI Credits', price: 45, business: 'TradeSquare', imageUrl: 'https://placehold.co/600x400.png', imageHint: 'stack of digital credits', stockLevel: 10000, sold: 300, saves: 350, rating: 5.0 },
            ],
            services: [
                { id: 'delivery', name: 'Nationwide Delivery', description: 'Reliable and fast delivery services for all your products.', fromPrice: 15, imageUrl: 'https://placehold.co/600x400.png', imageHint: 'delivery truck fleet' },
                { id: 'warehousing', name: 'Secure Warehousing', description: 'Store your inventory in our secure, climate-controlled warehouses.', fromPrice: 100, imageUrl: 'https://placehold.co/600x400.png', imageHint: 'large warehouse interior' },
            ],
            hours: [
                { day: 'Monday', time: '24 Hours' },
                { day: 'Tuesday', time: '24 Hours' },
                { day: 'Wednesday', time: '24 Hours' },
                { day: 'Thursday', time: '24 Hours' },
                { day: 'Friday', time: '24 Hours' },
                { day: 'Saturday', time: '24 Hours' },
                { day: 'Sunday', time: '24 Hours' },
            ],
        },
        'clayworks': {
            name: 'ClayWorks',
            description: 'We craft unique, handmade ceramic goods with love and passion. Each piece is a work of art, perfect for your home or as a thoughtful gift. Based in the heart of the city, we are dedicated to preserving the art of pottery.',
            logoUrl: 'https://placehold.co/150x150.png',
            logoHint: 'pottery logo',
            isVerified: true,
            rating: 4.8,
            reviews: 150,
            address: '123 Artisan Alley, Potterstown, USA.',
            phone: '+1 (555) 123-4567',
            email: 'contact@clayworks.com',
            status: 'open',
            openingTime: '9:00 AM',
            closingTime: '6:00 PM',
            followers: 250,
            carousel: {
                title: 'Handmade Ceramic Goods',
                description: 'Discover our collection of unique, handcrafted ceramic goods. Each piece is a work of art, perfect for your home or as a thoughtful gift.',
                images: [
                    { src: 'https://placehold.co/1200x600.png', hint: 'pottery wheel' },
                    { src: 'https://placehold.co/1200x600.png', hint: 'ceramic bowls' },
                    { src: 'https://placehold.co/1200x600.png', hint: 'pottery details' },
                ]
            },
            filters: ['Mugs', 'Vases', 'Plates', 'Bowls', 'Decor'],
            products: [
                { id: '1', name: 'Handcrafted Ceramic Mug', price: 25, business: 'ClayWorks', imageUrl: 'https://placehold.co/600x400.png', imageHint: 'ceramic mug', stockLevel: 25, sold: 5, saves: 114, rating: 4.5 },
                { id: '5', name: 'Minimalist Clay Vase', price: 55, business: 'ClayWorks', imageUrl: 'https://placehold.co/600x400.png', imageHint: 'clay vase', stockLevel: 10, sold: 20, saves: 114, rating: 4.5 },
                { id: '6', name: 'Ceramic Dinner Plate Set', price: 120, business: 'ClayWorks', imageUrl: 'https://placehold.co/600x400.png', imageHint: 'plate set', stockLevel: 10, sold: 20, saves: 114, rating: 4.5 },
            ],
            hours: [
                { day: 'Monday', time: '9:00 AM - 6:00 PM' },
                { day: 'Tuesday', time: '9:00 AM - 6:00 PM' },
                { day: 'Wednesday', time: '9:00 AM - 6:00 PM' },
                { day: 'Thursday', time: '9:00 AM - 6:00 PM' },
                { day: 'Friday', time: '9:00 AM - 6:00 PM' },
                { day: 'Saturday', time: '10:00 AM - 4:00 PM' },
                { day: 'Sunday', time: 'Closed' },
            ],
        },
        'cakelyn': {
            name: 'Cakelyn',
            logoUrl: 'https://placehold.co/150x150.png',
            logoHint: 'cake logo',
            isVerified: true,
            rating: 4.5,
            reviews: 200,
            address: '2 Barrister Aliu street, Ologo Estate, Lagos, Nigeria.',
            phone: '+12048804772',
            email: 'Contact@minstryoffood.com',
            status: 'closed',
            openingTime: '10:00 AM',
            closingTime: '5:00 PM',
            followers: 120,
            description: 'Indulge in our gourmet uncovered cakes, baked fresh daily with the finest ingredients. From classic red velvet to exotic butterscotch, we have a flavor for every occasion. Our passion is to create delicious memories, one slice at a time.',
            carousel: {
                title: 'Discover Our Delicious Selection of Cakes',
                description: 'Get your sweet fix with our gourmet uncovered cakes. Indulge in our mouthwatering cake flavors: red velvet, carrot, coconut, vanilla, chocolate, strawberry, lemon, butterscotch, and marble cakes.',
                images: [
                    { src: 'https://placehold.co/1200x600.png', hint: 'assorted cakes' },
                    { src: 'https://placehold.co/1200x600.png', hint: 'chocolate cake' },
                    { src: 'https://placehold.co/1200x600.png', hint: 'strawberry shortcake' },
                ]
            },
            filters: ['Red velvet', 'Vanilla', 'Cupcakes', 'Butterscotch', 'Wedding cakes'],
            products: [
              { id: 'c1', name: 'Red Velvet Cake', description: 'Uncovered cake. Available in 6-12 inches', price: 10000.00, business: 'Cakelyn', imageUrl: 'https://placehold.co/600x400.png', imageHint: 'red velvet cake', stockLevel: 25, sold: 5, saves: 114, rating: 4.5 },
              { id: 'c2', name: 'Carrot Cake', description: 'Uncovered carrot cake. Available in 6-12 inches', price: 9000.00, business: 'Cakelyn', imageUrl: 'https://placehold.co/600x400.png', imageHint: 'carrot cake', stockLevel: 10, sold: 20, saves: 114, rating: 4.5 },
              { id: 'c3', name: 'Chocolate Fudge Cake', description: 'Available in circle and rectangle', price: 50, business: 'Cakelyn', imageUrl: 'https://placehold.co/600x400.png', imageHint: 'chocolate cake', stockLevel: 0, sold: 20, saves: 114, rating: 4.5 },
              { id: 'c4', name: 'Caramel Butterscotch Cake', description: 'Shapes available in circle and rectangle', price: 55, business: 'Cakelyn', imageUrl: 'https://placehold.co/600x400.png', imageHint: 'caramel cake', stockLevel: 10, sold: 20, saves: 114, rating: 4.5 },
            ],
            hours: [
                { day: 'Monday', time: 'Closed' },
                { day: 'Tuesday', time: '10:00 AM - 5:00 PM' },
                { day: 'Wednesday', time: '10:00 AM - 5:00 PM' },
                { day: 'Thursday', time: '10:00 AM - 5:00 PM' },
                { day: 'Friday', time: '10:00 AM - 5:00 PM' },
                { day: 'Saturday', time: '10:00 AM - 2:00 PM' },
                { day: 'Sunday', time: 'Closed' },
            ]
        }
    };
    return businesses[slug] || null;
};


export default function BusinessPageClient({ businessName }: BusinessPageClientProps) {
    const [business, setBusiness] = useState<any>(null);
    const { user } = useAuth();
    const { toast } = useToast();
    const { isEditMode } = useEditMode();
    const isOwner = user?.userType === 'business' && user?.businessSlug === businessName;
    const [status, setStatus] = useState(business?.status);
    const { setOpen, setNewChatTarget } = useChatWidget();
    const [activeTab, setActiveTab] = useState('products');
    const router = useRouter();
    const productsSectionRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const fetchBusiness = async () => {
            const data = await getBusinessData(businessName);
            setBusiness(data);
            setStatus(data?.status || 'closed');
        };
        fetchBusiness();
    }, [businessName]);

    const handleShare = async () => {
        if (navigator.share) {
            try {
                await navigator.share({
                    title: business.name,
                    text: business.description,
                    url: window.location.href,
                });
            } catch (error: any) {
                // Silently ignore abort errors, which are triggered when the user cancels the share dialog.
                if (error.name === 'AbortError') {
                    return;
                }
                console.error('Error sharing:', error);
                toast({
                    title: 'Error',
                    description: 'Could not share the page at this time.',
                    variant: 'destructive',
                });
            }
        } else {
            // Fallback for browsers that don't support the Web Share API
            navigator.clipboard.writeText(window.location.href);
            toast({
                title: 'Link Copied!',
                description: 'The page URL has been copied to your clipboard.',
            });
        }
    };

    if (!business) {
        return (
            <div className="container mx-auto text-center py-20">
                <h1 className="font-headline text-4xl">Business not found</h1>
            </div>
        );
    }

    const handleStatusChange = () => {
        setStatus(status === 'open' ? 'closed' : 'open');
    }

    const handleViewStoreClick = () => {
        setActiveTab('products');
        // Timeout to allow tab content to render before scrolling
        setTimeout(() => {
            productsSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
    };

    const StatusToggle = ({ isMobile = false }: { isMobile?: boolean }) => {
        const isOpen = status === 'open';

        if (isOwner) {
            return (
                <button
                    onClick={handleStatusChange}
                    className={cn(
                        "relative inline-flex items-center h-6 w-[88px] rounded-full transition-colors cursor-pointer",
                        isOpen ? "bg-green-200" : "bg-red-200"
                    )}
                >
                    <span className={cn(
                        "absolute left-1 top-1/2 -translate-y-1/2 h-4 w-4 rounded-full bg-white transition-transform",
                        isOpen && "translate-x-[62px]"
                    )}></span>
                    <span className={cn(
                        "text-xs font-semibold transition-all",
                        isOpen ? "text-green-800 ml-3" : "text-red-800 ml-6"
                    )}>
                        {isOpen ? 'open' : 'closed'}
                    </span>
                </button>
            )
        }

        return (
             <>
                <span className={cn("text-[14.23px] font-inter font-medium capitalize px-2 py-1 rounded-full", status === 'open' ? "bg-[#C5E4D7] text-[#6EA97E]" : "bg-red-100 text-red-600")}>{status}</span>
                <span className="text-[#737D7E] text-[14.23px] font-inter font-light">
                    {status === 'open' ? (business.closingTime ? `closes ${business.closingTime}`: '') : (business.openingTime ? `opens ${business.openingTime}` : '')}
                </span>
                { (business.openingTime || business.closingTime) && <ChevronDown className="w-3 h-3 text-[#737D7E]" />}
            </>
        )
    }

    const ServicesTabContent = () => (
        <div className="container mx-auto px-6 py-8">
             {business.services && business.services.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {business.services.map((service: any) => (
                        <Link key={service.id} href={`/services/${service.id}`}>
                            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                                <CardHeader>
                                    <div className="relative aspect-video">
                                        <Image src={service.imageUrl} alt={service.name} layout="fill" className="rounded-t-lg object-cover" data-ai-hint={service.imageHint}/>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <h3 className="font-bold text-lg">{service.name}</h3>
                                    <p className="text-sm text-muted-foreground mt-1">{service.description}</p>
                                    <p className="font-bold mt-2">from ${service.fromPrice}</p>
                                </CardContent>
                            </Card>
                        </Link>
                    ))}
                </div>
            ) : (
                <div className="text-center py-12 text-muted-foreground">
                    <p>This business does not offer any services at the moment.</p>
                </div>
            )}
        </div>
    );
    
    const PostsTabContent = () => (
        <div className="py-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {mockPosts.filter(p => p.author.toLowerCase().replace(' ', '') === businessName).map(post => (
                    <PostCard key={post.id} post={post} />
                ))}
            </div>
        </div>
    );
    
    const InfoTabContent = () => (
        <div className="grid md:grid-cols-3 gap-8 py-8">
            <div className="md:col-span-2 space-y-8">
                <Card>
                    <CardHeader>
                        <CardTitle>About {business.name}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">{business.description}</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                         <CardTitle>Customer Reviews ({mockReviews.length})</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        {mockReviews.map(review => (
                            <div key={review.id} className="flex items-start gap-4">
                                <Avatar className="h-10 w-10">
                                    <AvatarImage src={review.avatar} alt={review.author} data-ai-hint="customer photo" />
                                    <AvatarFallback>{review.author.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <div className="flex-1">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="font-semibold">{review.author}</p>
                                            <p className="text-xs text-muted-foreground">{review.date}</p>
                                        </div>
                                        <div className="flex items-center">
                                            {Array.from({ length: 5 }).map((_, i) => (
                                                <Star key={i} className={cn("w-4 h-4", i < review.rating ? "text-yellow-400 fill-current" : "text-gray-300")} />
                                            ))}
                                        </div>
                                    </div>
                                    <p className="mt-2 text-muted-foreground">{review.comment}</p>
                                </div>
                            </div>
                        ))}
                    </CardContent>
                </Card>
            </div>
             <div className="space-y-6">
                <Card>
                    <CardHeader><CardTitle>Business Details</CardTitle></CardHeader>
                    <CardContent className="space-y-3">
                        <div className="flex items-start gap-3">
                            <MapPin className="w-5 h-5 text-muted-foreground mt-1 flex-shrink-0"/>
                            <span className="text-sm">{business.address}</span>
                        </div>
                         <div className="flex items-start gap-3">
                            <Phone className="w-5 h-5 text-muted-foreground mt-1 flex-shrink-0"/>
                            <span className="text-sm">{business.phone}</span>
                        </div>
                         <div className="flex items-start gap-3">
                            <Mail className="w-5 h-5 text-muted-foreground mt-1 flex-shrink-0"/>
                            <span className="text-sm">{business.email}</span>
                        </div>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader><CardTitle>Store Hours</CardTitle></CardHeader>
                    <CardContent className="space-y-2">
                        {business.hours.map((h: {day: string, time: string}) => (
                             <div key={h.day} className="flex justify-between items-center text-sm">
                                <span className="text-muted-foreground">{h.day}</span>
                                <span className="font-medium">{h.time}</span>
                            </div>
                        ))}
                    </CardContent>
                </Card>
            </div>
        </div>
    );


    return (
        <>
        <div className="bg-background text-foreground">
            {/* --- Desktop View --- */}
            <div className="hidden md:block">
                <div className="container mx-auto px-6 py-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 items-stretch">
                        <aside className={cn(
                            "md:col-span-1 bg-secondary/50 p-6 rounded-lg flex flex-col relative",
                            isOwner && isEditMode && "marching-ants"
                        )}>
                            <div className="flex flex-col items-center text-center gap-4">
                                <Image src={business.logoUrl} alt={`${business.name} logo`} width={114} height={114} className="rounded-full bg-white outline outline-4 outline-white/50" data-ai-hint={business.logoHint}/>
                                <h1 className="text-[23px] font-bold text-[#737D7E] font-inter">{business.name}</h1>
                                <div className="flex items-center gap-2">
                                    {Array.from({ length: 5 }).map((_, i) => (
                                        <svg key={i} width="19" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M9.18325 0.75L11.5166 6.31667L17.5833 7.00833L12.8 11.1583L14.05 17.25L9.18325 13.925L4.31659 17.25L5.56659 11.1583L0.783252 7.00833L6.84992 6.31667L9.18325 0.75Z" fill={i < Math.floor(business.rating) ? '#DBB90A' : '#E0E0E0'}/>
                                        </svg>
                                    ))}
                                </div>
                            </div>
                            
                            <div className="space-y-3 text-sm mt-4">
                                <div className="flex items-start gap-2">
                                    <MapPin className="w-4 h-4 mt-0.5 text-[#737D7E]" />
                                    <span className="text-[#737D7E] text-[14.23px] font-inter font-medium">{business.address}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Phone className="w-[14.23px] h-[14.23px] text-[#737D7E]" />
                                    <span className="text-[#737D7E] text-[14.23px] font-inter font-medium">{business.phone}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Mail className="w-[18.5px] h-[14.23px] text-[#737D7E]" />
                                    <span className="text-[#737D7E] text-[14.23px] font-inter font-medium">{business.email}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Clock className="w-[17.56px] h-[17.56px] text-[#737D7E]" />
                                    <StatusToggle />
                                </div>
                            </div>
                            
                            <div className="mt-auto pt-4 border-t border-gray-400/60 flex items-center justify-between gap-4">
                                {isOwner ? (
                                    <Button
                                        onClick={handleViewStoreClick}
                                        className="flex-1 bg-primary hover:bg-primary/90 rounded-xl py-2 text-white font-inter font-semibold text-sm"
                                    >
                                        <Store className="w-4 h-4 mr-2" /> View Store
                                    </Button>
                                ) : (
                                    <Button
                                        className="flex-1 bg-primary hover:bg-primary/90 rounded-xl py-2 text-white font-inter font-semibold text-sm"
                                    >
                                        <Heart className="w-4 h-4 mr-2" /> Follow
                                    </Button>
                                )}
                                <Button
                                    onClick={handleShare}
                                    className="flex-1 bg-[#AAB6B6] hover:bg-[#AAB6B6]/90 rounded-xl py-2 text-white font-inter font-semibold text-sm"
                                >
                                    Share <Send className="w-3 h-3 ml-2" />
                                </Button>
                            </div>
                        </aside>
                        
                        <main className="md:col-span-2">
                            <Carousel className={cn(
                                "relative rounded-lg overflow-hidden h-full",
                                isOwner && isEditMode && "marching-ants"
                                )}>
                                <CarouselContent className="ml-0">
                                    {business.carousel.images.map((image:any, index:number) => (
                                        <CarouselItem key={index} className="pl-0">
                                            <div className="relative w-full h-[500px]">
                                                <Image src={image.src} alt={business.carousel.title} layout="fill" className="object-cover" data-ai-hint={image.hint} />
                                                <div className="absolute inset-0 bg-black/50" />
                                            </div>
                                        </CarouselItem>
                                    ))}
                                </CarouselContent>
                                <CarouselPrevious className="pointer-events-auto text-white bg-white/30 hover:bg-white/50 border-none absolute left-4 top-1/2 -translate-y-1/2"/>
                                <CarouselNext className="pointer-events-auto text-white bg-white/30 hover:bg-white/50 border-none absolute right-4 top-1/2 -translate-y-1/2"/>

                                <div className="absolute inset-0 flex flex-col justify-center items-start text-white p-12 pointer-events-none">
                                    <h2 className="text-4xl font-bold font-headline max-w-md leading-tight">{business.carousel.title}</h2>
                                    <p className="mt-4 max-w-md text-sm">{business.carousel.description}</p>
                                </div>
                            </Carousel>
                        </main>
                    </div>
                </div>

                <Tabs defaultValue="products" onValueChange={setActiveTab}>
                    <div className="border-b bg-secondary/30">
                        <div className="container mx-auto px-6">
                            <TabsList className="bg-transparent p-0 h-auto">
                                <TabsTrigger value="products" className="flex items-center gap-2 py-4 border-b-2 rounded-none data-[state=active]:bg-transparent data-[state=active]:text-primary data-[state=active]:border-primary data-[state=inactive]:border-transparent data-[state=inactive]:text-muted-foreground data-[state=inactive]:hover:text-primary">
                                    <LayoutGrid className="w-5 h-5"/>Products
                                </TabsTrigger>
                                <TabsTrigger value="services" className="flex items-center gap-2 py-4 border-b-2 rounded-none data-[state=active]:bg-transparent data-[state=active]:text-primary data-[state=active]:border-primary data-[state=inactive]:border-transparent data-[state=inactive]:text-muted-foreground data-[state=inactive]:hover:text-primary">
                                    <Briefcase className="w-5 h-5"/>Services
                                </TabsTrigger>
                                <TabsTrigger value="posts" className="flex items-center gap-2 py-4 border-b-2 rounded-none data-[state=active]:bg-transparent data-[state=active]:text-primary data-[state=active]:border-primary data-[state=inactive]:border-transparent data-[state=inactive]:text-muted-foreground data-[state=inactive]:hover:text-primary">
                                    <Rss className="w-5 h-5"/>Posts
                                </TabsTrigger>
                                <TabsTrigger value="info" className="flex items-center gap-2 py-4 border-b-2 rounded-none data-[state=active]:bg-transparent data-[state=active]:text-primary data-[state=active]:border-primary data-[state=inactive]:border-transparent data-[state=inactive]:text-muted-foreground data-[state=inactive]:hover:text-primary">
                                    <Info className="w-5 h-5"/>Info
                                </TabsTrigger>
                            </TabsList>
                        </div>
                    </div>

                    <TabsContent value="products" className="container mx-auto px-6 py-8">
                        <div className="flex items-center gap-4 mb-6">
                            <Button variant="ghost" className="p-2 h-auto">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M3 6H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                <path d="M3 12H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                <path d="M3 18H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                </svg>
                            </Button>
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="outline" className="rounded-md border-gray-300 shrink-0">
                                        <BookOpen className="w-4 h-4 mr-2" />
                                        Catalogue <ChevronDown className="w-4 h-4 ml-2" />
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent>
                                    {business.filters.map((filter: string) => (
                                        <DropdownMenuItem key={filter}>{filter}</DropdownMenuItem>
                                    ))}
                                </DropdownMenuContent>
                            </DropdownMenu>
                            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
                                {business.filters.map((filter: string) => (
                                    <Button key={filter} variant="outline" className="rounded-md border-gray-300 shrink-0">{filter}</Button>
                                ))}
                            </div>
                            <div className="flex-grow" />
                            <Button variant="outline">
                                <Filter className="w-4 h-4 mr-2" /> Filter
                            </Button>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                            {business.products.map((product: Product) => (
                                <div key={product.id} className={cn(isOwner && isEditMode && "marching-ants product-card-ants")} onClick={() => isOwner && router.push(`/${businessName}/products/new`)}>
                                    {isOwner ? (
                                        <BusinessProductCard {...product} />
                                    ) : (
                                        <ProductCard {...product} />
                                    )}
                                </div>
                            ))}
                        </div>
                    </TabsContent>
                    <TabsContent value="services" className="container mx-auto px-6 py-8">
                       <ServicesTabContent />
                    </TabsContent>
                    <TabsContent value="posts" className="container mx-auto px-6 py-8">
                       <PostsTabContent />
                    </TabsContent>
                    <TabsContent value="info" className="container mx-auto px-6 py-8">
                        <InfoTabContent />
                    </TabsContent>
                </Tabs>
            </div>

            {/* --- Mobile View --- */}
            <div className="md:hidden overflow-x-hidden">
                <div className="relative h-60 overflow-hidden">
                    <Carousel className={cn("w-full h-full", isOwner && isEditMode && "marching-ants")}>
                        <CarouselContent>
                            {business.carousel.images.map((image:any, index:number) => (
                                <CarouselItem key={index}>
                                    <div className="relative w-full h-60">
                                        <Image src={image.src} alt={business.carousel.title} layout="fill" className="object-cover" data-ai-hint={image.hint} />
                                        <div className="absolute inset-0 bg-black/30" />
                                    </div>
                                </CarouselItem>
                            ))}
                        </CarouselContent>
                        <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
                            {business.carousel.images.map((_:any, i:number) => (
                                <div key={i} className="w-8 h-1 rounded-full bg-white/50" />
                            ))}
                        </div>
                    </Carousel>
                </div>
                <div className="bg-[#E8E8E8] pt-16 pb-4 -mt-12">
                    <div className={cn("bg-card rounded-xl shadow-md mx-4 p-4 relative", isOwner && isEditMode && "marching-ants")}>
                        <div className="absolute -top-10 left-1/2 -translate-x-1/2">
                            <Image 
                                src={business.logoUrl} 
                                alt={`${business.name} logo`} 
                                width={73} 
                                height={73} 
                                className="rounded-full border-4 border-white shadow-lg"
                                data-ai-hint={business.logoHint}
                            />
                        </div>
                        <div className="pt-8 text-center space-y-2">
                             <h1 className="font-poppins text-xl text-[#737D7E] font-bold">{business.name}</h1>
                            <div className="flex items-center justify-center gap-2">
                                {Array.from({ length: 5 }).map((_, i) => (
                                    <Star key={i} className={cn("w-4 h-4", i < Math.floor(business.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300')} />
                                ))}
                                <span className="text-xs text-muted-foreground">({business.reviews} reviews)</span>
                            </div>
                             <div className="flex items-center justify-center gap-2">
                                {isOwner ? (
                                    <StatusToggle isMobile={true} />
                                ) : (
                                    <>
                                        <span className={cn("text-sm font-medium capitalize px-2 py-0.5 rounded-full", status === 'open' ? 'text-green-800 bg-green-100' : 'text-red-800 bg-red-100')}>{status}</span>
                                        <span className="font-inter text-sm text-muted-foreground">
                                            {status === 'open' ? `Closes ${business.closingTime}` : `Opens ${business.openingTime}`}
                                        </span>
                                        <ChevronDown className="w-3 h-3 ml-auto text-muted-foreground" />
                                    </>
                                )}
                            </div>
                        </div>

                        <div className="flex gap-4 mt-4">
                            <div className="flex-1">
                                {isOwner ? (
                                    <Button
                                        size="sm"
                                        className="bg-[#36D4D3] hover:bg-[#36D4D3]/90 text-white rounded-2xl text-[10px] h-auto px-4 py-1.5 w-full"
                                        onClick={handleViewStoreClick}
                                    >
                                        <Store className="w-2.5 h-2.5 mr-1" /> View Store
                                    </Button>
                                ) : (
                                    <Button
                                        size="sm"
                                        className="bg-[#36D4D3] hover:bg-[#36D4D3]/90 text-white rounded-2xl text-[10px] h-auto px-4 py-1.5 w-full"
                                    >
                                        <Heart className="w-2.5 h-2.5 mr-1" /> Follow
                                    </Button>
                                )}
                            </div>
                            <div className="flex-1">
                                <Button onClick={handleShare} size="sm" className="bg-[#DCFFFF] hover:bg-[#DCFFFF]/90 text-[#36D4D3] rounded-2xl text-[10px] h-auto px-4 py-1.5 w-full border border-white">
                                    <Send className="w-2 h-2 mr-1" /> Share
                                </Button>
                            </div>
                        </div>

                        <div className="mt-4 space-y-2 text-xs text-[#737D7E]">
                            <div className="flex items-start gap-2">
                                <MapPin className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" />
                                <span className="font-inter">{business.address}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Phone className="w-3.5 h-3.5" />
                                <span className="font-inter font-medium">{business.phone}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Mail className="w-3.5 h-3.5" />
                                <span className="font-inter font-medium">{business.email}</span>
                            </div>
                        </div>
                    </div>
                </div>

                <Tabs defaultValue="products" onValueChange={setActiveTab} value={activeTab}>
                    <div className="border-y bg-background" ref={productsSectionRef}>
                        <div className="container mx-auto px-4">
                            <TabsList className="bg-transparent p-0 w-full justify-between">
                                <TabsTrigger value="products" className="flex items-center gap-2 py-3 border-b-2 rounded-none data-[state=active]:bg-transparent data-[state=active]:text-primary data-[state=active]:border-primary data-[state=inactive]:border-transparent data-[state=inactive]:text-muted-foreground data-[state=inactive]:hover:text-primary">
                                    <LayoutGrid className="w-5 h-5"/>Products
                                </TabsTrigger>
                                <TabsTrigger value="services" className="flex items-center gap-2 py-3 border-b-2 rounded-none data-[state=active]:bg-transparent data-[state=active]:text-primary data-[state=active]:border-primary data-[state=inactive]:border-transparent data-[state=inactive]:text-muted-foreground data-[state=inactive]:hover:text-primary">
                                    <Briefcase className="w-5 h-5"/>Services
                                </TabsTrigger>
                                <TabsTrigger value="posts" className="flex items-center gap-2 py-3 border-b-2 rounded-none data-[state=active]:bg-transparent data-[state=active]:text-primary data-[state=active]:border-primary data-[state=inactive]:border-transparent data-[state=inactive]:text-muted-foreground data-[state=inactive]:hover:text-primary">
                                    <Rss className="w-5 h-5"/>Posts
                                </TabsTrigger>
                                <TabsTrigger value="info" className="flex items-center gap-2 py-3 border-b-2 rounded-none data-[state=active]:bg-transparent data-[state=active]:text-primary data-[state=active]:border-primary data-[state=inactive]:border-transparent data-[state=inactive]:text-muted-foreground data-[state=inactive]:hover:text-primary">
                                    <Info className="w-5 h-5"/>
                                </TabsTrigger>
                            </TabsList>
                        </div>
                    </div>

                    <TabsContent value="products" className="container mx-auto px-4 py-6">
                        <div className="flex items-center gap-2 mb-6">
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="outline" className="rounded-md border-gray-300 shrink-0">
                                        <BookOpen className="w-4 h-4 mr-2" />
                                        Catalogue <ChevronDown className="w-4 h-4 ml-2" />
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent>
                                    {business.filters.map((filter: string) => (
                                        <DropdownMenuItem key={filter}>{filter}</DropdownMenuItem>
                                    ))}
                                </DropdownMenuContent>
                            </DropdownMenu>
                            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
                                {business.filters.map((filter: string, index: number) => (
                                    <Button key={filter} variant="outline" className="rounded-md border-gray-300 shrink-0">{filter}</Button>
                                ))}
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            {business.products.map((product: Product) => (
                               <div key={product.id} className={cn(isOwner && isEditMode && "marching-ants product-card-ants")} onClick={() => isOwner && router.push(`/${businessName}/products/new`)}>
                                    {isOwner ? (
                                        <BusinessProductCard {...product} />
                                    ) : (
                                        <ProductCard {...product} />
                                    )}
                                </div>
                            ))}
                        </div>
                    </TabsContent>
                    <TabsContent value="services" className="container mx-auto px-4 py-6">
                       <ServicesTabContent />
                    </TabsContent>
                    <TabsContent value="posts" className="container mx-auto px-4 py-6">
                       <PostsTabContent />
                    </TabsContent>
                    <TabsContent value="info" className="container mx-auto px-4 py-6">
                        <InfoTabContent />
                    </TabsContent>
                </Tabs>

            </div>
        </div>
        <ChatWidget 
            variant={isOwner ? 'ai' : 'customer'} 
            tooltipMessage={isOwner ? 'Hi, what would you like to do?' : `Hi, 👋 I am ${business.name}. I'm happy to assist you`}
            businessName={business.name}
            businessLogo={business.logoUrl}
        />
        </>
    );
}

    

    
    


