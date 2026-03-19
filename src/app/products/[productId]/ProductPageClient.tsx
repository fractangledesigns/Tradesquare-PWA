
"use client"

import * as React from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Heart, Minus, Plus, Share2, Shuffle, X, ChevronUp, ChevronDown, Star } from "lucide-react"
import { ProductCard } from "@/components/ProductCard"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
import { Textarea } from "@/components/ui/textarea"
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from "@/components/ui/collapsible"
import Link from "next/link"
import { Card } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"
import { MiniProductCard } from "@/components/MiniProductCard"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogClose } from "@/components/ui/dialog"
import { useRouter } from "next/navigation"
import { useToast } from "@/hooks/use-toast"

type Product = {
  id: string
  name: string
  price: number
  business: string
  imageUrl: string
  imageHint: string
  description?: string
}

type ProductPageClientProps = {
  product: Product | null
}

const MagicPathIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 20C7.59 20 4 16.41 4 12C4 7.59 7.59 4 12 4C16.41 4 20 7.59 20 12C20 16.41 16.41 20 12 20Z" fill="white"/>
        <path d="M12 5C8.13 5 5 8.13 5 12C5 15.87 8.13 19 12 19C15.87 19 19 15.87 19 12C19 8.13 15.87 5 12 5ZM12 17C9.24 17 7 14.76 7 12C7 9.24 9.24 7 12 7C14.76 7 17 9.24 17 12C17 14.76 14.76 17 12 17Z" fill="white"/>
    </svg>
)

const HighlightIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="currentColor"/>
    </svg>
)

export default function ProductPageClient({ product }: ProductPageClientProps) {
  const router = useRouter()
  const { toast } = useToast()
  const [activeImage, setActiveImage] = React.useState(product?.imageUrl || "https://placehold.co/800x800.png")
  const [quantity, setQuantity] = React.useState(1);
  const [newReviewScore, setNewReviewScore] = React.useState(0);
  const [isFavorited, setIsFavorited] = React.useState(false);
  const [selectedSize, setSelectedSize] = React.useState('6 inches');
  const [selectedFilling, setSelectedFilling] = React.useState('Buttercream');
  const [isPaymentExpanded, setIsPaymentExpanded] = React.useState(false);


  const toggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsFavorited(!isFavorited);
  }

  const handleShare = async () => {
    if (!product) return;
    const shareData = {
        title: product.name,
        text: product.description || `Check out ${product.name} on TradeSquare!`,
        url: window.location.href,
    };
    
    const copyToClipboard = () => {
        navigator.clipboard.writeText(window.location.href);
        toast({
            title: 'Link Copied!',
            description: 'Product link has been copied to your clipboard.',
        });
    }

    if (navigator.share) {
        try {
            await navigator.share(shareData);
        } catch (error) {
            console.error('Web Share API failed, falling back to clipboard:', error);
             toast({
                title: 'Error Sharing',
                description: 'Could not open share dialog. Link copied to clipboard instead.',
                variant: 'destructive',
            });
            copyToClipboard();
        }
    } else {
        copyToClipboard();
    }
  };

  const images = [
    product?.imageUrl || "https://placehold.co/800x800.png",
    "https://placehold.co/800x800.png",
    "https://placehold.co/800x800.png",
    "https://placehold.co/800x800.png",
    "https://placehold.co/800x800.png",
  ];
  
  const imageHints = [
      product?.imageHint || "red velvet cake",
      "red velvet cake slice",
      "cake slice on plate",
      "cake layers",
      "side view of cake",
  ]

  const complementaryProducts = [
    { id: 'c5', name: 'Oreo Milkshake', price: 15, business: 'Cakelyn', imageUrl: 'https://placehold.co/400x400.png', imageHint: 'oreo milkshake', description: "A creamy milkshake" },
    { id: 'c6', name: 'Mango Smoothie', price: 12, business: 'Cakelyn', imageUrl: 'https://placehold.co/400x400.png', imageHint: 'mango smoothie', description: "A refreshing smoothie"  },
    { id: 'c7', name: 'Iced Coffee', price: 8, business: 'Cakelyn', imageUrl: 'https://placehold.co/400x400.png', imageHint: 'iced coffee' , description: "A cool coffee drink" },
    { id: 'c8', name: 'Exotic Punch Canned Juice', price: 5, business: 'Cakelyn', imageUrl: 'https://placehold.co/400x400.png', imageHint: 'canned juice', description: "A fruity juice"  },
    { id: 'c9', name: 'Berry Soda', price: 4, business: 'Cakelyn', imageUrl: 'https://placehold.co/400x400.png', imageHint: 'soda bottles' , description: "A bubbly soda" },
  ]
  
  const reviews = [
    {
      rating: 4,
      title: "Absolutely delicious!",
      body: "The red velvet cake was moist and flavorful. The cream cheese frosting was perfect. Will definitely order again.",
      author: "Jane D.",
      date: "2 days ago",
      avatarUrl: "https://placehold.co/40x40.png"
    },
    {
      rating: 5,
      title: "Best cake in town",
      body: "I'm a regular at Cakelyn and their cakes never disappoint. The quality is always top-notch.",
      author: "John S.",
      date: "1 week ago",
      avatarUrl: "https://placehold.co/40x40.png"
    }
  ]

  React.useEffect(() => {
    if (product) {
      setActiveImage(product.imageUrl)
      setQuantity(1)
    }
  }, [product])

  if (!product) {
    return null
  }
  
  const ReviewCard = ({ review }: { review: typeof reviews[0] }) => (
    <Card className="p-4">
        <div className="flex items-center mb-2">
            {[...Array(5)].map((_, i) => (
                <Star key={i} className={cn("w-5 h-5", i < review.rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300")} />
            ))}
        </div>
        <h4 className="font-semibold">{review.title}</h4>
        <p className="text-sm text-muted-foreground mt-1">{review.body}</p>
        <div className="flex items-center gap-2 mt-4">
            <Avatar className="h-8 w-8">
                <AvatarImage src={review.avatarUrl} data-ai-hint="person face" />
                <AvatarFallback>{review.author.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
                <p className="text-sm font-medium">{review.author}</p>
                <p className="text-xs text-muted-foreground">{review.date}</p>
            </div>
        </div>
    </Card>
);

const WriteReview = () => (
    <Card className="p-4 mt-4">
        <h4 className="font-semibold text-center mb-2">WRITE A REVIEW</h4>
        <div className="space-y-4">
            <div>
                <p className="text-sm font-medium mb-1">Score:</p>
                <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                        <button key={i} onClick={() => setNewReviewScore(i + 1)}>
                            <Star className={cn("w-6 h-6", i < newReviewScore ? "text-yellow-400 fill-yellow-400" : "text-gray-300")} />
                        </button>
                    ))}
                </div>
            </div>
            <div>
                 <p className="text-sm font-medium mb-1">Review:</p>
                 <Textarea placeholder="Excellent Service!" />
            </div>
            <div className="flex justify-end gap-2">
                <Button variant="outline">Cancel</Button>
                <Button>Post</Button>
            </div>
        </div>
    </Card>
);

const ProductDetailsContent = () => (
    <div className="space-y-4 text-sm text-muted-foreground">
        <p>Our Red Velvet Cake is a masterpiece of flavor and texture. Each cake is baked to perfection with premium ingredients, ensuring a moist crumb and a rich, authentic taste. The vibrant red hue is all-natural, derived from beet extracts, and is perfectly complemented by our signature cream cheese frosting.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
            <div>
                <h4 className="font-semibold text-foreground mb-1">Key Ingredients</h4>
                <ul className="list-disc list-inside space-y-1">
                    <li>Premium Cocoa Powder</li>
                    <li>Fresh Buttermilk</li>
                    <li>Natural Vanilla Extract</li>
                    <li>Creamy Philadelphia Cream Cheese</li>
                    <li>Organic Free-Range Eggs</li>
                </ul>
            </div>
            <div>
                <h4 className="font-semibold text-foreground mb-1">Dietary Information</h4>
                <ul className="list-disc list-inside space-y-1">
                    <li>Contains: Gluten, Dairy, Eggs</li>
                    <li>Nut-free (made in a kitchen that handles nuts)</li>
                    <li>Vegetarian</li>
                </ul>
            </div>
        </div>
        <div>
            <h4 className="font-semibold text-foreground mb-1">Serving & Storage</h4>
            <p>Best served at room temperature. Store in an airtight container for up to 3 days. Can be refrigerated for up to a week.</p>
        </div>
    </div>
);


  const DesktopContent = () => (
      <div className="p-6 h-full flex flex-col">
          <h1 className="text-2xl font-bold font-headline">{product.name}</h1>
          <div className="flex items-center gap-2 mt-2">
            <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5" fill="currentColor" />)}
            </div>
            <span className="text-sm text-primary font-bold">{product.business}</span>
          </div>
          <div className="mt-4 flex-1">
            <Tabs defaultValue="overview" className="flex flex-col h-full">
              <TabsList className="bg-transparent p-0 w-full justify-start">
                  <TabsTrigger value="overview" className="data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:text-primary rounded-none px-1 justify-start">Overview</TabsTrigger>
                  <TabsTrigger value="details" className="data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:text-primary rounded-none px-4 justify-start">Details</TabsTrigger>
                  <TabsTrigger value="reviews" className="data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:text-primary rounded-none px-4 justify-start">Reviews ({reviews.length})</TabsTrigger>
              </TabsList>
              <TabsContent value="overview" className="mt-4 space-y-4 flex-1">
                <form>
                  <p className="text-muted-foreground">{product.description || 'Vanilla flavored crimson red velvet cake. Uncovered'}</p>
                  
                  <div className="hidden md:block">
                      <div className="text-sm">
                          <span className="font-medium">Tags:</span>
                          <span className="text-muted-foreground"> uncovered cake, wedding cakes</span>
                      </div>
                      <div className="text-sm">
                          <span className="font-medium">Category:</span>
                          <span className="text-muted-foreground"> food and catering</span>
                      </div>
                      
                      <Separator className="my-4"/>

                      <div className="space-y-2">
                          <h3 className="font-semibold">Size</h3>
                          <div className="flex gap-2">
                              {['6 inches', '8 inches', '10 inches', '12 inches'].map(size => (
                                  <Button 
                                    key={size} 
                                    variant="outline"
                                    type="button"
                                    onClick={() => setSelectedSize(size)}
                                    className={cn(
                                        "rounded-full",
                                        selectedSize === size && "bg-[#EDFAFA] text-[#36D4D3] border-[#36D4D3] hover:bg-[#EDFAFA] hover:text-[#36D4D3]"
                                    )}>
                                    {size}
                                  </Button>
                              ))}
                          </div>
                      </div>

                      <div className="space-y-2 mt-4">
                          <h3 className="font-semibold">Fillings</h3>
                          <div className="flex gap-2">
                              {['Buttercream', 'Whipped cream', 'Strawberry'].map(filling => (
                                   <Button 
                                    key={filling} 
                                    variant="outline"
                                    type="button"
                                    onClick={() => setSelectedFilling(filling)}
                                    className={cn(
                                        "rounded-full",
                                        selectedFilling === filling && "bg-[#EDFAFA] text-[#36D4D3] border-[#36D4D3] hover:bg-[#EDFAFA] hover:text-[#36D4D3]"
                                    )}>
                                    {filling}
                                  </Button>
                              ))}
                          </div>
                      </div>
                  </div>
                  </form>
              </TabsContent>
              <TabsContent value="details" className="mt-4">
                  <ProductDetailsContent />
              </TabsContent>
               <TabsContent value="reviews" className="pt-4 max-h-[60vh] overflow-y-auto pr-4">
                  <div className="space-y-4">
                    {reviews.length > 0 ? (
                        reviews.map((review, index) => <ReviewCard key={index} review={review} />)
                    ) : (
                        <p>No reviews yet.</p>
                    )}
                    <WriteReview />
                  </div>
              </TabsContent>
            </Tabs>
          </div>
      </div>
  );
  
  const MobileContent = () => {
    return (
        <div className="md:hidden flex flex-col h-full">
            <Tabs defaultValue="overview" className="w-full flex flex-col flex-1">
                {/* Header section */}
                <div className="p-4 bg-background">
                    <h1 className="text-2xl font-bold">{product.name}</h1>
                    <div className="flex items-center justify-between mt-1">
                        <div className="flex items-center gap-2">
                            <div className="flex text-yellow-400">
                                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4" fill="currentColor" />)}
                            </div>
                            <Link href={`/${product.business.toLowerCase()}`} className="text-sm text-primary font-bold flex items-center gap-1">
                                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6 0L7.75683 4.24317L12 6L7.75683 7.75683L6 12L4.24317 7.75683L0 6L4.24317 4.24317L6 0Z" fill="#00A4AE"/></svg>
                                {product.business}
                            </Link>
                        </div>
                        <div className="flex items-center gap-4">
                            <Button variant="ghost" size="icon" className="h-auto w-auto p-0" onClick={handleShare}><Share2 className="w-5 h-5 text-muted-foreground"/></Button>
                            <Button variant="ghost" size="icon" className="h-auto w-auto p-0"><Shuffle className="w-5 h-5 text-muted-foreground"/></Button>
                        </div>
                    </div>
                </div>

                <div className="sticky top-0 bg-background z-10 border-b">
                    <TabsList className="bg-transparent p-0 w-full justify-start flex-grow px-4">
                        <TabsTrigger value="overview" className="data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:text-primary rounded-none">Overview</TabsTrigger>
                        <TabsTrigger value="details" className="data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:text-primary rounded-none">Details</TabsTrigger>
                        <TabsTrigger value="reviews" className="data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:text-primary rounded-none">Reviews ({reviews.length})</TabsTrigger>
                        <Button variant="outline" size="sm" className="ml-auto bg-primary/10 border-primary/20 text-primary">
                            <HighlightIcon className="w-4 h-4 mr-2" /> Highlight
                        </Button>
                    </TabsList>
                </div>
                
                <div className="flex-1 overflow-y-auto">
                    <TabsContent value="overview" className="mt-0 h-full">
                        <form>
                            <Carousel className="w-full">
                                <CarouselContent>
                                    {images.map((img, index) => (
                                        <CarouselItem key={index}>
                                            <div className="relative aspect-square w-full">
                                                <Image src={img} alt={`${product.name} - image ${index + 1}`} layout="fill" objectFit="cover" data-ai-hint={imageHints[index]} />
                                            </div>
                                        </CarouselItem>
                                    ))}
                                </CarouselContent>
                                <div className="absolute top-4 right-4 bg-black/30 backdrop-blur-sm rounded-full p-2">
                                    <Heart className="w-5 h-5 text-white" fill={isFavorited ? "currentColor" : "none"} onClick={toggleFavorite} />
                                </div>
                                <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
                                    {images.map((_, i) => (
                                        <div key={i} className="w-2 h-2 rounded-full bg-white/50" />
                                    ))}
                                </div>
                            </Carousel>
                            <div className="p-4 space-y-4">
                                <p className="text-muted-foreground text-sm">{product.description || 'Vanilla flavored crimson red velvet cake. Uncovered'}</p>
                                <div className="text-sm">
                                    <span className="font-medium">Tags:</span>
                                    <span className="text-muted-foreground"> uncovered cake, wedding cakes</span>
                                </div>
                                <div className="text-sm">
                                    <span className="font-medium">Category:</span>
                                    <span className="text-muted-foreground"> food and catering</span>
                                </div>

                                <div className="space-y-2 pt-2">
                                    <h3 className="font-semibold text-sm">Size</h3>
                                    <div className="flex flex-wrap gap-2">
                                        {['6 inches', '8 inches', '10 inches', '12 inches'].map(size => (
                                            <Button 
                                                key={size}
                                                type="button" 
                                                variant="outline"
                                                size="sm"
                                                onClick={() => setSelectedSize(size)}
                                                className={cn(selectedSize === size && "bg-primary/10 border-primary text-primary")}>
                                                {size}
                                            </Button>
                                        ))}
                                    </div>
                                </div>

                                <div className="space-y-2 pt-2">
                                    <h3 className="font-semibold text-sm">Fillings</h3>
                                    <div className="flex flex-wrap gap-2">
                                        {['Buttercream', 'Whipped cream', 'Strawberry'].map(filling => (
                                            <Button 
                                                key={filling}
                                                type="button" 
                                                variant="outline"
                                                size="sm"
                                                onClick={() => setSelectedFilling(filling)}
                                                className={cn(selectedFilling === filling && "bg-primary/10 border-primary text-primary")}>
                                                {filling}
                                            </Button>
                                        ))}
                                    </div>
                                </div>
                                <Collapsible>
                                    <CollapsibleTrigger className="flex justify-between items-center w-full text-sm font-semibold">
                                        <span>Customization requests</span>
                                        <ChevronDown className="w-4 h-4" />
                                    </CollapsibleTrigger>
                                    <CollapsibleContent>
                                        <Textarea placeholder="Let us know what you have in mind!" className="mt-2" />
                                    </CollapsibleContent>
                                </Collapsible>
                            </div>
                        </form>
                    </TabsContent>
                    <TabsContent value="details" className="mt-0 p-4 h-full">
                        <ProductDetailsContent />
                    </TabsContent>
                     <TabsContent value="reviews" className="mt-0 flex flex-col h-full">
                        <div className="flex-1 overflow-y-auto p-4 pr-2 space-y-4">
                            {reviews.length > 0 ? (
                                reviews.map((review, index) => <ReviewCard key={index} review={review} />)
                            ) : (
                                <p>No reviews yet.</p>
                            )}
                            <WriteReview />
                        </div>
                    </TabsContent>
                </div>
            </Tabs>
        </div>
    );
  };


  return (
    <Dialog open onOpenChange={() => router.back()}>
        <DialogContent className="max-w-5xl w-full h-full md:h-auto md:max-h-[90vh] p-0 flex flex-col md:flex-row gap-0 overflow-hidden">
             <DialogHeader className="sr-only">
                <DialogTitle>{product.name}</DialogTitle>
                <DialogDescription>{product.description}</DialogDescription>
            </DialogHeader>

            {/* Left side: Image Gallery (Desktop) */}
            <div className="w-full md:w-1/2 p-4 md:p-6 lg:p-8 space-y-4 bg-secondary/50 overflow-y-auto hidden md:block">
                <div className="aspect-square relative rounded-lg overflow-hidden">
                    <Image
                        src={activeImage}
                        alt={product.name}
                        layout="fill"
                        objectFit="cover"
                        data-ai-hint={product.imageHint}
                    />
                </div>
                <div className="grid grid-cols-5 gap-2">
                    {images.map((image, index) => (
                    <button
                        key={index}
                        className={cn(
                        "aspect-square relative rounded-md overflow-hidden transition-all duration-200 hover:opacity-80",
                        activeImage === image && "scale-105"
                        )}
                        onClick={() => setActiveImage(image)}
                    >
                        <Image
                            src={image}
                            alt={`Thumbnail ${index + 1}`}
                            layout="fill"
                            objectFit="cover"
                            data-ai-hint={imageHints[index]}
                        />
                         {activeImage === image && <div className="absolute inset-0 rounded-md" />}
                    </button>
                    ))}
                </div>

                <div className="pt-4">
                    <h3 className="font-semibold text-lg mb-4">You may also like</h3>
                     <Carousel opts={{ align: "start", slidesToScroll: 'auto' }} className="w-full">
                        <CarouselContent className="-ml-2">
                            {complementaryProducts.map((p) => (
                                <CarouselItem key={p.id} className="basis-1/2 md:basis-1/3 lg:basis-1/4 pl-2">
                                    <MiniProductCard {...p} />
                                </CarouselItem>
                            ))}
                        </CarouselContent>
                         <CarouselPrevious className="absolute left-0 top-1/2 -translate-y-1/2 z-10" />
                         <CarouselNext className="absolute right-0 top-1/2 -translate-y-1/2 z-10"/>
                    </Carousel>
                </div>
            </div>

            {/* Right side: Product Details */}
            <div className="w-full md:w-1/2 flex flex-col overflow-hidden">
                <div className="flex-1 overflow-y-auto pb-48 md:pb-0">
                    <div className="hidden md:block h-full">
                        <DesktopContent />
                    </div>
                    <MobileContent />
                </div>

                {/* Desktop Footer */}
                <div className="p-4 border-t bg-background space-y-3 hidden md:block">
                     <div className="flex justify-between items-center">
                          <span className="text-3xl font-bold">₦{product.price.toFixed(2)}</span>
                          <div className="flex items-center gap-2 border rounded-full p-1">
                              <Button size="icon" variant="ghost" className="rounded-full" onClick={() => setQuantity(q => Math.max(1, q-1))}><Minus/></Button>
                              <span className="w-8 text-center font-bold">{quantity}</span>
                              <Button size="icon" variant="ghost" className="rounded-full" onClick={() => setQuantity(q => q + 1)}><Plus/></Button>
                          </div>
                      </div>
                    <div className="flex justify-center gap-4 text-sm text-muted-foreground">
                        <Button variant="ghost" size="sm" className="flex items-center gap-2" onClick={toggleFavorite}>
                            <Heart className={cn("w-4 h-4", isFavorited && "text-red-500 fill-current")} /> {isFavorited ? "Favorite" : "Favorite"}
                        </Button>
                        <Button variant="ghost" size="sm" className="flex items-center gap-2" onClick={handleShare}><Share2 className="w-4 h-4" /> Share</Button>
                        <Button variant="ghost" size="sm" className="flex items-center gap-2"><Shuffle className="w-4 h-4" /> Compare</Button>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <Button size="lg" className="h-12 bg-[#00C2D1] hover:bg-[#00C2D1]/90">Add to cart</Button>
                        <Button size="lg" variant="secondary" className="h-12 bg-black text-white hover:bg-black/80">
                            <span className="mr-2">Buy with</span> <svg width="51" height="20" viewBox="0 0 51 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M7.74297 8.43258L6.23097 9.94458L4.01097 7.74258C4.54497 5.09058 6.70497 3.12258 9.38097 3.12258C12.429 3.12258 14.801 5.37858 14.801 8.35458C14.801 10.389 13.715 11.968 12.041 12.923L7.74297 8.43258Z" fill="#FF5722"/><path d="M14.057 14.8193L12.392 13.1543L11.393 14.1533L13.049 15.8093L11.081 17.7773H17.777V11.0813L14.057 14.8193Z" fill="#FFC107"/><path d="M3.9248 12.2601L2.2598 13.9251L3.2588 14.9241L4.9328 13.2501L6.8918 15.2091V8.5131L3.9248 12.2601Z" fill="#4CAF50"/><path d="M22.8465 7.84473V7.27473H19.7985V13.3107H21.5725V10.8747C21.5725 9.17073 22.4265 8.49873 23.6805 8.49873C23.9535 8.49873 24.1985 8.51573 24.4265 8.55873V7.12773C24.0885 7.06273 23.6355 7.02873 23.2385 7.02873C22.2395 7.02873 21.5725 7.41173 21.5725 8.47273V10.8747H24.3815V11.8737H21.5725V13.3107H19.7985V7.27473H22.8465V7.84473Z" fill="#424242"/><path d="M24.8979 10.3025C24.8979 8.87953 25.9279 7.12753 28.0139 7.12753C29.9819 7.12753 30.9379 8.65353 30.9379 10.2245C30.9379 11.9455 29.8159 13.4575 27.8139 13.4575C25.8659 13.4575 24.8979 12.0125 24.8979 10.3025ZM29.1729 10.2335C29.1729 9.04953 28.6949 8.16353 27.9359 8.16353C27.1599 8.16353 26.6729 9.04953 26.6729 10.2335C26.6729 11.3915 27.1509 12.4215 27.9359 12.4215C28.6949 12.4215 29.1729 11.3915 29.1729 10.2335Z" fill="#424242"/><path d="M37.1353 10.2242C37.1353 11.9452 35.9853 13.4572 34.0273 13.4572C32.0693 13.4572 31.0603 12.0212 31.0603 10.3022C31.0603 8.87923 32.1073 7.12723 34.1593 7.12723C35.5393 7.12723 36.3843 7.82723 36.8713 8.54923L35.4553 9.42323C35.1373 8.94523 34.7203 8.52723 34.1933 8.52723C33.3703 8.52723 32.8473 9.35823 32.8473 10.2682C32.8473 11.2342 33.3533 12.0882 34.0933 12.0882C34.7033 12.0882 35.1543 11.6612 35.4383 11.2512L36.9163 12.0122C36.3753 12.7882 35.4883 13.4572 34.0273 13.4572C32.0693 13.4572 31.0603 12.0212 31.0603 10.3022C31.0603 8.87923 32.1073 7.12723 34.1593 7.12723C35.5393 7.12723 36.3843 7.82723 36.8713 8.54923L35.4553 9.42323C35.1373 8.94523 34.7203 8.52723 34.1933 8.52723C33.3703 8.52723 32.8473 9.35823 32.8473 10.2682C32.8473 11.2342 33.3533 12.0882 34.0933 12.0882C34.7033 12.0882 35.1543 11.6612 35.4383 11.2512L36.9163 12.0122C36.3753 12.7882 35.4883 13.4572 34.0273 13.4572Z" fill="#424242"/><path d="M43.7193 11.0261L41.3473 7.27414H39.4273L41.9703 11.7731L39.4553 16.3541H41.3753L42.8623 13.7991L44.3493 16.3541H46.2693L43.7193 11.0261Z" fill="#424242"/><path d="M50.4199 10.2242C50.4199 11.9452 49.2699 13.4572 47.3119 13.4572C45.3539 13.4572 44.3449 12.0212 44.3449 10.3022C44.3449 8.87923 45.3919 7.12723 47.4439 7.12723C48.8239 7.12723 49.6689 7.82723 50.1559 8.54923L48.7399 9.42323C48.4219 8.94523 48.0049 8.52723 47.4779 8.52723C46.6549 8.52723 46.1319 9.35823 46.1319 10.2682C46.1319 11.2342 46.6379 12.0882 47.3779 12.0882C47.9879 12.0882 48.4389 11.6612 48.7229 11.2512L50.2009 12.0122C49.6599 12.7882 48.7729 13.4572 47.3119 13.4572C45.3539 13.4572 44.3449 12.0212 44.3449 10.3022C44.3449 8.87923 45.3919 7.12723 47.4439 7.12723C48.8239 7.12723 49.6689 7.82723 50.1559 8.54923L48.7399 9.42323C48.4219 8.94523 48.0049 8.52723 47.4779 8.52723C46.6549 8.52723 46.1319 9.35823 46.1319 10.2682C46.1319 11.2342 46.6379 12.0882 47.3779 12.0882C47.9879 12.0882 48.4389 11.6612 48.7229 11.2512L50.2009 12.0122C49.6599 12.7882 48.7729 13.4572 47.3119 13.4572Z" fill="#424242"/></svg>
                        </Button>
                    </div>
                </div>

                {/* Mobile Footer */}
                 <div className="md:hidden fixed bottom-0 left-0 right-0 bg-background border-t p-4 z-20">
                     <div className="flex justify-between items-center mb-4 px-2">
                        <span className="text-2xl font-bold">₦{product.price.toFixed(2)}</span>
                        <div className="flex items-center gap-2 border rounded-full p-1">
                            <Button size="icon" variant="ghost" className="rounded-full h-8 w-8" onClick={() => setQuantity(q => Math.max(0, q-1))}><Minus/></Button>
                            <span className="w-8 text-center font-bold text-sm">{quantity}</span>
                            <Button size="icon" variant="ghost" className="rounded-full h-8 w-8" onClick={() => setQuantity(q => q + 1)}><Plus/></Button>
                        </div>
                    </div>
                    {isPaymentExpanded && (
                        <div className="py-2 space-y-2">
                             <Button size="lg" variant="secondary" className="h-12 bg-blue-600 text-white hover:bg-blue-700 w-full">Buy with PayPal</Button>
                             <Button size="lg" variant="secondary" className="h-12 bg-purple-600 text-white hover:bg-purple-700 w-full">Buy with Venmo</Button>
                        </div>
                    )}
                    <div className="flex gap-2 relative">
                         <Button
                            size="icon"
                            variant="outline"
                            className="absolute top-1/2 -translate-y-1/2 left-[-7px] h-12 w-12 rounded-full bg-[#4C5562] hover:bg-[#4C5562]/90 text-white border-muted-foreground"
                            onClick={() => router.back()}
                         >
                            <X className="h-6 w-6"/>
                        </Button>
                        <div className="pl-12 w-full flex gap-2">
                            <Button size="lg" className="h-12 bg-[#00C2D1] hover:bg-[#00C2D1]/90 flex-1">Add to cart</Button>
                            <Button size="lg" variant="secondary" className="h-12 bg-black text-white hover:bg-black/80">
                                <span className="mr-2">Buy with</span> <svg width="25" height="10" viewBox="0 0 51 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M7.74297 8.43258L6.23097 9.94458L4.01097 7.74258C4.54497 5.09058 6.70497 3.12258 9.38097 3.12258C12.429 3.12258 14.801 5.37858 14.801 8.35458C14.801 10.389 13.715 11.968 12.041 12.923L7.74297 8.43258Z" fill="#FF5722"/><path d="M14.057 14.8193L12.392 13.1543L11.393 14.1533L13.049 15.8093L11.081 17.7773H17.777V11.0813L14.057 14.8193Z" fill="#FFC107"/><path d="M3.9248 12.2601L2.2598 13.9251L3.2588 14.9241L4.9328 13.2501L6.8918 15.2091V8.5131L3.9248 12.2601Z" fill="#4CAF50"/><path d="M22.8465 7.84473V7.27473H19.7985V13.3107H21.5725V10.8747C21.5725 9.17073 22.4265 8.49873 23.6805 8.49873C23.9535 8.49873 24.1985 8.51573 24.4265 8.55873V7.12773C24.0885 7.06273 23.6355 7.02873 23.2385 7.02873C22.2395 7.02873 21.5725 7.41173 21.5725 8.47273V10.8747H24.3815V11.8737H21.5725V13.3107H19.7985V7.27473H22.8465V7.84473Z" fill="#424242"/><path d="M24.8979 10.3025C24.8979 8.87953 25.9279 7.12753 28.0139 7.12753C29.9819 7.12753 30.9379 8.65353 30.9379 10.2245C30.9379 11.9455 29.8159 13.4575 27.8139 13.4575C25.8659 13.4575 24.8979 12.0125 24.8979 10.3025ZM29.1729 10.2335C29.1729 9.04953 28.6949 8.16353 27.9359 8.16353C27.1599 8.16353 26.6729 9.04953 26.6729 10.2335C26.6729 11.3915 27.1509 12.4215 27.9359 12.4215C28.6949 12.4215 29.1729 11.3915 29.1729 10.2335Z" fill="#424242"/><path d="M37.1353 10.2242C37.1353 11.9452 35.9853 13.4572 34.0273 13.4572C32.0693 13.4572 31.0603 12.0212 31.0603 10.3022C31.0603 8.87923 32.1073 7.12723 34.1593 7.12723C35.5393 7.12723 36.3843 7.82723 36.8713 8.54923L35.4553 9.42323C35.1373 8.94523 34.7203 8.52723 34.1933 8.52723C33.3703 8.52723 32.8473 9.35823 32.8473 10.2682C32.8473 11.2342 33.3533 12.0882 34.0933 12.0882C34.7033 12.0882 35.1543 11.6612 35.4383 11.2512L36.9163 12.0122C36.3753 12.7882 35.4883 13.4572 34.0273 13.4572C32.0693 13.4572 31.0603 12.0212 31.0603 10.3022C31.0603 8.87923 32.1073 7.12723 34.1593 7.12723C35.5393 7.12723 36.3843 7.82723 36.8713 8.54923L35.4553 9.42323C35.1373 8.94523 34.7203 8.52723 34.1933 8.52723C33.3703 8.52723 32.8473 9.35823 32.8473 10.2682C32.8473 11.2342 33.3533 12.0882 34.0933 12.0882C34.7033 12.0882 35.1543 11.6612 35.4383 11.2512L36.9163 12.0122C36.3753 12.7882 35.4883 13.4572 34.0273 13.4572Z" fill="#424242"/><path d="M43.7193 11.0261L41.3473 7.27414H39.4273L41.9703 11.7731L39.4553 16.3541H41.3753L42.8623 13.7991L44.3493 16.3541H46.2693L43.7193 11.0261Z" fill="#424242"/><path d="M50.4199 10.2242C50.4199 11.9452 49.2699 13.4572 47.3119 13.4572C45.3539 13.4572 44.3449 12.0212 44.3449 10.3022C44.3449 8.87923 45.3919 7.12723 47.4439 7.12723C48.8239 7.12723 49.6689 7.82723 50.1559 8.54923L48.7399 9.42323C48.4219 8.94523 48.0049 8.52723 47.4779 8.52723C46.6549 8.52723 46.1319 9.35823 46.1319 10.2682C46.1319 11.2342 46.6379 12.0882 47.3779 12.0882C47.9879 12.0882 48.4389 11.6612 48.7229 11.2512L50.2009 12.0122C49.6599 12.7882 48.7729 13.4572 47.3119 13.4572C45.3539 13.4572 44.3449 12.0212 44.3449 10.3022C44.3449 8.87923 45.3919 7.12723 47.4439 7.12723C48.8239 7.12723 49.6689 7.82723 50.1559 8.54923L48.7399 9.42323C48.4219 8.94523 48.0049 8.52723 47.4779 8.52723C46.6549 8.52723 46.1319 9.35823 46.1319 10.2682C46.1319 11.2342 46.6379 12.0882 47.3779 12.0882C47.9879 12.0882 48.4389 11.6612 48.7229 11.2512L50.2009 12.0122C49.6599 12.7882 48.7729 13.4572 47.3119 13.4572Z" fill="#424242"/></svg>
                            </Button>
                        </div>
                        <Button size="icon" variant="ghost" className="h-12 w-8" onClick={() => setIsPaymentExpanded(!isPaymentExpanded)}>
                            <ChevronUp className={cn("transition-transform", isPaymentExpanded && "rotate-180")} />
                        </Button>
                    </div>
                 </div>
            </div>
        </DialogContent>
    </Dialog>
  )
}
