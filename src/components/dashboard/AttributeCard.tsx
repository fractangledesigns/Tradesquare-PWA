
"use client"

import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { X, PlusCircle } from 'lucide-react';

export type Attribute = {
    id: number;
    name: string;
    values: string[];
    forVariations: boolean;
};

type AttributeCardProps = {
    attribute: Attribute;
    onUpdate: (id: number, updatedAttribute: Attribute) => void;
    onRemove: (id: number) => void;
};

export function AttributeCard({ attribute, onUpdate, onRemove }: AttributeCardProps) {
    const [valueInput, setValueInput] = useState('');

    const handleValueInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter' || e.key === ',') {
            e.preventDefault();
            const newValue = valueInput.trim();
            if (newValue && !attribute.values.includes(newValue)) {
                onUpdate(attribute.id, { ...attribute, values: [...attribute.values, newValue] });
            }
            setValueInput('');
        }
    };

    const removeValue = (valueToRemove: string) => {
        onUpdate(attribute.id, { ...attribute, values: attribute.values.filter(val => val !== valueToRemove) });
    };

    return (
        <div className="p-4 border rounded-md space-y-4">
            <div className="flex justify-between items-start">
                <div className="space-y-2 flex-grow pr-4">
                    <Label htmlFor={`attr-name-${attribute.id}`}>Attribute Name</Label>
                    <Input
                        id={`attr-name-${attribute.id}`}
                        placeholder="e.g., Size"
                        value={attribute.name}
                        onChange={(e) => onUpdate(attribute.id, { ...attribute, name: e.target.value })}
                    />
                </div>
                <Button variant="ghost" size="icon" className="mt-1" onClick={() => onRemove(attribute.id)}>
                    <X className="h-4 w-4" />
                </Button>
            </div>
            <div className="space-y-2">
                <Label htmlFor={`attr-values-${attribute.id}`}>Values (comma or enter-separated)</Label>
                <div className="flex items-center flex-wrap gap-2 p-2 border rounded-md min-h-10">
                    {attribute.values.map(val => (
                        <Badge key={val} variant="secondary">
                            {val}
                            <button onClick={() => removeValue(val)} className="ml-1 rounded-full hover:bg-black/10 p-0.5">
                                <X className="w-3 h-3" />
                            </button>
                        </Badge>
                    ))}
                    <Input
                        id={`attr-values-${attribute.id}`}
                        placeholder="e.g., Small, Medium, Large"
                        className="border-none p-0 h-auto flex-1 min-w-[120px] focus-visible:ring-0"
                        value={valueInput}
                        onChange={(e) => setValueInput(e.target.value)}
                        onKeyDown={handleValueInputKeyDown}
                    />
                </div>
            </div>
            <div className="flex items-center space-x-2">
                <Switch
                    id={`attr-variation-${attribute.id}`}
                    checked={attribute.forVariations}
                    onCheckedChange={(checked) => onUpdate(attribute.id, { ...attribute, forVariations: checked })}
                />
                <Label htmlFor={`attr-variation-${attribute.id}`}>Use for variations</Label>
            </div>
        </div>
    );
}

    
