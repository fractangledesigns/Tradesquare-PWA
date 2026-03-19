
"use client"

import * as React from "react";
import { ShoppingCart, Package, Trash2, Minus, Plus, CheckCircle, X } from 'lucide-react';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { cn } from '@/lib/utils';
import { Separator } from './ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import Image from 'next/image';
import Link from 'next/link';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './ui/tooltip';
import { useIsMobile } from "@/hooks/use-mobile";
import { Drawer, DrawerContent, DrawerTrigger, DrawerHeader, DrawerTitle, DrawerDescription } from "./ui/drawer";


type OrderStatus = 'delivered' | 'in-transit' | 'pending';
type Order = { status: OrderStatus };

type CartStatusWidgetProps = {
  orders: Order[];
  itemCount: number;
};

const RADIUS = 18;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

const OrderStatusRing = ({ orders }: { orders: Order[] }) => {
    if (orders.length === 0) {
        return <circle cx="20" cy="20" r={RADIUS} fill="none" stroke="hsl(var(--border))" strokeWidth="2"/>;
    }

    const totalOrders = orders.length;
    const strokeLength = (CIRCUMFERENCE / totalOrders) * 0.8;
    
    const getSegmentColor = (status: OrderStatus) => {
        switch (status) {
            case 'delivered': return 'hsl(var(--primary))';
            case 'in-transit': return 'hsl(var(--accent-foreground))';
            default: return 'hsl(var(--muted-foreground))';
        }
    };

    return (
        <>
            <circle cx="20" cy="20" r={RADIUS} fill="none" stroke="hsl(var(--border))" strokeWidth="2"/>
            {orders.map((order, index) => {
                
                return (
                    <circle
                        key={index}
                        cx="20"
                        cy="20"
                        r={RADIUS}
                        fill="none"
                        stroke={getSegmentColor(order.status)}
                        strokeWidth="2.5"
                        strokeDasharray={`${strokeLength} ${CIRCUMFERENCE - strokeLength}`}
                        strokeDashoffset={-CIRCUMFERENCE * (index / totalOrders)}
                        strokeLinecap="round"
                        className={cn(order.status === 'in-transit' && 'animate-pulse-stroke')}
                    />
                );
            })}
        </>
    )
}

const mockCarts = [
    {
        storeName: 'Cakelyn',
        storeSlug: 'cakelyn',
        storeLogo: 'https://placehold.co/40x40.png',
        items: [
            { id: 'c1', name: 'Red Velvet Cake', price: 80.00, quantity: 1, imageUrl: 'https://placehold.co/64x64.png', imageHint: 'red velvet cake' },
            { id: 'c4', name: 'Caramel Butterscotch Cake', price: 55.00, quantity: 2, imageUrl: 'https://placehold.co/64x64.png', imageHint: 'caramel cake' },
        ]
    },
    {
        storeName: 'ClayWorks',
        storeSlug: 'clayworks',
        storeLogo: 'https://placehold.co/40x40.png',
        items: [
            { id: '1', name: 'Handcrafted Ceramic Mug', price: 25.00, quantity: 4, imageUrl: 'https://placehold.co/64x64.png', imageHint: 'ceramic mug' },
        ]
    }
];

const mockDeliveries = {
    inProgress: [
        { id: 'c2', name: 'Carrot Cake', storeName: 'Cakelyn', imageUrl: 'https://placehold.co/64x64.png', imageHint: 'carrot cake', status: 'in-transit', deliveryEstimate: 'Arrives tomorrow' },
        { id: '5', name: 'Minimalist Clay Vase', storeName: 'ClayWorks', imageUrl: 'https://placehold.co/64x64.png', imageHint: 'clay vase', status: 'pending', deliveryEstimate: 'Ships in 2 days' },
    ],
    delivered: [
        { id: 'p1', name: 'Vintage Leather Journal', storeName: 'Paper & Quill', imageUrl: 'https://placehold.co/64x64.png', imageHint: 'leather journal', status: 'delivered', deliveryEstimate: 'Delivered on Nov 15' },
    ]
};

const CartContent = ({ onClose }: { onClose?: () => void }) => {
    const totalCartItems = mockCarts.reduce((acc, cart) => acc + cart.items.length, 0);
    const totalDeliveries = mockDeliveries.inProgress.length;

    return (
        <div className="flex flex-col h-full bg-background rounded-l-xl">
            <div className="p-4 border-b flex items-center justify-between">
                <h2 className="text-lg font-semibold">Shopping Cart & Deliveries</h2>
                {onClose && (
                    <Button variant="ghost" size="icon" onClick={onClose}>
                        <X className="h-4 w-4" />
                    </Button>
                )}
            </div>
            <Tabs defaultValue="carts" className="w-full flex-1 flex flex-col h-full overflow-hidden">
                <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="carts">
                        <ShoppingCart className="w-4 h-4 mr-2" />
                        Carts
                        <Badge variant="secondary" className="ml-2">{totalCartItems}</Badge>
                    </TabsTrigger>
                    <TabsTrigger value="deliveries">
                        <Package className="w-4 h-4 mr-2" />
                        Deliveries
                        <Badge variant="secondary" className="ml-2">{totalDeliveries}</Badge>
                    </TabsTrigger>
                </TabsList>
                <TabsContent value="carts" className="flex-1 overflow-y-auto mt-0">
                    <div className="p-4 space-y-4">
                        {mockCarts.map(cart => (
                            <div key={cart.storeSlug}>
                                <div className="flex items-center gap-2 mb-2">
                                    <Image src={cart.storeLogo} alt={cart.storeName} width={24} height={24} className="rounded-full" />
                                    <h4 className="font-semibold">{cart.storeName}</h4>
                                </div>
                                <div className="space-y-2">
                                    {cart.items.map(item => (
                                        <div key={item.id} className="flex items-center gap-3 text-sm">
                                            <Image src={item.imageUrl} alt={item.name} width={48} height={48} className="rounded-md border" data-ai-hint={item.imageHint}/>
                                            <div className="flex-1">
                                                <p className="truncate">{item.name}</p>
                                                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                                    <button><Minus className="w-3 h-3"/></button>
                                                    <span>{item.quantity}</span>
                                                    <button><Plus className="w-3 h-3"/></button>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <p className="font-medium">${(item.price * item.quantity).toFixed(2)}</p>
                                                <button><Trash2 className="w-3 h-3 text-destructive mt-1"/></button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            <Separator className="my-4"/>
                            <div className="flex justify-between font-semibold">
                                <span>Subtotal</span>
                                <span>${cart.items.reduce((acc, item) => acc + item.price * item.quantity, 0).toFixed(2)}</span>
                            </div>
                            <Button className="w-full mt-2" size="sm" asChild><Link href="#">Checkout from {cart.storeName}</Link></Button>
                            </div>
                        ))}
                    </div>
                </TabsContent>
                <TabsContent value="deliveries" className="flex-1 p-4 space-y-4 overflow-y-auto mt-0">
                    <div>
                        <h4 className="font-semibold text-sm mb-2">In Progress</h4>
                        {mockDeliveries.inProgress.map(item => (
                            <div key={item.id} className="flex items-center gap-3 text-sm mb-2">
                                <Image src={item.imageUrl} alt={item.name} width={48} height={48} className="rounded-md border" data-ai-hint={item.imageHint}/>
                                <div className="flex-1">
                                    <p className="font-medium truncate">{item.name}</p>
                                    <p className="text-xs text-muted-foreground">from {item.storeName}</p>
                                    <p className={cn("text-xs font-semibold", item.status === 'in-transit' ? 'text-orange-500' : 'text-gray-500')}>{item.deliveryEstimate}</p>
                                </div>
                                <Button variant="outline" size="sm">Track</Button>
                            </div>
                        ))}
                    </div>
                    <Separator />
                    <div>
                        <h4 className="font-semibold text-sm mb-2">Delivered</h4>
                        {mockDeliveries.delivered.map(item => (
                            <div key={item.id} className="flex items-center gap-3 text-sm mb-2">
                                <Image src={item.imageUrl} alt={item.name} width={48} height={48} className="rounded-md border" data-ai-hint={item.imageHint}/>
                                <div className="flex-1">
                                    <p className="font-medium truncate">{item.name}</p>
                                    <p className="text-xs text-muted-foreground">from {item.storeName}</p>
                                    <div className="flex items-center gap-1 text-xs text-green-600">
                                       <CheckCircle className="w-3 h-3" />
                                       <span>{item.deliveryEstimate}</span>
                                    </div>
                                </div>
                                <Button variant="secondary" size="sm">Details</Button>
                            </div>
                        ))}
                    </div>
                </TabsContent>
            </Tabs>
        </div>
    )
}

export function CartStatusWidget({ orders, itemCount }: CartStatusWidgetProps) {
  const isMobile = useIsMobile();
  const [isCartOpen, setIsCartOpen] = React.useState(false);
  const transitCount = orders.filter(o => o.status === 'in-transit').length;
  const deliveredCount = orders.filter(o => o.status === 'delivered').length;

  const tooltipText = () => {
    if (orders.length === 0) return 'No active orders';
    const parts = [];
    if (transitCount > 0) parts.push(`${transitCount} in transit`);
    if (deliveredCount > 0) parts.push(`${deliveredCount} delivered`);
    return parts.join(', ');
  }

  const CartIcon = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>((props, ref) => (
     <div className="relative w-12 h-12 cursor-pointer group" ref={ref} {...props} onClick={() => setIsCartOpen(true)}>
        <div className="relative w-full h-full flex flex-col items-center justify-center">
            <svg className="absolute w-full h-full" viewBox="0 0 40 40" style={{transform: 'rotate(-90deg)'}}>
            <OrderStatusRing orders={orders} />
            </svg>
            
            <ShoppingCart className="w-5 h-5 text-foreground z-10 relative" />
            
            {itemCount > 0 && (
            <Badge className="absolute bottom-1 left-1/2 -translate-x-1/2 h-5 w-5 justify-center p-0 bg-red-600 text-white rounded-full z-20 border-2 border-background group-hover:border-accent text-xs">
                {itemCount}
            </Badge>
            )}
        </div>
    </div>
  ));
  CartIcon.displayName = "CartIcon";

  if (isMobile) {
      return (
        <Drawer open={isCartOpen} onOpenChange={setIsCartOpen} direction="bottom">
            <DrawerTrigger asChild>
                <CartIcon />
            </DrawerTrigger>
            <DrawerContent 
                className="bg-transparent flex flex-col outline-none border-none p-0 fixed bottom-0 left-0 right-0 max-h-[90%] rounded-t-[10px]"
            >
                <DrawerHeader className="sr-only">
                    <DrawerTitle>Shopping Cart</DrawerTitle>
                    <DrawerDescription>View your items and deliveries.</DrawerDescription>
                </DrawerHeader>
                <CartContent onClose={() => setIsCartOpen(false)} />
            </DrawerContent>
        </Drawer>
      )
  }
  
  return (
    <>
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <CartIcon />
          </TooltipTrigger>
          <TooltipContent side="left">
            <p>{tooltipText()}</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>

      {isCartOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-40 animate-in fade-in-0"
          onClick={() => setIsCartOpen(false)}
        />
      )}
      <div
        className={cn(
          "fixed top-0 h-screen w-80 bg-background shadow-lg z-50 transition-all duration-300 ease-in-out rounded-l-xl",
          isCartOpen ? "right-20" : "-right-80"
        )}
      >
        <CartContent onClose={() => setIsCartOpen(false)} />
      </div>
    </>
  );
}
