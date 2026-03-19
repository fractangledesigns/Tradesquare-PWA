
import Image from 'next/image';
import Link from 'next/link';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { ThumbsUp, MessageCircle } from 'lucide-react';

type Post = {
    id: string;
    title: string;
    excerpt: string;
    imageUrl: string;
    imageHint: string;
    author: string;
    authorAvatar: string;
    date: string;
    likes: number;
    comments: number;
};

type PostCardProps = {
    post: Post;
};

export function PostCard({ post }: PostCardProps) {
    return (
        <Card className="flex flex-col overflow-hidden rounded-lg shadow-lg transition-transform hover:scale-105 duration-300">
            <Link href={`/posts/${post.id}`}>
                <CardHeader className="p-0">
                    <div className="relative aspect-video">
                        <Image
                            src={post.imageUrl}
                            alt={post.title}
                            layout="fill"
                            objectFit="cover"
                            className="object-cover"
                            data-ai-hint={post.imageHint}
                        />
                    </div>
                </CardHeader>
                <CardContent className="p-4 flex-grow">
                    <CardTitle className="font-headline text-lg mb-2 leading-tight">{post.title}</CardTitle>
                    <p className="text-sm text-muted-foreground line-clamp-3">{post.excerpt}</p>
                </CardContent>
            </Link>
            <CardFooter className="p-4 bg-secondary/30 mt-auto">
                <div className="flex items-center justify-between w-full">
                    <div className='flex items-center gap-2'>
                        <Avatar className="h-8 w-8">
                            <AvatarImage src={post.authorAvatar} data-ai-hint="person face" />
                            <AvatarFallback>{post.author.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                            <p className="text-sm font-semibold">{post.author}</p>
                            <p className="text-xs text-muted-foreground">{post.date}</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-4 text-muted-foreground">
                        <div className="flex items-center gap-1">
                            <ThumbsUp className="w-4 h-4" />
                            <span className="text-xs">{post.likes}</span>
                        </div>
                         <div className="flex items-center gap-1">
                            <MessageCircle className="w-4 h-4" />
                            <span className="text-xs">{post.comments}</span>
                        </div>
                    </div>
                </div>
            </CardFooter>
        </Card>
    );
}
