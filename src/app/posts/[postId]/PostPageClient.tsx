
"use client"

import React, { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Textarea } from '@/components/ui/textarea';
import { ArrowLeft, ThumbsUp, MessageCircle } from 'lucide-react';
import Link from 'next/link';
import { Separator } from '@/components/ui/separator';
import { slugify } from '@/lib/utils';

type Comment = {
    id: string;
    author: string;
    avatar: string;
    text: string;
}

type Post = {
    id: string;
    title: string;
    content: string;
    imageUrl: string;
    imageHint: string;
    author: string;
    authorAvatar: string;
    date: string;
    likes: number;
    commentsCount: number;
    comments: Comment[];
};

type PostPageClientProps = {
    post: Post;
};

export default function PostPageClient({ post }: PostPageClientProps) {
    const [newComment, setNewComment] = useState('');

    const handleCommentSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Handle comment submission logic
        console.log("New comment:", newComment);
        setNewComment("");
    }

    return (
        <div className="bg-background">
             <div className="container mx-auto max-w-4xl px-4 py-8">
                <Button variant="ghost" asChild className="mb-6">
                    <Link href={`/${slugify(post.author)}`}>
                        <ArrowLeft className="mr-2 h-4 w-4" /> Back to Business Page
                    </Link>
                </Button>
                
                <article>
                    <div className="relative aspect-video w-full rounded-lg overflow-hidden mb-6">
                        <Image src={post.imageUrl} alt={post.title} layout="fill" objectFit="cover" data-ai-hint={post.imageHint} />
                    </div>

                    <h1 className="text-4xl font-bold font-headline mb-4">{post.title}</h1>

                    <div className="flex items-center gap-4 mb-6 text-muted-foreground">
                        <div className="flex items-center gap-2">
                            <Avatar className="h-8 w-8">
                                <AvatarImage src={post.authorAvatar} data-ai-hint="author face" />
                                <AvatarFallback>{post.author.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <span className="font-medium text-foreground">{post.author}</span>
                        </div>
                        <span>•</span>
                        <span>{post.date}</span>
                    </div>

                    <div className="prose prose-lg max-w-none text-foreground text-lg">
                        <p>{post.content}</p>
                    </div>

                    <Separator className="my-8" />

                    <div className="flex items-center gap-6">
                        <Button variant="outline" size="lg">
                            <ThumbsUp className="mr-2 h-5 w-5" /> Like ({post.likes})
                        </Button>
                         <Button variant="outline" size="lg">
                            <MessageCircle className="mr-2 h-5 w-5" /> Comment ({post.commentsCount})
                        </Button>
                    </div>

                </article>

                <Separator className="my-8" />

                <section>
                    <h2 className="text-2xl font-bold mb-6">Comments ({post.commentsCount})</h2>
                    <div className="space-y-6">
                        {post.comments.map(comment => (
                            <div key={comment.id} className="flex items-start gap-4">
                                <Avatar>
                                    <AvatarImage src={comment.avatar} data-ai-hint="commenter face" />
                                    <AvatarFallback>{comment.author.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <div className="flex-1">
                                    <p className="font-semibold">{comment.author}</p>
                                    <p className="text-muted-foreground">{comment.text}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                     <form onSubmit={handleCommentSubmit} className="mt-8">
                        <h3 className="text-lg font-semibold mb-2">Leave a Comment</h3>
                        <Textarea
                            placeholder="Write your comment here..."
                            value={newComment}
                            onChange={(e) => setNewComment(e.target.value)}
                            className="min-h-[100px]"
                        />
                        <Button type="submit" className="mt-4">Post Comment</Button>
                    </form>
                </section>
             </div>
        </div>
    );
}
