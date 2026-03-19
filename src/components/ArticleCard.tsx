import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';

type ArticleCardProps = {
  title: string;
  author: string;
  business: string;
  imageUrl: string;
  imageHint: string;
};

export function ArticleCard({ title, author, business, imageUrl, imageHint }: ArticleCardProps) {
  return (
    <Card className="flex flex-col overflow-hidden rounded-lg shadow-lg transition-transform hover:scale-105">
      <CardHeader className="p-0">
        <Image
          src={imageUrl}
          alt={title}
          width={600}
          height={400}
          className="object-cover w-full h-48"
          data-ai-hint={imageHint}
        />
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <CardTitle className="font-headline text-lg mb-2">{title}</CardTitle>
        <p className="text-sm text-muted-foreground">
          By {author} for <Link href={`/${business.toLowerCase().replace(/\s+/g, '-')}`} className="hover:underline text-primary/80">{business}</Link>
        </p>
      </CardContent>
      <CardFooter className="p-4 bg-secondary/30">
        <Button variant="outline" className="w-full">
          Read Article
        </Button>
      </CardFooter>
    </Card>
  );
}
