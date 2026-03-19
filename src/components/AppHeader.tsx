

"use client"

import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetHeader, SheetDescription } from './ui/sheet';
import { Menu, User, Store, PlusCircle, Search, Compass, Building2, Network, Briefcase, Globe, DollarSign, MapPin, ChevronDown, LogOut, SlidersHorizontal, Moon, Sun, ShoppingCart, X, History, MoreVertical, ArrowLeft, Heart, Bell, Settings, Check, Star, TrendingUp, BookOpen, Film, Mic, Wallet, PiggyBank, BriefcaseBusiness, Tag, Zap, LandPlot, Handshake, Landmark, Sparkles, Package, Users, Paperclip } from 'lucide-react';
import { Input } from './ui/input';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator } from './ui/dropdown-menu';
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useAuth, AuthProvider } from '@/hooks/use-auth';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import { cn } from '@/lib/utils';
import { useAppHeader } from '@/hooks/use-app-header';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { SearchResults } from './SearchResults';
import { Label } from './ui/label';
import { Switch } from './ui/switch';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
  DialogDescription,
} from "@/components/ui/dialog"
import { useIsMobile } from '@/hooks/use-mobile';
import { CartStatusWidget } from './CartStatusWidget';
import { unslugify } from '@/lib/utils';
import { VerifiedIcon } from './VerifiedIcon';
import { SiteLogo } from './SiteLogo';
import { LoginForm } from './LoginForm';
import { useSearch } from '@/hooks/use-search';

// Mock data - in a real app this would come from a data store/context
const mockPageContextData: any = {
    'john-doe': { type: 'profile', name: 'John Doe', avatarUrl: 'https://placehold.co/128x128.png' },
    'tunde-o': { type: 'profile', name: 'Tunde O.', avatarUrl: 'https://placehold.co/128x128.png' },
    'chioma-e': { type: 'profile', name: 'Chioma E.', avatarUrl: 'https://placehold.co/128x128.png' },
    'clayworks': { 
        type: 'business', 
        name: 'ClayWorks', 
        slug: 'clayworks',
        avatarUrl: 'https://placehold.co/150x150.png', 
        isVerified: true, 
        status: 'open', 
        openingTime: '9:00 AM', 
        closingTime: '6:00 PM',
        hours: [
            { day: 'Monday', time: '9:00 AM - 6:00 PM' },
            { day: 'Tuesday', time: '9:00 AM - 6:00 PM' },
            { day: 'Wednesday', time: '9:00 AM - 6:00 PM' },
            { day: 'Thursday', time: '9:00 AM - 6:00 PM' },
            { day: 'Friday', time: '9:00 AM - 6:00 PM' },
            { day: 'Saturday', time: '10:00 AM - 4:00 PM' },
            { day: 'Sunday', time: 'Closed' },
        ]
    },
    'cakelyn': { 
        type: 'business', 
        name: 'Cakelyn', 
        slug: 'cakelyn',
        avatarUrl: 'https://placehold.co/150x150.png',
        isVerified: true, 
        status: 'closed', 
        openingTime: '10:00 AM', 
        closingTime: '5:00 PM',
        hours: [
            { day: 'Monday', time: 'Closed' },
            { day: 'Tuesday', time: '10:00 AM - 5:00 PM' },
            { day: 'Wednesday', time: '10:00 AM - 5:00 PM' },
            { day: 'Thursday', time: '10:00 AM - 5:00 PM' },
            { day: 'Friday', time: '10:00 AM - 5:00 PM' },
            { day: 'Saturday', time: '10:00 AM - 2:00 PM' },
            { day: 'Sunday', time: 'Closed' },
        ]
    },
    'naija-business-hub': { type: 'hub', name: 'Naija Business Hub', avatarUrl: 'https://placehold.co/80x80.png' }
}

const searchCategories = {
  "Discovery": [
      { name: "Popular", icon: Star },
      { name: "Trending", icon: TrendingUp },
      { name: "New Arrivals", icon: Sparkles },
      { name: "Special Deals", icon: Tag },
  ],
  "Content": [
      { name: "Products", icon: Package },
      { name: "Services", icon: BriefcaseBusiness },
      { name: "Businesses", icon: Building2 },
      { name: "Posts", icon: BookOpen },
  ],
  "Community": [
      { name: "Trade Hubs", icon: Network },
      { name: "Users", icon: Users },
  ]
};

const SearchBar = React.forwardRef<
    HTMLInputElement,
    { 
        isMobile?: boolean,
        onFocus?: () => void;
        searchQuery: string;
        handleSearchChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
        handleSearchSubmit: (e: React.FormEvent) => void;
        className?: string;
    }
>(({ isMobile = false, onFocus, searchQuery, handleSearchChange, handleSearchSubmit, className }, ref) => {
    
    return (
        <form onSubmit={handleSearchSubmit} className={cn(
            "relative flex items-center w-full bg-white border border-slate-300 rounded-md",
            isMobile ? "h-12" : "h-10",
            className
        )}>
            <Search className="absolute left-4 h-5 w-5 text-primary" />
            <Input
                ref={ref}
                placeholder="start typing to search"
                className={cn(
                    "w-full h-full pl-11 pr-20 bg-transparent border-none focus-visible:ring-0 focus-visible:ring-offset-0 rounded-md placeholder:text-slate-400",
                    isMobile ? "text-base" : "text-sm"
                )}
                value={searchQuery}
                onChange={handleSearchChange}
                onFocus={onFocus}
                autoFocus={isMobile}
            />
            <div className="absolute right-2 flex items-center">
                {searchQuery && (
                    <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-8 w-8 rounded-full text-slate-400 hover:text-slate-600" 
                        onClick={() => handleSearchChange({ target: { value: '' } } as React.ChangeEvent<HTMLInputElement>)}
                        type="button"
                    >
                        <X className="h-4 w-4" />
                    </Button>
                )}
                 <Button 
                    variant="ghost" 
                    size="icon" 
                    className="h-8 w-8 rounded-full text-slate-400 hover:text-slate-600"
                    type="button"
                >
                    <History className="h-4 w-4" />
                </Button>
            </div>
        </form>
    );
});
SearchBar.displayName = 'SearchBar';


const SearchModal = ({ pageContext }: { pageContext: any }) => {
  const { isSearchOpen, setIsSearchOpen, searchQuery, setSearchQuery, debouncedSearchQuery, selectedSearchCategory, setSelectedSearchCategory, setSubmittedSearchQuery } = useSearch();
  const searchInputRef = useRef<HTMLInputElement>(null);
  const isMobile = useIsMobile();
  const router = useRouter();
  const searchParams = useSearchParams();

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };
  
  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSearchOpen(false);

    if ((searchParams.get('view') === 'businesses' || searchParams.get('view') === 'trade-hubs') && searchQuery.trim()) {
      setSubmittedSearchQuery(searchQuery);
    } else if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };
  
  return (
      <Dialog open={isSearchOpen} onOpenChange={setIsSearchOpen}>
          <DialogContent className={cn(
            "p-0 m-0 border-0 flex flex-col sm:max-w-4xl rounded-lg top-4 translate-y-0",
            isMobile ? "fixed inset-0 w-full h-full max-w-full translate-x-0 sm:max-w-full data-[state=closed]:slide-out-to-bottom-full data-[state=open]:slide-in-from-bottom-full" : "translate-x-[-50%]"
          )}>
              <DialogHeader className="sr-only">
                <DialogTitle>Search</DialogTitle>
                <DialogDescription>Search for products, businesses, and more.</DialogDescription>
              </DialogHeader>
              <div className="p-4 border-b">
                  <SearchBar 
                    ref={searchInputRef} 
                    isMobile={isMobile}
                    searchQuery={searchQuery}
                    handleSearchChange={handleSearchChange}
                    handleSearchSubmit={handleSearchSubmit}
                  />
                   <div className="mt-4 flex flex-col gap-4">
                        {Object.entries(searchCategories).map(([group, categories]) => (
                            <div key={group}>
                                <h3 className="text-sm font-semibold text-muted-foreground mb-2 px-2">{group}</h3>
                                <div className="flex flex-wrap items-center gap-2">
                                    {categories.map(category => (
                                        <Button
                                            key={category.name}
                                            variant="outline"
                                            size="sm"
                                            className={cn(
                                                "rounded-full bg-gray-100 border-gray-300 capitalize",
                                                selectedSearchCategory === category.name && "bg-primary/10 text-primary border-primary"
                                            )}
                                            onClick={() => setSelectedSearchCategory(prev => prev === category.name ? null : category.name)}
                                        >
                                            <category.icon className="w-4 h-4 mr-2" />
                                            {category.name}
                                        </Button>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
              </div>
               <div className="flex-1 overflow-y-auto">
                   {debouncedSearchQuery ? <SearchResults pageContext={pageContext} searchQuery={debouncedSearchQuery} selectedCategory={selectedSearchCategory} /> : (
                        <div className="text-center p-8 text-muted-foreground">
                            <p>Find products, businesses, and more.</p>
                        </div>
                   )}
               </div>
          </DialogContent>
      </Dialog>
  );
};

function AppHeader() {
  return <HeaderContent />
}

function HeaderContent() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();
  const { isLoggedIn, logout, user, businessUser, personalUser, activeProfile, switchProfile } = useAuth();
  const { isSearchOpen, setIsSearchOpen, searchQuery, setSearchQuery, setSelectedSearchCategory, setSubmittedSearchQuery } = useSearch();
  const [isClient, setIsClient] = useState(false);
  const [pageContext, setPageContext] = useState<any>(null);
  const [isLoginOverlayOpen, setIsLoginOverlayOpen] = useState(false);


  useEffect(() => {
    setIsClient(true)
    const segments = pathname.split('/').filter(Boolean);
    let contextData = null;
    if (segments[0] === 'profile') {
        const slug = segments[1] || user?.businessSlug || 'john-doe'; // A bit of guesswork here for '/profile'
        contextData = { type: 'profile', name: unslugify(slug), ...mockPageContextData[slug] };
    } else if (segments[0] === 'trade-hubs' && segments[1] && !segments[2]) {
        contextData = { type: 'hub', name: unslugify(segments[1]), ...mockPageContextData[segments[1]] };
    } else if (pathname === '/discover' && searchParams.get('view') === 'businesses') {
        contextData = { type: 'businessesPage' };
    } else if (pathname === '/discover' && searchParams.get('view') === 'trade-hubs') {
        contextData = { type: 'tradeHubsPage' };
    } else if (segments.length === 1 && mockPageContextData[segments[0]]) {
        contextData = { type: 'business', name: unslugify(segments[0]), ...mockPageContextData[segments[0]] };
    }
    setPageContext(contextData);
  }, [pathname, searchParams, user]);
  
  const handleOpenSearch = useCallback(() => {
    if (pageContext?.type === 'businessesPage') {
        setSelectedSearchCategory('Businesses');
    } else if (pageContext?.type === 'tradeHubsPage') {
        setSelectedSearchCategory('Trade Hubs');
    } else if (pageContext?.type === 'business') {
        // No default category for a specific business page search yet
    }
    setIsSearchOpen(true);
  }, [pageContext, setIsSearchOpen, setSelectedSearchCategory]);

  const handleSearchChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  }, [setSearchQuery]);

  const handleSearchSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    setIsSearchOpen(false);

    if (pageContext?.type === 'businessesPage' && searchQuery.trim()) {
      setSubmittedSearchQuery(searchQuery);
    } else if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  }, [searchQuery, pageContext, setIsSearchOpen, setSubmittedSearchQuery, router]);


  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      // Do not trigger if a modal is open, or if the user is typing in an input/textarea.
      if (
        document.body.getAttribute('data-has-modal') === 'true' ||
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.isContentEditable
      ) {
        return;
      }
      
      const { key } = e;

      if (key === 'Backspace' || key === 'Delete') {
          if (searchQuery) {
            e.preventDefault();
            handleOpenSearch();
            setSearchQuery(prev => prev.slice(0, -1));
          }
          return;
      }
      
      // Allow any character that is not a control key to trigger the search
      if (key.length === 1 && !e.metaKey && !e.ctrlKey) {
        e.preventDefault();
        handleOpenSearch();
        setSearchQuery(prev => prev + key);
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [searchQuery, setSearchQuery, handleOpenSearch]);

  const handleFullLogout = (e: React.MouseEvent) => {
      e.stopPropagation();
      logout();
  };

  const handleLogout = (e: React.MouseEvent, profileType: 'personal' | 'business') => {
    e.stopPropagation();
    logout(profileType);
  }
  
  const navItems = [
    { href: "/discover", label: "Discover", icon: Compass, view: 'discover' },
    { href: "/discover?view=businesses", label: "Businesses", icon: Building2, view: 'businesses' },
    { href: "/discover?view=freelance", label: "Freelance", icon: Briefcase, view: 'freelance' },
    { href: "/discover?view=trade-hubs", label: "Trade Hubs", icon: Network, isNew: true, view: 'trade-hubs' },
  ];
  
  let currentView = searchParams.get('view');
  if (pathname !== '/discover') {
    currentView = null; // Not on a discover page
  } else if (!currentView) {
    currentView = 'discover'; // Base discover page
  }
  
  const handleSwitchProfile = (e: React.MouseEvent, profileType: 'personal' | 'business') => {
      e.preventDefault();
      if ((profileType === 'personal' && !personalUser) || (profileType === 'business' && !businessUser)) {
          setIsLoginOverlayOpen(true);
          return;
      }
      switchProfile(profileType);
      if (profileType === 'business' && businessUser?.businessSlug) {
          router.push(`/${businessUser.businessSlug}`);
      } else {
          router.push('/profile');
      }
  };


  const SettingsPanel = () => (
    <SheetContent side="left" className="px-0">
        <SheetHeader className='px-4'>
            <SheetTitle>Settings</SheetTitle>
            <SheetDescription>
                Customize your experience.
            </SheetDescription>
        </SheetHeader>
        <div className="py-4 space-y-6">
            <div>
                <Label className='px-4'>Appearance</Label>
                <div className="flex items-center justify-between rounded-lg border p-3 mt-2 mx-4">
                    <div className="flex items-center gap-2">
                        <Sun className="h-5 w-5" />
                        <span>Light</span>
                    </div>
                     <Switch id="theme-switch" />
                     <div className="flex items-center gap-2">
                        <Moon className="h-5 w-5" />
                        <span>Dark</span>
                    </div>
                </div>
            </div>

            <div className='px-4'>
                <Label htmlFor="language-select">Language</Label>
                 <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="outline" className="w-full justify-between mt-2">
                            <span>English</span> <ChevronDown className="h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-[--radix-dropdown-menu-trigger-width]">
                        <DropdownMenuItem>English</DropdownMenuItem>
                        <DropdownMenuItem>Español</DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
            
            <div className='px-4'>
                <Label htmlFor="currency-select">Currency</Label>
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="outline" className="w-full justify-between mt-2">
                            <span>CAD Dollar</span> <ChevronDown className="h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-[_var(--radix-dropdown-menu-trigger-width)]">
                        <DropdownMenuItem>CAD</DropdownMenuItem>
                        <DropdownMenuItem>USD</DropdownMenuItem>
                        <DropdownMenuItem>EUR</DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>

             <div className='px-4'>
                <Label htmlFor="location-select">Location</Label>
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="outline" className="w-full justify-between mt-2">
                            <span>Global</span> <ChevronDown className="h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-[_var(--radix-dropdown-menu-trigger-width)]">
                        <DropdownMenuItem>Global</DropdownMenuItem>
                        <DropdownMenuItem>Local</DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>

        </div>
    </SheetContent>
  );
  
  const demoOrders = [
      { status: 'in-transit' },
      { status: 'in-transit' },
      { status: 'in-transit' },
      { status: 'in-transit' },
      { status: 'delivered' },
      { status: 'delivered' },
  ];
  
  const MobileAccountButton = () => {
    if (!isClient) return <div className="h-10 w-10" />;

    if (isLoggedIn) {
      return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={activeProfile === 'business' ? "https://placehold.co/40x40.png" : "https://i.pravatar.cc/40?u=grace"} alt={user?.userType} />
                    <AvatarFallback>{activeProfile === 'business' ? businessUser?.businessSlug?.charAt(0).toUpperCase() : personalUser?.userType?.charAt(0).toUpperCase()}</AvatarFallback>
                  </Avatar>
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-64">
                 {personalUser ? (
                    <DropdownMenuItem onClick={(e) => handleSwitchProfile(e, 'personal')} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <Avatar className="h-8 w-8">
                                <AvatarImage src="https://i.pravatar.cc/40?u=grace" alt="Personal" />
                                <AvatarFallback>GF</AvatarFallback>
                            </Avatar>
                            <div>
                                <div className="font-semibold">Gracie Francis</div>
                                <div className="text-xs text-muted-foreground">Personal</div>
                            </div>
                            {activeProfile === 'personal' && <Check className="ml-auto h-4 w-4" />}
                        </div>
                         <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0" onClick={(e) => handleLogout(e, 'personal')}><LogOut className="h-4 w-4" /></Button>
                    </DropdownMenuItem>
                 ) : (
                    <DropdownMenuItem onSelect={(e) => handleSwitchProfile(e, 'personal')}>
                        <div className="flex items-center gap-2">
                            <User className="h-5 w-5" />
                            <span>Switch to Personal</span>
                        </div>
                    </DropdownMenuItem>
                 )}
                {businessUser ? (
                    <DropdownMenuItem onClick={(e) => handleSwitchProfile(e, 'business')} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                             <Avatar className="h-8 w-8">
                                <AvatarImage src="https://placehold.co/40x40.png" alt="Business" />
                                <AvatarFallback>C</AvatarFallback>
                            </Avatar>
                            <div>
                                <div className="font-semibold">{businessUser.businessSlug}</div>
                                <div className="text-xs text-muted-foreground">Business</div>
                            </div>
                             {activeProfile === 'business' && <Check className="ml-auto h-4 w-4" />}
                        </div>
                        <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0" onClick={(e) => handleLogout(e, 'business')}><LogOut className="h-4 w-4" /></Button>
                    </DropdownMenuItem>
                ) : (
                    <DropdownMenuItem onSelect={(e) => handleSwitchProfile(e, 'business')}>
                        <div className="flex items-center gap-2">
                            <Store className="h-5 w-5" />
                            <span>Switch to Business</span>
                        </div>
                    </DropdownMenuItem>
                )}
                 {(personalUser && businessUser) && (
                    <>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={handleFullLogout} className="text-destructive">
                            <LogOut className="mr-2 h-4 w-4"/>
                            <span>Logout All</span>
                        </DropdownMenuItem>
                    </>
                )}
            </DropdownMenuContent>
        </DropdownMenu>
      )
    }

    return (
       <Link href="/login">
            <Button variant="ghost" size="icon"><User /></Button>
        </Link>
    )
  }

  const BusinessHeader = () => {
    if (!pageContext) return null;
    const isOwner = activeProfile === 'business' && user?.businessSlug === pageContext.slug;

    if (isOwner) {
        // Logged-in vendor view
        return (
             <header className="sticky top-0 z-40 bg-background border-b shadow-sm">
                <div className="w-full grid grid-cols-[auto,1fr,auto] items-center h-16 px-4">
                    <div className="flex items-center gap-4 justify-start">
                        <Link href="/dashboard?view=settings/store">
                            <Button variant="outline" size="icon" className="h-9 w-9 rounded-full">
                                <SlidersHorizontal className="h-4 w-4" />
                            </Button>
                        </Link>
                        <Avatar className="h-10 w-10">
                            <AvatarImage src={pageContext.avatarUrl} alt={pageContext.name} />
                            <AvatarFallback>{pageContext.name?.charAt(0) || '?'}</AvatarFallback>
                        </Avatar>
                        <div>
                            <h1 className="font-bold text-lg">{pageContext.name}</h1>
                        </div>
                        <Badge className={cn("rounded-full border text-sm", pageContext.status === 'open' ? 'bg-[#C5E4D7] text-[#6EA97E] border-transparent' : 'bg-red-100 text-red-600 border-transparent')}>
                            {pageContext.status}
                        </Badge>
                    </div>

                    <div className="w-full max-w-sm hidden lg:block justify-self-center">
                        <SearchBar 
                            onFocus={handleOpenSearch} 
                            searchQuery={searchQuery}
                            handleSearchChange={handleSearchChange}
                            handleSearchSubmit={handleSearchSubmit}
                        />
                    </div>
                    
                    <div className="flex items-center gap-4 justify-end">
                         <Button variant="ghost" size="icon" className="relative h-14 w-14">
                            <Bell className="h-8 w-8 text-gray-600"/>
                            <Badge className="absolute top-1 right-1 h-6 w-6 justify-center p-0 text-sm bg-red-600 text-white border-2 border-background">12</Badge>
                         </Button>
                         <CartStatusWidget orders={demoOrders} itemCount={8} />
                    </div>
                </div>
            </header>
        )
    }

    // Customer-facing business header
    return (
      <header className="sticky top-0 z-40 bg-background border-b shadow-sm">
        <div className="w-full grid grid-cols-[auto,1fr,auto] items-center h-16 justify-between gap-4 px-4">
          <div className="flex items-center gap-2">
            <Button variant="outline" size="icon" className="h-8 w-8 rounded-full shrink-0" onClick={() => router.back()}>
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <div className="flex items-center gap-3">
                <Avatar className="h-10 w-10 shrink-0">
                  <AvatarImage src={pageContext.avatarUrl} alt={pageContext.name} />
                  <AvatarFallback>{pageContext.name?.charAt(0) || '?'}</AvatarFallback>
                </Avatar>
                <div className="flex flex-col items-start">
                    <h1 className="font-bold text-lg text-gray-700 whitespace-nowrap">{pageContext.name}</h1>
                    <Popover>
                        <PopoverTrigger asChild>
                        <div className="flex items-center gap-1 cursor-pointer" role="button">
                            <Badge variant="outline" className={cn("rounded-full border text-xs", pageContext.status === 'open' ? 'bg-[#C5E4D7] text-[#6EA97E] border-transparent' : 'bg-red-100 text-red-600 border-transparent')}>
                            {pageContext.status}
                            </Badge>
                            <span className="text-xs text-muted-foreground whitespace-nowrap">{pageContext.status === 'open' ? `Closes ${pageContext.closingTime}` : `Opens ${pageContext.openingTime}`}</span>
                            <ChevronDown className="h-3 w-3 text-muted-foreground"/>
                        </div>
                        </PopoverTrigger>
                        <PopoverContent className="w-64 p-0">
                        <div className="p-4 space-y-2">
                            <h4 className="font-semibold text-center mb-2">Opening Hours</h4>
                            {pageContext.hours?.map((h: {day: string, time: string}) => (
                            <div key={h.day} className="flex justify-between items-center text-sm">
                                <span className="text-muted-foreground">{h.day}</span>
                                <span className="font-medium">{h.time}</span>
                            </div>
                            ))}
                        </div>
                        </PopoverContent>
                    </Popover>
                </div>
            </div>
          </div>
          
          <div className="w-full max-w-sm hidden lg:block justify-self-center">
              <SearchBar 
                  onFocus={handleOpenSearch} 
                  searchQuery={searchQuery}
                  handleSearchChange={handleSearchChange}
                  handleSearchSubmit={handleSearchSubmit}
              />
          </div>

          <div className="flex justify-end items-center">
            <CartStatusWidget orders={demoOrders} itemCount={8} />
          </div>
        </div>
      </header>
    )
  }

  const HubHeader = () => {
    if (!pageContext) return null;
    return (
      <header className="sticky top-0 z-40 bg-background border-b shadow-sm">
        <div className="w-full flex items-center h-16 justify-between px-4">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <Button variant="outline" size="icon" className="h-9 w-9 rounded-full shrink-0" onClick={() => router.push('/discover?view=trade-hubs')}>
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <Avatar className="h-10 w-10 shrink-0">
              <AvatarImage src={pageContext.avatarUrl} alt={pageContext.name} />
              <AvatarFallback>{pageContext.name?.charAt(0) || 'H'}</AvatarFallback>
            </Avatar>
            <h1 className="font-bold text-lg text-gray-700 whitespace-nowrap">{pageContext.name}</h1>
          </div>
          <div className="flex justify-end items-center ml-2">
            <CartStatusWidget orders={demoOrders} itemCount={8} />
          </div>
        </div>
      </header>
    );
  };

  const ProfileHeader = () => {
    if (!pageContext) return null;
    const isOwnProfile = isLoggedIn && (
        (activeProfile === 'personal' && personalUser) || // Viewing own personal profile
        (activeProfile === 'business' && pathname.startsWith(`/profile/${businessUser?.businessSlug}`)) // A business viewing a profile page (less common)
    );
    const avatarUrl = isOwnProfile ? (personalUser as any)?.avatarUrl || pageContext.avatarUrl : pageContext.avatarUrl
    const profileName = isOwnProfile ? (personalUser as any)?.name || pageContext.name : pageContext.name

    return (
        <header className="sticky top-0 z-40 bg-background border-b shadow-sm">
            <div className="container mx-auto flex items-center justify-between h-14">
                <div className="flex items-center gap-3">
                    <Sheet>
                        <SheetTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-9 w-9 md:hidden">
                                <SlidersHorizontal className="h-5 w-5" />
                            </Button>
                        </SheetTrigger>
                        <SettingsPanel />
                    </Sheet>
                    <Avatar className="h-9 w-9">
                        <AvatarImage src={avatarUrl} alt={profileName} data-ai-hint="person face" />
                        <AvatarFallback>{profileName?.charAt(0) || 'P'}</AvatarFallback>
                    </Avatar>
                    <h1 className="font-semibold text-lg">{profileName}</h1>
                </div>
                 <div className="hidden md:block flex-1 max-w-md mx-auto">
                    <SearchBar
                        onFocus={handleOpenSearch}
                        searchQuery={searchQuery}
                        handleSearchChange={handleSearchChange}
                        handleSearchSubmit={handleSearchSubmit}
                        className="bg-gray-100"
                    />
                </div>
                <div className="flex items-center gap-2">
                    <CartStatusWidget orders={demoOrders} itemCount={8} />
                </div>
            </div>
        </header>
    );
  };

  const DefaultHeader = () => (
    <>
      <div className="hidden md:block sticky top-0 z-50 bg-background border-b">
        <div className="w-full h-16 grid grid-cols-[auto,1fr,auto] items-center px-4">
            <div className="flex items-center gap-4">
                <SiteLogo />
                 <div className="w-full max-w-md hidden lg:block">
                     <SearchBar 
                        onFocus={handleOpenSearch} 
                        searchQuery={searchQuery}
                        handleSearchChange={handleSearchChange}
                        handleSearchSubmit={handleSearchSubmit}
                     />
                </div>
            </div>
            <nav className="flex items-center justify-center">
                 <div className="flex items-center gap-1 text-[14px] font-bold">
                    {navItems.map(({ href, label, icon: Icon, view }) => (
                        <Button key={href} variant={currentView === view ? "secondary" : "ghost"} asChild className="h-16 rounded-none text-[#737D7E] hover:text-[#737D7E]">
                            <Link href={href} className="flex flex-col items-center justify-center gap-1 md:flex-row lg:gap-2">
                                <Icon className="h-5 w-5"/> {label}
                            </Link>
                        </Button>
                    ))}
                 </div>
            </nav>
            <div className="flex items-center justify-end">
                 <CartStatusWidget orders={demoOrders} itemCount={8} />
            </div>
        </div>
      </div>
      <div className="md:hidden">
        <div className="bg-background">
          <header className="w-full flex h-16 items-center justify-between border-b px-2">
            <div className="flex items-center gap-2">
                <Sheet>
                    <SheetTrigger asChild>
                        <Button variant="ghost" size="icon"><SlidersHorizontal /></Button>
                    </SheetTrigger>
                    <SettingsPanel />
                </Sheet>
                <MobileAccountButton />
            </div>
            <div className="flex items-center">
              {isClient && <SiteLogo />}
            </div>
            <div className='flex items-center'>
              <CartStatusWidget orders={demoOrders} itemCount={8} />
            </div>
          </header>
        </div>
        <div className="sticky top-0 z-40 bg-background border-t">
          <nav>
            <div className="container mx-auto px-4 flex items-end justify-around h-14">
              {navItems.map(({ href, label, icon: Icon, view }) => {
                const isActive = currentView === view;
                if (isActive) {
                  return (
                    <Button key={href} asChild variant="secondary" className="rounded-t-lg rounded-b-none flex-grow-0 px-4 h-12">
                      <Link href={href}><Icon className="h-6 w-6 mr-2" />{label}</Link>
                    </Button>
                  );
                }
                return (
                  <Button key={href} asChild variant="ghost" size="icon" className="h-14">
                    <Link href={href}><Icon className="h-7 w-7" /></Link>
                  </Button>
                );
              })}
            </div>
          </nav>
        </div>
      </div>
    </>
  );

  if (!isClient) {
    return <div className="h-16 md:h-16 border-b" />; // Placeholder for server render
  }
  
  const renderHeader = () => {
    switch (pageContext?.type) {
      case 'business':
        return <BusinessHeader />;
      case 'profile':
        return <ProfileHeader />;
      case 'hub':
        return <HubHeader />;
      default:
        return <DefaultHeader />;
    }
  }


  return (
    <>
      <Dialog open={isLoginOverlayOpen} onOpenChange={setIsLoginOverlayOpen}>
        <DialogContent className="sm:max-w-sm p-0 border-0 bg-transparent shadow-none">
            <DialogHeader className="sr-only">
                <DialogTitle>Login</DialogTitle>
                <DialogDescription>Enter your credentials to access your account.</DialogDescription>
            </DialogHeader>
            <LoginForm onLoginSuccess={() => setIsLoginOverlayOpen(false)}/>
        </DialogContent>
      </Dialog>
      <Sheet>
        {renderHeader()}
        <SettingsPanel />
      </Sheet>
      <SearchModal pageContext={pageContext} />
    </>
  );
}

export { AppHeader };
