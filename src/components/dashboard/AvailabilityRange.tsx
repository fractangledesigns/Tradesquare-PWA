
"use client"

import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon, Clock, GripVertical, HelpCircle, Trash2, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '../ui/tooltip';

type RangeRule = {
    id: number;
    type: 'range_of_days' | 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday' | 'date_range' | 'date_range_with_time';
    from: string | Date | null;
    to: string | Date | null;
    fromTime?: string;
    toTime?: string;
    bookable: 'yes' | 'no';
    priority: number;
}

const rangeTypeOptions = [
    { value: 'range_of_days', label: 'Range of days' },
    { value: 'date_range', label: 'Date range' },
    { value: 'date_range_with_time', label: 'Date Range with time' },
    { value: 'monday', label: 'Monday' },
    { value: 'tuesday', label: 'Tuesday' },
    { value: 'wednesday', label: 'Wednesday' },
    { value: 'thursday', label: 'Thursday' },
    { value: 'friday', label: 'Friday' },
    { value: 'saturday', label: 'Saturday' },
    { value: 'sunday', label: 'Sunday' },
];

const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];


export function AvailabilityRange() {
  const [rules, setRules] = useState<RangeRule[]>([
    { id: 1, type: 'range_of_days', from: 'Monday', to: 'Friday', bookable: 'yes', priority: 10 }
  ]);

  const addRule = () => {
    const newRule: RangeRule = {
        id: Date.now(),
        type: 'date_range',
        from: new Date(),
        to: new Date(),
        fromTime: '09:00',
        toTime: '17:00',
        bookable: 'no',
        priority: 10
    };
    setRules(prev => [...prev, newRule]);
  }

  const removeRule = (id: number) => {
    setRules(prev => prev.filter(rule => rule.id !== id));
  }

  const updateRule = (id: number, updatedFields: Partial<RangeRule>) => {
    setRules(prev => prev.map(rule => rule.id === id ? { ...rule, ...updatedFields } : rule));
  }
  
  const RangeInput = ({ rule }: { rule: RangeRule }) => {
    switch (rule.type) {
        case 'range_of_days':
            return (
                <div className="flex items-center gap-2">
                    <Select value={rule.from as string} onValueChange={(val) => updateRule(rule.id, { from: val })}>
                        <SelectTrigger className="w-[140px]"><SelectValue /></SelectTrigger>
                        <SelectContent>{daysOfWeek.map(day => <SelectItem key={day} value={day}>{day}</SelectItem>)}</SelectContent>
                    </Select>
                    <span>to</span>
                     <Select value={rule.to as string} onValueChange={(val) => updateRule(rule.id, { to: val })}>
                        <SelectTrigger className="w-[140px]"><SelectValue /></SelectTrigger>
                        <SelectContent>{daysOfWeek.map(day => <SelectItem key={day} value={day}>{day}</SelectItem>)}</SelectContent>
                    </Select>
                </div>
            )
        case 'date_range':
            return (
                <div className="flex items-center gap-2">
                    <Popover>
                        <PopoverTrigger asChild>
                            <Button variant="outline" className="w-[140px] justify-start text-left font-normal"><CalendarIcon className="mr-2 h-4 w-4" />{rule.from ? format(rule.from as Date, 'PPP') : <span>Pick a date</span>}</Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0"><Calendar mode="single" selected={rule.from as Date} onSelect={(date) => updateRule(rule.id, { from: date || null })} initialFocus /></PopoverContent>
                    </Popover>
                    <span>to</span>
                    <Popover>
                        <PopoverTrigger asChild>
                           <Button variant="outline" className="w-[140px] justify-start text-left font-normal"><CalendarIcon className="mr-2 h-4 w-4" />{rule.to ? format(rule.to as Date, 'PPP') : <span>Pick a date</span>}</Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0"><Calendar mode="single" selected={rule.to as Date} onSelect={(date) => updateRule(rule.id, { to: date || null })} initialFocus /></PopoverContent>
                    </Popover>
                </div>
            )
        case 'date_range_with_time':
             return (
                <div className="flex items-start gap-4">
                    <div className="flex flex-col gap-2">
                        <Popover>
                            <PopoverTrigger asChild>
                                <Button variant="outline" className="w-full justify-start text-left font-normal"><CalendarIcon className="mr-2 h-4 w-4" />{rule.from ? format(rule.from as Date, 'PPP') : <span>From Date</span>}</Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0"><Calendar mode="single" selected={rule.from as Date} onSelect={(date) => updateRule(rule.id, { from: date || null })} initialFocus /></PopoverContent>
                        </Popover>
                        <Input type="time" value={rule.fromTime} onChange={(e) => updateRule(rule.id, { fromTime: e.target.value })}/>
                    </div>
                    <div className="pt-8 text-muted-foreground">to</div>
                     <div className="flex flex-col gap-2">
                        <Popover>
                            <PopoverTrigger asChild>
                            <Button variant="outline" className="w-full justify-start text-left font-normal"><CalendarIcon className="mr-2 h-4 w-4" />{rule.to ? format(rule.to as Date, 'PPP') : <span>To Date</span>}</Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0"><Calendar mode="single" selected={rule.to as Date} onSelect={(date) => updateRule(rule.id, { to: date || null })} initialFocus /></PopoverContent>
                        </Popover>
                        <Input type="time" value={rule.toTime} onChange={(e) => updateRule(rule.id, { toTime: e.target.value })}/>
                    </div>
                </div>
            )
        case 'monday':
        case 'tuesday':
        case 'wednesday':
        case 'thursday':
        case 'friday':
        case 'saturday':
        case 'sunday':
            return (
                 <div className="flex items-center gap-2">
                    <Input type="time" className="w-[140px]" value={rule.fromTime} onChange={(e) => updateRule(rule.id, { fromTime: e.target.value })}/>
                    <span>to</span>
                    <Input type="time" className="w-[140px]" value={rule.toTime} onChange={(e) => updateRule(rule.id, { toTime: e.target.value })}/>
                </div>
            )
        default:
            return null;
    }
  }

  return (
    <div className="border rounded-lg p-4">
        <Table>
            <TableBody>
                {rules.map(rule => (
                    <TableRow key={rule.id} className="hover:bg-transparent">
                        <TableCell className="p-2 w-10 align-top">
                           <GripVertical className="h-5 w-5 text-muted-foreground cursor-move" />
                        </TableCell>
                        <TableCell className="p-2 align-top">
                            <div className="text-xs font-medium mb-1">Range type</div>
                             <Select value={rule.type} onValueChange={(val) => updateRule(rule.id, { type: val as any })}>
                                <SelectTrigger className="w-[180px]"><SelectValue /></SelectTrigger>
                                <SelectContent>{rangeTypeOptions.map(opt => <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>)}</SelectContent>
                            </Select>
                        </TableCell>
                        <TableCell className="p-2 align-top">
                            <div className="text-xs font-medium mb-1">Range</div>
                            <RangeInput rule={rule} />
                        </TableCell>
                        <TableCell className="p-2 align-top">
                            <div className="text-xs font-medium mb-1 flex items-center gap-1">Bookable <TooltipProvider><Tooltip><TooltipTrigger asChild><button><HelpCircle className="w-3 h-3"/></button></TooltipTrigger><TooltipContent><p>Is this range bookable by customers?</p></TooltipContent></Tooltip></TooltipProvider></div>
                            <Select value={rule.bookable} onValueChange={(val) => updateRule(rule.id, { bookable: val as any })}>
                                <SelectTrigger className="w-[80px]"><SelectValue /></SelectTrigger>
                                <SelectContent><SelectItem value="yes">Yes</SelectItem><SelectItem value="no">No</SelectItem></SelectContent>
                            </Select>
                        </TableCell>
                         <TableCell className="p-2 align-top">
                            <div className="text-xs font-medium mb-1 flex items-center gap-1">Priority <TooltipProvider><Tooltip><TooltipTrigger asChild><button><HelpCircle className="w-3 h-3"/></button></TooltipTrigger><TooltipContent><p>Higher numbers override lower ones.</p></TooltipContent></Tooltip></TooltipProvider></div>
                             <Input type="number" className="w-[80px]" value={rule.priority} onChange={(e) => updateRule(rule.id, { priority: parseInt(e.target.value) || 10 })} />
                        </TableCell>
                        <TableCell className="p-2 align-top">
                             <Button variant="ghost" size="icon" className="mt-5" onClick={() => removeRule(rule.id)}><X className="w-4 h-4" /></Button>
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
         <div className="mt-4 flex justify-between items-center">
            <p className="text-xs text-muted-foreground max-w-sm">Rules with lower numbers will execute first. Rules further down this table with the same priority will also execute first.</p>
            <Button onClick={addRule}>Add Range</Button>
        </div>
    </div>
  )
}
