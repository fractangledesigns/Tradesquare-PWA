

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Users, FileText, Plus } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import Link from 'next/link';
import { slugify } from '@/lib/utils';

type HubCardProps = {
  name: string;
  bannerUrl: string;
  bannerHint: string;
  avatarUrl: string;
  avatarHint: string;
  posts: number;
  members: number;
  avatars: string[];
};

export function HubCard({ name, bannerUrl, bannerHint, avatarUrl, avatarHint, posts, members, avatars }: HubCardProps) {
  return (
    <Card className="overflow-hidden rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
      <div className="relative h-32">
        <Image 
            src={bannerUrl} 
            alt={`${name} banner`} 
            layout="fill" 
            objectFit="cover" 
            data-ai-hint={bannerHint}
        />
        <div className="absolute -bottom-10 left-6">
           <Avatar className="h-20 w-20 border-4 border-card rounded-lg">
             <AvatarImage src={avatarUrl} alt={`${name} avatar`} data-ai-hint={avatarHint}/>
             <AvatarFallback>{name.charAt(0)}</AvatarFallback>
           </Avatar>
        </div>
      </div>
      <CardContent className="p-6 pt-16 text-center">
        <h3 className="text-xl font-bold font-headline mb-2">{name}</h3>
        <div className="flex justify-center gap-4 text-sm text-muted-foreground mb-4">
          <div className="flex items-center gap-1">
            <FileText className="w-4 h-4" />
            <span>{posts} Posts</span>
          </div>
          <div className="flex items-center gap-1">
            <Users className="w-4 h-4" />
            <span>{members} Members</span>
          </div>
        </div>

        <div className="flex justify-center items-center -space-x-2 mb-6">
            {avatars.map((avatar, index) => (
                <Avatar key={index} className="h-8 w-8 border-2 border-card">
                    <AvatarImage src={avatar} data-ai-hint="person face" />
                    <AvatarFallback>U</AvatarFallback>
                </Avatar>
            ))}
            <Avatar className="h-8 w-8 border-2 border-card bg-primary text-primary-foreground">
                <AvatarFallback><Plus className="h-4 w-4"/></AvatarFallback>
            </Avatar>
        </div>
        
        <Button asChild className="w-full">
            <Link href={`/trade-hubs/${slugify(name)}`}>View Hub</Link>
        </Button>
      </CardContent>
    </Card>
  );
}
