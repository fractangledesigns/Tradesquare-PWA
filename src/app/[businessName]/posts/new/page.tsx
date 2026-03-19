
"use client"

import React, { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover"
import {
  UploadCloud,
  X,
  PlusCircle,
  CalendarIcon,
  Video,
  Image as ImageIcon
} from "lucide-react"
import { cn } from "@/lib/utils"
import { format } from "date-fns"
import Image from "next/image"
import { CloseButton } from "@/components/ui/close-button"

export default function NewPostPage() {
    const router = useRouter();
    const [mediaFiles, setMediaFiles] = useState<File[]>([]);
    const [scheduleDate, setScheduleDate] = useState<Date>();

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            setMediaFiles(Array.from(e.target.files));
        }
    };

    return (
        <main className="flex-1 md:p-6 overflow-y-auto bg-slate-50 min-h-screen">
            <header className="sticky top-0 z-40 w-full bg-background/80 backdrop-blur-sm border-b">
                <div className="container mx-auto h-16 flex items-center justify-between">
                        <h1 className="text-xl font-semibold">Create a New Post</h1>
                        <Button variant="ghost" onClick={() => router.back()}>
                        <CloseButton />
                        <span className="sr-only">Close</span>
                        </Button>
                </div>
            </header>
            <div className="max-w-4xl mx-auto py-8 px-4 md:px-0">
                <Card>
                    <CardContent className="p-6 space-y-6">
                        <div className="space-y-2">
                            <Label htmlFor="post-title">Title (Optional)</Label>
                            <Input id="post-title" placeholder="e.g., New Summer Collection is Here!" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="post-content">Content</Label>
                            <Textarea id="post-content" placeholder="What's on your mind?" className="min-h-[150px]" />
                        </div>
                        <div className="space-y-2">
                            <Label>Media (Images or Video)</Label>
                            <div className="flex items-center justify-center w-full">
                                <label htmlFor="media-upload" className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100">
                                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                        <UploadCloud className="w-8 h-8 mb-2 text-gray-500" />
                                        <p className="mb-2 text-sm text-gray-500"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                                    </div>
                                    <input id="media-upload" type="file" multiple className="hidden" onChange={handleFileChange} />
                                </label>
                            </div>
                            {mediaFiles.length > 0 && (
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-2">
                                    {mediaFiles.map((file, index) => (
                                        <div key={index} className="relative group">
                                            {file.type.startsWith('image/') ? (
                                                <Image src={URL.createObjectURL(file)} alt={`preview-${index}`} width={200} height={200} className="rounded-md object-cover w-full aspect-square" />
                                            ) : (
                                                <div className="w-full aspect-square bg-black rounded-md flex items-center justify-center">
                                                    <Video className="w-8 h-8 text-white"/>
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="schedule-date">Schedule Post (Optional)</Label>
                             <Popover>
                                <PopoverTrigger asChild>
                                <Button
                                    variant={"outline"}
                                    className={cn(
                                    "w-full justify-start text-left font-normal",
                                    !scheduleDate && "text-muted-foreground"
                                    )}
                                >
                                    <CalendarIcon className="mr-2 h-4 w-4" />
                                    {scheduleDate ? format(scheduleDate, "PPP") : <span>Publish immediately</span>}
                                </Button>
                                </PopoverTrigger>
                                <PopoverContent className="w-auto p-0">
                                <Calendar
                                    mode="single"
                                    selected={scheduleDate}
                                    onSelect={setScheduleDate}
                                    initialFocus
                                />
                                </PopoverContent>
                            </Popover>
                        </div>

                         <div className="flex justify-end gap-2 pt-4">
                            <Button variant="outline">Save Draft</Button>
                            <Button>Publish Post</Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </main>
    )
}
