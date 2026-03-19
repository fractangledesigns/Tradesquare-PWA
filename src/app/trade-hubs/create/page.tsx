
"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { ArrowLeft, Camera, ImagePlus, Shield, Globe, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import Link from "next/link"
import Image from "next/image"
import { CloseButton } from "@/components/ui/close-button"

export default function CreateHubPage() {
    const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
    const [bannerPreview, setBannerPreview] = useState<string | null>(null);
    const router = useRouter();

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, setter: React.Dispatch<React.SetStateAction<string | null>>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setter(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    }

    return (
        <div className="bg-slate-50 min-h-screen">
            <header className="sticky top-0 z-40 w-full bg-background/80 backdrop-blur-sm border-b">
                <div className="container mx-auto h-16 flex items-center justify-between">
                        <h1 className="text-xl font-semibold">Create a Trade Hub</h1>
                        <Button variant="ghost" onClick={() => router.back()}>
                        <CloseButton />
                        <span className="sr-only">Close</span>
                        </Button>
                </div>
            </header>
            <main className="container mx-auto px-4 py-8 max-w-4xl">
                <Card>
                    <CardContent className="p-8 space-y-8">
                        <div className="space-y-2">
                            <Label htmlFor="hub-name">Hub Name</Label>
                            <Input id="hub-name" placeholder="e.g., Lagos Tech Artisans" />
                        </div>
                        
                        <div className="space-y-2">
                            <Label htmlFor="hub-description">Description</Label>
                            <Textarea id="hub-description" placeholder="What is your hub about? Who should join?" className="min-h-[100px]" />
                        </div>

                        <div className="space-y-4">
                            <Label>Hub Images</Label>
                            <div className="grid md:grid-cols-[1fr_2fr] gap-4">
                                <div className="space-y-2">
                                    <Label className="text-xs text-muted-foreground">Avatar (1:1 Ratio)</Label>
                                    <div className="aspect-square bg-slate-100 rounded-lg flex items-center justify-center relative overflow-hidden">
                                        {avatarPreview ? (
                                            <Image src={avatarPreview} alt="Avatar preview" layout="fill" objectFit="cover" />
                                        ) : (
                                            <ImagePlus className="w-10 h-10 text-slate-400" />
                                        )}
                                        <label htmlFor="avatar-upload" className="absolute inset-0 bg-black/30 flex items-center justify-center text-white opacity-0 hover:opacity-100 cursor-pointer transition-opacity">
                                            <Camera />
                                        </label>
                                        <input id="avatar-upload" type="file" accept="image/*" className="hidden" onChange={e => handleFileChange(e, setAvatarPreview)} />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                     <Label className="text-xs text-muted-foreground">Banner (4:1 Ratio)</Label>
                                     <div className="aspect-[4/1] bg-slate-100 rounded-lg flex items-center justify-center relative overflow-hidden">
                                         {bannerPreview ? (
                                            <Image src={bannerPreview} alt="Banner preview" layout="fill" objectFit="cover" />
                                        ) : (
                                            <ImagePlus className="w-10 h-10 text-slate-400" />
                                        )}
                                        <label htmlFor="banner-upload" className="absolute inset-0 bg-black/30 flex items-center justify-center text-white opacity-0 hover:opacity-100 cursor-pointer transition-opacity">
                                            <Camera />
                                        </label>
                                        <input id="banner-upload" type="file" accept="image/*" className="hidden" onChange={e => handleFileChange(e, setBannerPreview)} />
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <Label>Hub Privacy</Label>
                             <RadioGroup defaultValue="public" className="grid md:grid-cols-2 gap-4">
                                <div>
                                    <RadioGroupItem value="public" id="public" className="peer sr-only" />
                                    <Label htmlFor="public" className="flex items-center gap-4 rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                                        <Globe className="w-6 h-6" />
                                        <div>
                                            <p className="font-semibold">Public</p>
                                            <p className="text-sm text-muted-foreground">Anyone can view, post, and comment.</p>
                                        </div>
                                    </Label>
                                </div>
                                <div>
                                    <RadioGroupItem value="private" id="private" className="peer sr-only" />
                                    <Label htmlFor="private" className="flex items-center gap-4 rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                                        <Shield className="w-6 h-6" />
                                         <div>
                                            <p className="font-semibold">Private</p>
                                            <p className="text-sm text-muted-foreground">Only members can see who's in the hub and what they post.</p>
                                        </div>
                                    </Label>
                                </div>
                            </RadioGroup>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="hub-rules">Rules (Optional)</Label>
                            <Textarea id="hub-rules" placeholder="1. Be respectful...
2. No spam...
3." className="min-h-[120px]" />
                        </div>

                        <div className="flex justify-end pt-4">
                            <Button size="lg">Create Hub</Button>
                        </div>

                    </CardContent>
                </Card>
            </main>
        </div>
    )
}
