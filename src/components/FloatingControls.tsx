
"use client"
import * as React from "react";
import { Button } from "@/components/ui/button";
import { Home, MoreHorizontal, PenSquare, MessageCircle, Search, Filter, Briefcase, FileText, Plus, Heart, X, User, PieChart, Bell, Wrench, Annoyed, Store, Building, ImagePlus, PackagePlus, ConciergeBell, FilePenLine, Megaphone, Ticket, PlusCircle, LayoutGrid, Video, BookOpen, Check, ListVideo } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter, useParams } from "next/navigation";
import { cn } from "@/lib/utils";
import { DepartmentsMenu } from "./DepartmentsMenu";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuCheckboxItem, DropdownMenuLabel, DropdownMenuSeparator } from "@/components/ui/dropdown-menu";
import { useAuth } from "@/hooks/use-auth";
import { useAppHeader } from "@/hooks/use-app-header";
import { Badge } from "./ui/badge";
import { Switch } from "./ui/switch";
import { Label } from "./ui/label";
import { useEditMode } from "@/hooks/use-edit-mode";
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle, DrawerDescription, DrawerTrigger } from "@/components/ui/drawer";
import { useIsMobile } from "@/hooks/use-mobile";
import Image from "next/image";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ProductCard } from "@/components/ProductCard";
import { BusinessCard } from "@/components/BusinessCard";
import { HubCard } from "@/components/HubCard";
import { Dialog, DialogContent, DialogHeader as DialogHeaderPrimitive, DialogTitle as DialogTitlePrimitive, DialogDescription as DialogDescriptionPrimitive } from "@/components/ui/dialog";
import { LoginForm } from "./LoginForm";
import { useSearch } from "@/hooks/use-search";


const DepartmentsIcon = () => (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M7 20V4" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M12 20V10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M17 20V14" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);

const HomeMenuIcon = () => (
    <svg width="4" height="14" viewBox="0 0 4 14" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="2" cy="2" r="1.5" fill="currentColor"/>
        <circle cx="2" cy="7" r="1.5" fill="currentColor"/>
        <circle cx="2" cy="12" r="1.5" fill="currentColor"/>
    </svg>
);

const FavoritesSheetContent = () => {
    const savedItems = [
        {
          id: '1',
          name: 'Handcrafted Ceramic Mug',
          description: 'A beautifully crafted mug for your morning coffee.',
          price: 25,
          business: 'ClayWorks',
          imageUrl: 'https://placehold.co/600x400.png',
          imageHint: 'ceramic mug'
        },
        {
          id: '3',
          name: 'Vintage Leather Journal',
          description: 'The perfect companion for your thoughts and ideas.',
          price: 45,
          business: 'Paper & Quill',
          imageUrl: 'https://placehold.co/600x400.png',
          imageHint: 'leather journal'
        },
      ];
    
      const followedBusinesses = [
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
      ];
    
      const followedHubs = [
          {
                name: "Naija Business Hub",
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
      ];

    return (
        <div className="h-full overflow-y-auto">
            <div className="p-4 space-y-4">
                <Tabs defaultValue="saved-items" className="w-full">
                    <TabsList className="grid w-full grid-cols-2">
                        <TabsTrigger value="saved-items">Saved Items</TabsTrigger>
                        <TabsTrigger value="followed-accounts">Followed</TabsTrigger>
                    </TabsList>
                    <TabsContent value="saved-items" className="mt-6">
                        {savedItems.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {savedItems.map((item: any) => (
                                    <ProductCard key={item.id} {...item} />
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-20">
                                <p className="text-muted-foreground">You haven't saved any items yet.</p>
                            </div>
                        )}
                    </TabsContent>
                    <TabsContent value="followed-accounts" className="mt-6">
                        <div>
                            <h2 className="text-xl font-bold mb-4 font-headline">Businesses</h2>
                            {followedBusinesses.length > 0 ? (
                                <div className="grid grid-cols-1 gap-8">
                                    {followedBusinesses.map((business: any) => (
                                        <BusinessCard key={business.slug} {...business} />
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-10">
                                    <p className="text-muted-foreground">You are not following any businesses yet.</p>
                                </div>
                            )}
                        </div>
                        <div className="mt-12">
                            <h2 className="text-xl font-bold mb-4 font-headline">Trade Hubs</h2>
                            {followedHubs.length > 0 ? (
                                <div className="grid grid-cols-1 gap-6">
                                    {followedHubs.map((hub: any) => (
                                        <HubCard key={hub.name} {...hub} />
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-10">
                                    <p className="text-muted-foreground">You have not joined any trade hubs yet.</p>
                                </div>
                            )}
                        </div>
                    </TabsContent>
                </Tabs>
            </div>
        </div>
    )
}

const CatalogueSheetContent = () => {
    const categories = ['Red velvet', 'Vanilla', 'Cupcakes', 'Butterscotch', 'Wedding cakes'];
    return (
        <div className="p-4">
            <DrawerHeader className="text-left mb-4">
                <DrawerTitle>Catalogue</DrawerTitle>
            </DrawerHeader>
            <div className="flex flex-col space-y-2">
                {categories.map(category => (
                    <Button key={category} variant="ghost" className="justify-start text-base">
                        {category}
                    </Button>
                ))}
            </div>
        </div>
    )
}


export function FloatingControls({ businessName }: { businessName?: string }) {
    const pathname = usePathname();
    const router = useRouter();
    const { isLoggedIn, user, businessUser, personalUser, activeProfile, switchProfile } = useAuth();
    const { setIsSearchOpen } = useSearch();
    const { isEditMode, setIsEditMode } = useEditMode();
    const [isPosMode, setIsPosMode] = React.useState(false);
    const [isMobileAddNewSheetOpen, setIsMobileAddNewSheetOpen] = React.useState(false);
    const [isFavoritesSheetOpen, setIsFavoritesSheetOpen] = React.useState(false);
    const [isCatalogueSheetOpen, setIsCatalogueSheetOpen] = React.useState(false);
    const isMobile = useIsMobile();
    const portalContainerRef = React.useRef<HTMLDivElement>(null);
    const [isLoginOverlayOpen, setIsLoginOverlayOpen] = React.useState(false);
    const [isHomeMenuOpen, setIsHomeMenuOpen] = React.useState(false);
    const lastTap = React.useRef(0);
    
    const isBusinessPage = !!businessName;
    
    const currentNavType = activeProfile || 'default';
    
    const isOwnBusinessPage = activeProfile === 'business' && businessName === businessUser?.businessSlug;
    const isDashboardPage = pathname.startsWith('/dashboard');
    const isOwnProfilePage = activeProfile === 'personal' && pathname === '/profile';

    if (isMobile && pathname.startsWith('/products/')) {
        return null;
    }
    
    if(!isMobile && isDashboardPage) {
        return null;
    }


    const AddNewMenuContent = ({ isDropdown = false }: { isDropdown?: boolean }) => {
        const { user, activeProfile } = useAuth();
        const isMobile = useIsMobile();
    
        const handleItemClick = () => {
            if (isMobile) {
                setIsMobileAddNewSheetOpen(false);
            }
        };
    
        const menuItems =
        activeProfile === "personal"
          ? [
              { href: `/profile/new-listing`, label: "New Listing", icon: ImagePlus },
              { href: `#`, label: "Review", icon: FilePenLine },
            ]
          : [
              { href: `/${user?.businessSlug}/products/new`, label: "New Product", icon: PackagePlus },
              { href: `/${user?.businessSlug}/services/new`, label: "New Service", icon: ConciergeBell },
              { href: `/${user?.businessSlug}/posts/new`, label: "New Post", icon: FilePenLine },
              { href: "#", label: "Create an Ad", icon: Megaphone },
              { href: `/${user?.businessSlug}/coupons/new`, label: "Coupon", icon: Ticket },
              { href: "#", label: "Order", icon: PlusCircle },
            ];

        if (isDropdown) {
             return (
                <div className="grid grid-cols-2 gap-2 p-4 max-w-sm">
                     {activeProfile !== 'personal' && (
                        <Button asChild variant="outline" className="h-24 flex-col gap-2 text-base font-normal col-span-2 border-dashed" onClick={handleItemClick}>
                            <Link href="/dashboard?view=settings/store"><ImagePlus className="w-8 h-8"/> Add Banner</Link>
                        </Button>
                     )}
                    {menuItems.map(item => (
                        <Button key={item.label} asChild variant="outline" className="h-24 flex-col gap-2 text-base font-normal" onClick={handleItemClick}>
                            <Link href={item.href}><item.icon /> {item.label}</Link>
                        </Button>
                    ))}
                </div>
            );
        }
    
        return (
            <div>
                 <DrawerHeader className="p-4 border-b text-left">
                    <DrawerTitle>Add New</DrawerTitle>
                    <DrawerDescription>Create a new item.</DrawerDescription>
                </DrawerHeader>
                <div className="grid grid-cols-2 gap-4 p-4">
                    {activeProfile !== 'personal' && (
                         <Button asChild variant="outline" className="h-24 flex-col gap-2 text-base font-normal col-span-2 border-dashed" onClick={handleItemClick}>
                            <Link href="/dashboard?view=settings/store"><ImagePlus className="w-8 h-8"/> Add Banner</Link>
                        </Button>
                    )}
                    {menuItems.map(item => (
                        <Button key={item.label} asChild variant="outline" className="h-24 flex-col gap-2 text-base font-normal" onClick={handleItemClick}>
                            <Link href={item.href}><item.icon /> {item.label}</Link>
                        </Button>
                    ))}
                </div>
            </div>
        );
    };

    const AddNewMenu = () => {
        const handleOpenChange = (open: boolean) => {
            setIsMobileAddNewSheetOpen(open);
        };
    
        return (
            <Drawer open={isMobileAddNewSheetOpen} onOpenChange={handleOpenChange}>
                <DrawerTrigger asChild>
                     <button 
                        className={cn(
                            "flex flex-col items-center justify-center gap-1 w-20 h-full transition-colors duration-300",
                            isMobileAddNewSheetOpen ? "bg-gray-800 text-white" : "text-[#737D7E]"
                        )}
                    >
                        {isMobileAddNewSheetOpen ? <X className="w-7 h-7" /> : <Plus className="w-7 h-7" />}
                        <span className="text-xs font-medium">Add New</span>
                    </button>
                </DrawerTrigger>
                <DrawerContent 
                    className="h-auto p-0 z-[60]"
                >
                    <AddNewMenuContent />
                </DrawerContent>
            </Drawer>
        );
    };


    const handleSwitchProfile = (e: React.MouseEvent, profile: 'personal' | 'business') => {
        e.preventDefault();
        
        if (profile === 'personal' && !personalUser) {
            setIsLoginOverlayOpen(true);
            setIsHomeMenuOpen(false);
            return;
        }
        if (profile === 'business' && !businessUser) {
            setIsLoginOverlayOpen(true);
            setIsHomeMenuOpen(false);
            return;
        }

        switchProfile(profile);
        setIsHomeMenuOpen(false);
        if (profile === 'business') {
            router.push(`/${businessUser?.businessSlug}`);
        } else {
            router.push('/profile');
        }
    }
    
    const handleHomeButtonTap = () => {
        const now = Date.now();
        if (now - lastTap.current < 300) { // 300ms for double tap
            router.push('/discover');
            setIsHomeMenuOpen(false);
        }
        lastTap.current = now;
    };
    
    const renderMobileNav = () => {
        if (!isLoggedIn) {
             return (
                <div className="fixed bottom-0 left-0 right-0 h-[60px] bg-background/95 backdrop-blur-sm border-t shadow-[0px_-2px_10px_rgba(0,0,0,0.05)] lg:hidden pointer-events-auto">
                    <div className="flex justify-around items-center h-full">
                        {/* Home Menu */}
                        <DropdownMenu open={isHomeMenuOpen} onOpenChange={setIsHomeMenuOpen}>
                            <DropdownMenuTrigger asChild>
                                <button className={cn("flex items-center justify-center gap-2 h-full px-2", 'text-primary')} onClick={handleHomeButtonTap}>
                                    <div className="flex flex-col items-center gap-1">
                                        <Home className="w-7 h-7" />
                                        <span className="text-xs font-medium">Home</span>
                                    </div>
                                    <HomeMenuIcon />
                                </button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent side="top" align="center" className="mb-2 w-[calc(100vw-2rem)] max-w-sm bg-neutral-100/95 backdrop-blur-sm text-neutral-600 border-neutral-300 rounded-xl z-[60]">
                                <div className="flex justify-around items-center p-2 gap-2">
                                    <DropdownMenuItem asChild>
                                        <Link href="/discover" className="flex flex-col items-center gap-1 p-2 rounded-md hover:bg-neutral-200/80 w-full focus:bg-neutral-200/80 focus:text-neutral-700 h-20 justify-center text-center">
                                            <Home className="w-7 h-7" />
                                            <span className="text-sm">Home</span>
                                        </Link>
                                    </DropdownMenuItem>
                                    <div className="w-px bg-neutral-300 h-16" />
                                    <DropdownMenuItem onSelect={(e) => handleSwitchProfile(e, 'personal')} className="flex flex-col items-center gap-1 p-2 rounded-md hover:bg-neutral-200/80 w-full focus:bg-neutral-200/80 focus:text-neutral-700 h-20 justify-center text-center cursor-pointer">
                                        <User className="w-7 h-7" />
                                        <span className="text-sm">Personal</span>
                                    </DropdownMenuItem>
                                    <div className="w-px bg-neutral-300 h-16" />
                                    <DropdownMenuItem onSelect={(e) => handleSwitchProfile(e, 'business')} className="flex flex-col items-center gap-1 p-2 rounded-md hover:bg-neutral-200/80 w-full focus:bg-neutral-200/80 focus:text-neutral-700 h-20 justify-center text-center cursor-pointer">
                                        <Building className="w-7 h-7" />
                                        <span className="text-sm">Business</span>
                                    </DropdownMenuItem>
                                </div>
                            </DropdownMenuContent>
                        </DropdownMenu>

                        {/* Departments */}
                        <DepartmentsMenu trigger={
                            <button className="flex flex-col items-center justify-center gap-1 w-20 h-full text-[#737D7E]">
                                <DepartmentsIcon />
                                <span className="text-xs font-medium">Departments</span>
                            </button>
                        }/>

                        {/* Search */}
                        <button onClick={() => setIsSearchOpen(true)} className={cn("flex flex-col items-center justify-center gap-1 w-20 h-full text-[#737D7E]")}>
                            <Search className="w-7 h-7" />
                            <span className="text-xs font-medium">Search</span>
                        </button>
                        
                        {/* Filter */}
                         <button className="flex flex-col items-center justify-center gap-1 w-20 h-full text-[#737D7E]">
                            <Filter className="w-7 h-7" />
                            <span className="text-xs font-medium">Filter</span>
                        </button>
                        
                        {/* Favorites */}
                        <button onClick={() => setIsFavoritesSheetOpen(true)} className="flex flex-col items-center justify-center gap-1 w-20 h-full text-[#737D7E]">
                            <Heart className="w-7 h-7" />
                            <span className="text-xs font-medium">Favorites</span>
                        </button>
                    </div>
                </div>
             )
        }

        if (activeProfile === 'business') {
             return (
                <div className="fixed bottom-0 left-0 right-0 h-[60px] bg-background/95 backdrop-blur-sm border-t shadow-[0px_-2px_10px_rgba(0,0,0,0.05)] lg:hidden pointer-events-auto">
                    <div className="flex justify-around items-center h-full">
                        {/* Home Menu */}
                        <DropdownMenu open={isHomeMenuOpen} onOpenChange={setIsHomeMenuOpen}>
                            <DropdownMenuTrigger asChild>
                                <button className={cn("flex items-center justify-center gap-2 h-full px-2", 'text-primary')} onClick={handleHomeButtonTap}>
                                    <div className="flex flex-col items-center gap-1">
                                        <Home className="w-7 h-7" />
                                        <span className="text-xs font-medium">Home</span>
                                    </div>
                                    <HomeMenuIcon />
                                </button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent side="top" align="center" className="mb-2 w-[calc(100vw-2rem)] max-w-sm bg-neutral-100/95 backdrop-blur-sm text-neutral-600 border-neutral-300 rounded-xl z-[60]">
                                <div className="flex justify-around items-center p-2 gap-2">
                                    <DropdownMenuItem asChild>
                                        <Link href="/discover" className="flex flex-col items-center gap-1 p-2 rounded-md hover:bg-neutral-200/80 w-full focus:bg-neutral-200/80 focus:text-neutral-700 h-20 justify-center text-center">
                                            <Home className="w-7 h-7" />
                                            <span className="text-sm">Home</span>
                                        </Link>
                                    </DropdownMenuItem>
                                    <div className="w-px bg-neutral-300 h-16" />
                                    <DropdownMenuItem onSelect={(e) => handleSwitchProfile(e, 'personal')} className={cn("flex flex-col items-center gap-1 p-2 rounded-md hover:bg-neutral-200/80 w-full focus:bg-neutral-200/80 focus:text-neutral-700 h-20 justify-center text-center cursor-pointer", activeProfile === 'personal' && 'bg-primary/10 text-primary')}>
                                        <User className="w-7 h-7" />
                                        <span className="text-sm">Personal</span>
                                        {activeProfile === 'personal' && <Check className="absolute top-2 right-2 w-4 h-4 text-primary" />}
                                    </DropdownMenuItem>
                                    <div className="w-px bg-neutral-300 h-16" />
                                    <DropdownMenuItem onSelect={(e) => handleSwitchProfile(e, 'business')} className={cn("flex flex-col items-center gap-1 p-2 rounded-md hover:bg-neutral-200/80 w-full focus:bg-neutral-200/80 focus:text-neutral-700 h-20 justify-center text-center cursor-pointer", activeProfile === 'business' && 'bg-primary/10 text-primary')}>
                                        <Building className="w-7 h-7" />
                                        <span className="text-sm">Business</span>
                                        {activeProfile === 'business' && <Check className="absolute top-2 right-2 w-4 h-4 text-primary" />}
                                    </DropdownMenuItem>
                                </div>
                            </DropdownMenuContent>
                        </DropdownMenu>

                         <Link href={pathname.startsWith('/dashboard') ? `/${user?.businessSlug}` : '/dashboard'} className={cn(
                            "flex flex-col items-center justify-center gap-1 w-20 h-full",
                            pathname.startsWith('/dashboard') ? "text-white bg-red-600" : "text-[#737D7E]"
                         )}>
                            {pathname.startsWith('/dashboard') ? <X className="w-7 h-7" /> : <PieChart className="w-7 h-7" />}
                            <span className="text-xs font-medium">{pathname.startsWith('/dashboard') ? 'Close' : 'Dashboard'}</span>
                         </Link>
                         <AddNewMenu />
                         <button onClick={() => setIsSearchOpen(true)} className={cn("flex flex-col items-center justify-center gap-1 w-20 h-full text-[#737D7E]")}>
                            <Search className="w-7 h-7" />
                            <span className="text-xs font-medium">Search</span>
                        </button>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <button className="flex flex-col items-center justify-center gap-1 w-20 h-full text-[#737D7E]">
                                    <Wrench className="w-7 h-7" />
                                    <span className="text-xs font-medium">Tools</span>
                                </button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent side="top" align="center" className="mb-2 p-4 z-[60]">
                                <div className="flex items-center justify-around gap-4">
                                    <div className="flex flex-col items-center gap-2">
                                        <Switch id="edit-mode-mobile" checked={isEditMode} onCheckedChange={setIsEditMode} />
                                        <Label htmlFor="edit-mode-mobile" className="text-xs">Edit</Label>
                                    </div>
                                    <DropdownMenuSeparator orientation="vertical" className="h-6" />
                                    <div className="flex flex-col items-center gap-2">
                                        <Switch id="pos-mode-mobile" checked={isPosMode} onCheckedChange={setIsPosMode} />
                                        <Label htmlFor="pos-mode-mobile" className="text-xs">POS</Label>
                                    </div>
                                </div>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                </div>
            )
        }

        // Default/Personal View or Public Business View
        return (
            <div className="fixed bottom-0 left-0 right-0 h-[60px] bg-background/95 backdrop-blur-sm border-t shadow-[0px_-2px_10px_rgba(0,0,0,0.05)] lg:hidden pointer-events-auto">
                <div className="flex justify-around items-center h-full">
                    {/* Home Menu */}
                    <DropdownMenu open={isHomeMenuOpen} onOpenChange={setIsHomeMenuOpen}>
                        <DropdownMenuTrigger asChild>
                            <button className={cn("flex items-center justify-center gap-2 h-full px-2", 'text-primary')} onClick={handleHomeButtonTap}>
                                <div className="flex flex-col items-center gap-1">
                                    <Home className="w-7 h-7" />
                                    <span className="text-xs font-medium">Home</span>
                                </div>
                                <HomeMenuIcon />
                            </button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent side="top" align="center" className="mb-2 w-[calc(100vw-2rem)] max-w-sm bg-neutral-100/95 backdrop-blur-sm text-neutral-600 border-neutral-300 rounded-xl z-[60]">
                            <div className="flex justify-around items-center p-2 gap-2">
                                <DropdownMenuItem asChild>
                                    <Link href="/discover" className="flex flex-col items-center gap-1 p-2 rounded-md hover:bg-neutral-200/80 w-full focus:bg-neutral-200/80 focus:text-neutral-700 h-20 justify-center text-center">
                                        <Home className="w-7 h-7" />
                                        <span className="text-sm">Home</span>
                                    </Link>
                                </DropdownMenuItem>
                                <div className="w-px bg-neutral-300 h-16" />
                                <DropdownMenuItem onSelect={(e) => handleSwitchProfile(e, 'personal')} className={cn("flex flex-col items-center gap-1 p-2 rounded-md hover:bg-neutral-200/80 w-full focus:bg-neutral-200/80 focus:text-neutral-700 h-20 justify-center text-center cursor-pointer", activeProfile === 'personal' && 'bg-primary/10 text-primary')}>
                                    <User className="w-7 h-7" />
                                    <span className="text-sm">Personal</span>
                                    {activeProfile === 'personal' && <Check className="absolute top-2 right-2 w-4 h-4 text-primary" />}
                                </DropdownMenuItem>
                                <div className="w-px bg-neutral-300 h-16" />
                                <DropdownMenuItem onSelect={(e) => handleSwitchProfile(e, 'business')} className={cn("flex flex-col items-center gap-1 p-2 rounded-md hover:bg-neutral-200/80 w-full focus:bg-neutral-200/80 focus:text-neutral-700 h-20 justify-center text-center cursor-pointer", activeProfile === 'business' && 'bg-primary/10 text-primary')}>
                                    <Building className="w-7 h-7" />
                                    <span className="text-sm">Business</span>
                                    {activeProfile === 'business' && <Check className="absolute top-2 right-2 w-4 h-4 text-primary" />}
                                </DropdownMenuItem>
                            </div>
                        </DropdownMenuContent>
                    </DropdownMenu>

                    {/* Search */}
                    <button onClick={() => setIsSearchOpen(true)} className={cn("flex flex-col items-center justify-center gap-1 w-20 h-full text-[#737D7E]")}>
                        <Search className="w-7 h-7" />
                        <span className="text-xs font-medium">Search</span>
                    </button>
                    
                    {/* Add New */}
                    <AddNewMenu />
                   
                    {/* Filter */}
                     <button className="flex flex-col items-center justify-center gap-1 w-20 h-full text-[#737D7E]">
                        <Filter className="w-7 h-7" />
                        <span className="text-xs font-medium">Filter</span>
                    </button>
                    
                    {/* Favorites */}
                    <button onClick={() => setIsFavoritesSheetOpen(true)} className="flex flex-col items-center justify-center gap-1 w-20 h-full text-[#737D7E]">
                        <Heart className="w-7 h-7" />
                        <span className="text-xs font-medium">Favorites</span>
                    </button>
                </div>
            </div>
        );
    };
    
    const renderDesktopNav = () => {
         const homeDropdownItems = [
            { href: "/discover", label: "Home", icon: <Home className="w-4 h-4" /> },
            { href: "/profile", label: "Personal Account", icon: <User className="w-4 h-4" />, action: (e: React.MouseEvent) => handleSwitchProfile(e, 'personal'), active: activeProfile === 'personal' },
            { href: user?.businessSlug ? `/${user.businessSlug}` : "#", label: "Business Account", icon: <Store className="w-4 h-4" />, action: (e: React.MouseEvent) => handleSwitchProfile(e, 'business'), active: activeProfile === 'business'},
        ]

        if (activeProfile === 'business') {
            return (
                 <div className="hidden lg:flex flex-col gap-4 fixed top-1/2 -translate-y-1/2 right-4 pointer-events-auto">
                     {/* Home & Profile Switcher */}
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <div className="flex flex-col items-center justify-center gap-1 text-primary group cursor-pointer">
                                 <div className="relative">
                                    <Button size="icon" className={cn("rounded-full h-14 w-14 shadow-lg group-hover:bg-accent bg-background text-primary")}>
                                        <Home className="w-8 h-8" />
                                    </Button>
                                    <div className="absolute top-1/2 -right-2 -translate-y-1/2">
                                        <HomeMenuIcon />
                                    </div>
                                 </div>
                                <span className="text-xs font-medium mt-1">Home</span>
                            </div>
                        </DropdownMenuTrigger>
                         <DropdownMenuContent side="left" align="center" className="w-56 p-2 z-[60]">
                            {homeDropdownItems.map(item => (
                                <DropdownMenuItem key={item.label} asChild>
                                    <Link href={item.href} onClick={item.action} className={cn("flex items-center gap-2", item.active && "bg-accent")}>
                                        {item.icon}
                                        <span>{item.label}</span>
                                        {item.active && <Check className="w-4 h-4 ml-auto" />}
                                    </Link>
                                </DropdownMenuItem>
                            ))}
                        </DropdownMenuContent>
                    </DropdownMenu>

                     <Link href="/dashboard" className="flex flex-col items-center justify-center gap-1 text-foreground group">
                        <Button size="icon" className={cn("rounded-full h-14 w-14 shadow-lg group-hover:bg-accent", "bg-background text-foreground", pathname.startsWith('/dashboard') && "bg-primary/10 text-primary")}>
                            <PieChart className="w-8 h-8" />
                        </Button>
                        <span className="text-xs font-medium mt-1">Dashboard</span>
                    </Link>
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <div className="flex flex-col items-center justify-center gap-1 text-foreground group cursor-pointer">
                                <Button size="icon" className="rounded-full h-14 w-14 shadow-lg bg-primary hover:bg-primary/90 text-primary-foreground group-hover:bg-primary/90">
                                    <Plus className="w-8 h-8" />
                                </Button>
                                <span className="text-xs font-medium mt-1">Add New</span>
                            </div>
                        </DropdownMenuTrigger>
                         <DropdownMenuContent side="left" align="center" className="w-auto p-0 z-[60] rounded-xl overflow-hidden">
                            <AddNewMenuContent isDropdown/>
                        </DropdownMenuContent>
                    </DropdownMenu>
                     <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <div className="flex flex-col items-center justify-center gap-1 text-foreground group cursor-pointer">
                                <Button size="icon" className="rounded-full h-14 w-14 shadow-lg group-hover:bg-accent bg-background text-foreground">
                                    <Wrench className="w-8 h-8" />
                                </Button>
                                <span className="text-xs font-medium mt-1">Tools</span>
                            </div>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent side="left" align="center" className="w-56 p-2 z-[60]">
                             <div className="flex items-center justify-between p-2">
                                <Label htmlFor="edit-mode-desktop" className="font-normal">Edit Mode</Label>
                                <Switch id="edit-mode-desktop" checked={isEditMode} onCheckedChange={setIsEditMode} />
                            </div>
                             <div className="flex items-center justify-between p-2">
                                <Label htmlFor="pos-mode-desktop" className="font-normal">POS Mode</Label>
                                <Switch id="pos-mode-desktop" checked={isPosMode} onCheckedChange={setIsPosMode} />
                            </div>
                        </DropdownMenuContent>
                    </DropdownMenu>
                 </div>
            )
        }
        
        if (isBusinessPage && !isOwnBusinessPage) {
            return (
                <div className="hidden lg:flex flex-col gap-4 fixed top-1/2 -translate-y-1/2 right-4 pointer-events-auto">
                    <Drawer open={isCatalogueSheetOpen} onOpenChange={setIsCatalogueSheetOpen}>
                        <DrawerTrigger asChild>
                             <div className="flex flex-col items-center justify-center gap-1 text-primary group cursor-pointer">
                                <div className="relative">
                                    <Button size="icon" className="rounded-full h-14 w-14 shadow-lg group-hover:bg-primary/90 bg-primary text-primary-foreground">
                                        <BookOpen className="w-8 h-8" />
                                    </Button>
                                </div>
                                <span className="text-xs font-medium mt-1">Catalogue</span>
                            </div>
                        </DrawerTrigger>
                        <DrawerContent className="h-auto p-0 flex flex-col z-[60] rounded-t-2xl">
                             <CatalogueSheetContent />
                        </DrawerContent>
                    </Drawer>
                    <Drawer open={isFavoritesSheetOpen} onOpenChange={setIsFavoritesSheetOpen}>
                        <DrawerTrigger asChild>
                            <div className="flex flex-col items-center justify-center gap-1 text-foreground group cursor-pointer">
                                <Button size="icon" className="rounded-full h-14 w-14 shadow-lg group-hover:bg-accent bg-background text-foreground">
                                    <Heart className="w-8 h-8" />
                                </Button>
                                <span className="text-xs font-medium mt-1">Favorites</span>
                            </div>
                        </DrawerTrigger>
                        <DrawerContent side="right" className="w-[500px] h-full p-0 flex flex-col z-[60] rounded-none">
                            <DrawerHeader className="p-4 border-b">
                                 <DrawerTitle>Favorites</DrawerTitle>
                            </DrawerHeader>
                            <FavoritesSheetContent />
                        </DrawerContent>
                    </Drawer>
                </div>
            )
        }

        // Default/Personal View
        return (
            <div className="hidden lg:flex flex-col gap-4 fixed top-1/2 -translate-y-1/2 right-4 pointer-events-auto">
                {/* Home & Profile Switcher */}
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <div className="flex flex-col items-center justify-center gap-1 text-primary group cursor-pointer">
                                <div className="relative">
                                <Button size="icon" className={cn("rounded-full h-14 w-14 shadow-lg group-hover:bg-accent bg-background text-primary")}>
                                    <Home className="w-8 h-8" />
                                </Button>
                                <div className="absolute top-1/2 -right-2 -translate-y-1/2">
                                    <HomeMenuIcon />
                                </div>
                                </div>
                            <span className="text-xs font-medium mt-1">Home</span>
                        </div>
                    </DropdownMenuTrigger>
                        <DropdownMenuContent side="left" align="center" className="w-56 p-2 z-[60]">
                        {homeDropdownItems.map(item => (
                            <DropdownMenuItem key={item.label} asChild>
                                <Link href={item.href} onClick={item.action} className={cn("flex items-center gap-2", item.active && "bg-accent")}>
                                    {item.icon}
                                    <span>{item.label}</span>
                                    {item.active && <Check className="w-4 h-4 ml-auto" />}
                                </Link>
                            </DropdownMenuItem>
                        ))}
                    </DropdownMenuContent>
                </DropdownMenu>

                 {/* Add New Button */}
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <div className="flex flex-col items-center justify-center gap-1 text-foreground group cursor-pointer">
                            <Button size="icon" className="rounded-full h-14 w-14 shadow-lg bg-primary hover:bg-primary/90 text-primary-foreground group-hover:bg-primary/90">
                                <Plus className="w-8 h-8" />
                            </Button>
                            <span className="text-xs font-medium mt-1">Add New</span>
                        </div>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent side="left" align="center" className="w-auto p-0 z-[60] rounded-xl overflow-hidden">
                        <AddNewMenuContent isDropdown/>
                    </DropdownMenuContent>
                </DropdownMenu>
                
                 {/* Favorites Button */}
                <Drawer open={isFavoritesSheetOpen} onOpenChange={setIsFavoritesSheetOpen}>
                    <DrawerTrigger asChild>
                        <div className="flex flex-col items-center justify-center gap-1 text-foreground group cursor-pointer">
                            <Button size="icon" className="rounded-full h-14 w-14 shadow-lg group-hover:bg-accent bg-background text-foreground">
                                <Heart className="w-8 h-8" />
                            </Button>
                            <span className="text-xs font-medium mt-1">Favorites</span>
                        </div>
                    </DrawerTrigger>
                    <DrawerContent side="right" className="w-[500px] h-full p-0 flex flex-col z-[60] rounded-none">
                        <DrawerHeader className="p-4 border-b">
                                <DrawerTitle>Favorites</DrawerTitle>
                        </DrawerHeader>
                        <FavoritesSheetContent />
                    </DrawerContent>
                </Drawer>
                <div className="flex flex-col items-center justify-center gap-1 text-foreground group cursor-pointer">
                    <Button size="icon" className="rounded-full h-14 w-14 shadow-lg group-hover:bg-accent bg-background text-foreground">
                        <Filter className="w-8 h-8" />
                    </Button>
                    <span className="text-xs font-medium mt-1">Filter</span>
                </div>
            </div>
        );
    }


    return (
        <>
            {/* This div is the portal container for the desktop sheet */}
            <div ref={portalContainerRef} className="hidden lg:block fixed inset-0 pointer-events-none z-[53]" />
            
            <Dialog open={isLoginOverlayOpen} onOpenChange={setIsLoginOverlayOpen}>
                <DialogContent className="sm:max-w-sm p-0 border-0 bg-transparent shadow-none">
                    <DialogHeaderPrimitive className="sr-only">
                        <DialogTitlePrimitive>Login</DialogTitlePrimitive>
                        <DialogDescriptionPrimitive>Enter your credentials to access your account.</DialogDescriptionPrimitive>
                    </DialogHeaderPrimitive>
                    <LoginForm onLoginSuccess={() => setIsLoginOverlayOpen(false)}/>
                </DialogContent>
            </Dialog>

            {renderMobileNav()}
            {renderDesktopNav()}
            
             <Drawer open={isFavoritesSheetOpen} onOpenChange={setIsFavoritesSheetOpen}>
                <DrawerContent side="bottom" className="h-[90vh] p-0 flex flex-col z-[60]">
                    <DrawerHeader className="p-4 border-b">
                         <DrawerTitle>Favorites</DrawerTitle>
                    </DrawerHeader>
                    <FavoritesSheetContent />
                </DrawerContent>
            </Drawer>
            
            <Drawer open={isCatalogueSheetOpen} onOpenChange={setIsCatalogueSheetOpen}>
                <DrawerContent side="bottom" className="h-auto p-0 flex flex-col z-[60] rounded-t-2xl">
                    <CatalogueSheetContent />
                </DrawerContent>
            </Drawer>
        </>
    );
}
