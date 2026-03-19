
"use client"

import { useState } from 'react';
import Link from 'next/link';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { ArrowLeft, ThumbsUp, MessageCircle, Heart, MoreVertical, Send } from 'lucide-react';
import { slugify } from '@/lib/utils';
import { Separator } from '@/components/ui/separator';

const hubData = {
    id: "naija-business-hub",
    name: "Naija Business Hub",
    posts: [
        {
            id: 1,
            author: "Tunde O.",
            avatar: "https://placehold.co/40x40.png",
            time: "2 hours ago",
            content: "Just launched my new line of handcrafted leather bags! Check them out at my store page. #MadeInNigeria",
            likes: 15,
            comments: 4,
            commentsData: [
                { id: 1, author: "Chioma E.", avatar: "https://placehold.co/40x40.png", text: "Wow, these look amazing! 🔥" },
                { id: 2, author: "Admin", avatar: "https://placehold.co/40x40.png", text: "Great work, Tunde! Keep it up." },
            ]
        },
        {
            id: 2,
            author: "Chioma E.",
            avatar: "https://placehold.co/40x40.png",
            time: "5 hours ago",
            content: "Looking for a reliable supplier for Aso-Oke fabric. Any recommendations? 🤔",
            likes: 8,
            comments: 12,
            commentsData: [
                { id: 1, author: "Aso-Oke Palace", avatar: "https://placehold.co/40x40.png", text: "We can supply you with the best quality Aso-Oke. Send us a DM!" }
            ]
        },
    ],
};

export default function PostPage({ params }: { params: { hubId: string, postId: string } }) {
    const { hubId, postId } = params;
    const post = hubData.posts.find(p => p.id === parseInt(postId));
    const [newComment, setNewComment] = useState("");

    if (!post) {
        return (
            <div className="container mx-auto px-4 py-8 text-center">
                <h1 className="text-2xl font-bold">Post not found</h1>
                <Link href={`/trade-hubs/${hubId}`}><Button variant="link" className="mt-4">Back to Hub</Button></Link>
            </div>
        );
    }
    
    const handleCommentSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Handle comment submission logic
        console.log("New comment:", newComment);
        setNewComment("");
    }

    return (
        <div className="bg-slate-50 min-h-screen">
            <header className="bg-background shadow-sm sticky top-0 z-20">
                <div className="container mx-auto px-4 flex items-center justify-between h-16">
                    <Button variant="ghost" size="icon" asChild>
                       <Link href={`/trade-hubs/${hubId}`}>
                            <ArrowLeft />
                       </Link>
                    </Button>
                    <h1 className="font-semibold text-lg">Post</h1>
                     <Button variant="ghost" size="icon">
                        <MoreVertical />
                     </Button>
                </div>
            </header>

            <main className="container mx-auto px-4 py-8 max-w-2xl">
                 <Card key={post.id} className="overflow-hidden">
                     <CardHeader className="p-4 flex flex-row items-start gap-3 space-y-0">
                        <Link href={`/profile/${slugify(post.author)}`}>
                            <Avatar>
                                <AvatarImage src={post.avatar} data-ai-hint="person face" />
                                <AvatarFallback>{post.author.charAt(0)}</AvatarFallback>
                            </Avatar>
                        </Link>
                        <div className="flex-1">
                             <Link href={`/profile/${slugify(post.author)}`}>
                                <p className="font-semibold hover:underline">{post.author}</p>
                            </Link>
                            <p className="text-xs text-muted-foreground">{post.time}</p>
                        </div>
                     </CardHeader>
                     <CardContent className="p-4 pt-0">
                         <p className="whitespace-pre-wrap">{post.content}</p>
                     </CardContent>
                     <div className="border-t p-2 flex justify-around">
                        <Button variant="ghost" className="w-full text-muted-foreground">
                            <ThumbsUp className="w-5 h-5 mr-2"/> {post.likes}
                        </Button>
                        <Button variant="ghost" className="w-full text-muted-foreground">
                            <MessageCircle className="w-5 h-5 mr-2"/> {post.comments}
                        </Button>
                        <Button variant="ghost" className="w-full text-muted-foreground">
                            <Heart className="w-5 h-5 mr-2"/> Favorite
                        </Button>
                     </div>
                   </Card>
                   
                   <Separator className="my-6" />

                   <div>
                       <h3 className="text-lg font-bold mb-4">Comments ({post.commentsData.length})</h3>
                       <div className="space-y-4">
                           {post.commentsData.map(comment => (
                               <div key={comment.id} className="flex items-start gap-3">
                                   <Avatar>
                                       <AvatarImage src={comment.avatar} data-ai-hint="person face" />
                                       <AvatarFallback>{comment.author.charAt(0)}</AvatarFallback>
                                   </Avatar>
                                   <div className="bg-muted p-3 rounded-lg flex-1">
                                        <Link href={`/profile/${slugify(comment.author)}`}><p className="font-semibold text-sm hover:underline">{comment.author}</p></Link>
                                        <p className="text-sm">{comment.text}</p>
                                   </div>
                               </div>
                           ))}
                       </div>

                       <form onSubmit={handleCommentSubmit} className="mt-6 flex items-start gap-3">
                            <Avatar>
                                <AvatarImage src="https://placehold.co/40x40.png" data-ai-hint="current user face" />
                                <AvatarFallback>You</AvatarFallback>
                            </Avatar>
                            <div className="flex-1">
                                <Textarea
                                    placeholder="Write a comment..."
                                    value={newComment}
                                    onChange={(e) => setNewComment(e.target.value)}
                                    className="min-h-[60px]"
                                />
                                <div className="mt-2 flex justify-end">
                                    <Button type="submit">Post Comment</Button>
                                </div>
                            </div>
                       </form>
                   </div>
            </main>
        </div>
    )
}
