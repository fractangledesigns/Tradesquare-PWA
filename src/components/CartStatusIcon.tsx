
"use client";

import { ShoppingCart } from 'lucide-react';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { cn } from '@/lib/utils';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './ui/tooltip';

type OrderStatus = 'delivered' | 'in-transit' | 'pending';
type Order = { status: OrderStatus };

type CartStatusIconProps = {
  orders: Order[];
  itemCount: number;
};

const RADIUS = 18;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

const OrderStatusRing = ({ orders }: { orders: Order[] }) => {
    if (orders.length === 0) {
        return <circle cx="20" cy="20" r={RADIUS} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="2"/>;
    }

    const totalOrders = orders.length;
    const strokeLength = (CIRCUMFERENCE / totalOrders) * 0.8;
    
    const getSegmentColor = (status: OrderStatus) => {
        switch (status) {
            case 'delivered': return '#36D4D3'; // Green
            case 'in-transit': return '#FFB347'; // Orange
            default: return 'rgba(170, 182, 182, 0.3)'; // Grey for pending
        }
    };

    return (
        <>
            <circle cx="20" cy="20" r={RADIUS} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="2"/>
            {orders.map((order, index) => {
                const startAngle = (index / totalOrders) * 360;
                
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


export function CartStatusIcon({ orders, itemCount }: CartStatusIconProps) {
  const transitCount = orders.filter(o => o.status === 'in-transit').length;
  const deliveredCount = orders.filter(o => o.status === 'delivered').length;

  const tooltipText = () => {
    if (orders.length === 0) return 'No active orders';
    const parts = [];
    if (transitCount > 0) parts.push(`${transitCount} in transit`);
    if (deliveredCount > 0) parts.push(`${deliveredCount} delivered`);
    return parts.join(', ');
  }

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <div className="relative w-12 h-12 cursor-pointer group">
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
        </TooltipTrigger>
        <TooltipContent side="bottom">
          <p>{tooltipText()}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
