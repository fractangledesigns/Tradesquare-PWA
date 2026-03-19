

"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { CloseButton } from "@/components/ui/close-button"
import { UploadCloud, X, Camera } from "lucide-react"

export default function ProfileSettingsPage() {
    const router = useRouter();
    const [avatarPreview, setAvatarPreview] = useState<string | null>("https://picsum.photos/128/128?random=1");

    const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setAvatarPreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <main className="flex-1 md:p-6 overflow-y-auto bg-slate-50 min-h-screen">
            <header className="sticky top-0 z-40 w-full bg-background/80 backdrop-blur-sm border-b">
                <div className="container mx-auto h-16 flex items-center justify-between">
                        <h1 className="text-xl font-semibold">Profile Settings</h1>
                        <Button variant="ghost" onClick={() => router.back()}>
                        <CloseButton />
                        <span className="sr-only">Close</span>
                        </Button>
                </div>
            </header>
            <div className="max-w-4xl mx-auto py-8 px-4 md:px-0 space-y-8 pb-24">
                <Card>
                    <CardHeader>
                        <CardTitle>Public Profile</CardTitle>
                        <CardDescription>This information will be displayed publicly on your profile.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="grid md:grid-cols-3 gap-8 items-start">
                            <div className="md:col-span-1 space-y-2">
                                <Label>Profile Photo</Label>
                                <div className="aspect-square bg-muted rounded-full flex items-center justify-center relative overflow-hidden w-40 h-40 mx-auto">
                                    <input id="avatar-upload" type="file" className="hidden" accept="image/*" onChange={handleAvatarChange} />
                                    {avatarPreview ? (
                                        <>
                                            <Image src={avatarPreview} alt="Avatar Preview" layout="fill" objectFit="cover" />
                                            <label htmlFor="avatar-upload" className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity cursor-pointer">
                                                <Button variant="outline" size="sm" className="bg-white/80 hover:bg-white text-black">
                                                    <Camera className="mr-2 h-4 w-4" /> Change
                                                </Button>
                                            </label>
                                        </>
                                    ) : (
                                        <label htmlFor="avatar-upload" className="flex flex-col items-center justify-center text-center p-4 border-2 border-dashed rounded-full cursor-pointer hover:bg-accent w-full h-full">
                                            <UploadCloud className="w-8 h-8 text-gray-400" />
                                            <span className="text-sm mt-2">Upload Photo</span>
                                        </label>
                                    )}
                                </div>
                            </div>
                            <div className="md:col-span-2 space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="firstName">First Name</Label>
                                        <Input id="firstName" defaultValue="John" />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="lastName">Last Name</Label>
                                        <Input id="lastName" defaultValue="Doe" />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="username">Username</Label>
                                    <Input id="username" defaultValue="john-doe" />
                                </div>
                                 <div className="space-y-2">
                                    <Label htmlFor="bio">About Me</Label>
                                    <Textarea id="bio" placeholder="Tell us a little bit about yourself" className="min-h-[100px]" defaultValue="Passionate about handcrafted goods and unique finds."/>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                 <Card>
                    <CardHeader>
                        <CardTitle>Account Settings</CardTitle>
                        <CardDescription>Manage your account settings and preferences.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="space-y-2">
                            <Label htmlFor="email">Email Address</Label>
                            <Input id="email" type="email" defaultValue="john.doe@example.com" />
                        </div>
                        <div className="space-y-4">
                            <Label>Password</Label>
                            <div>
                                <Button variant="outline">Change Password</Button>
                            </div>
                        </div>
                         <div className="flex items-center justify-between rounded-lg border p-4">
                            <div>
                                <h4 className="font-medium">Two-Factor Authentication</h4>
                                <p className="text-sm text-muted-foreground">Add an extra layer of security to your account.</p>
                            </div>
                            <Switch />
                        </div>
                    </CardContent>
                </Card>

                <div className="flex justify-end">
                    <Button>Save Changes</Button>
                </div>
            </div>
        </main>
    )
}
