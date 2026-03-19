
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from './ui/badge';
import { Heart } from 'lucide-react';
import { VerifiedIcon } from './VerifiedIcon';

type BusinessCardProps = {
  name: string;
  slug: string;
  address: string;
  rating: number;
  isVerified: boolean;
  bannerUrl: string;
  bannerHint: string;
  profileUrl: string;
  profileHint: string;
  tags: string[];
  status?: 'Open' | 'Closed';
};

export function BusinessCard({ name, slug, address, rating, isVerified, bannerUrl, bannerHint, profileUrl, profileHint, tags, status }: BusinessCardProps) {
  return (
    <div className="w-full max-w-[415px] h-[580px] relative bg-white rounded-xl shadow-[1.11px_4.44px_13.89px_rgba(122,122,123,0.1)] overflow-hidden border-[0.24px] border-[#B3B1B1]">
        
      {/* Banner and Profile Image */}
      <div className="w-full h-[254px] absolute top-0 left-0">
        <Image 
            src={bannerUrl} 
            alt={`${name} banner`} 
            layout="fill"
            className="absolute top-0 left-0 object-cover w-full h-full" 
            data-ai-hint={bannerHint}
        />
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-[rgba(0,0,0,0.43)] via-[rgba(0,0,0,0.43)] to-[rgba(0,0,0,0.44)]"></div>
        {status === 'Closed' && (
            <div className="absolute top-[11px] right-[8px] px-2 py-1 bg-[#9A9A9A] rounded-[11px] flex justify-center items-center">
                <span className="text-white text-[13.24px] font-medium font-body leading-tight">{status}</span>
            </div>
        )}
        <Image 
            src={profileUrl} 
            alt={`${name} profile`} 
            width={86} 
            height={86} 
            className="absolute top-[211px] left-1/2 -translate-x-1/2 rounded-full border-4 border-white shadow-[4.17px_5.22px_15.65px_3.65px_rgba(0,0,0,0.21)]"
            data-ai-hint={profileHint}
        />
      </div>

      {/* Business Info */}
      <div className="absolute top-[313px] w-full px-5 flex flex-col items-center gap-[5.5px]">
        <div className="flex items-center gap-[5.5px]">
          <h2 className="text-[#737D7E] text-[22.07px] font-bold font-headline leading-[19.31px]">{name}</h2>
          {isVerified && <VerifiedIcon className="w-[16.55px] h-[16.55px] text-[#1277ED]" />}
        </div>
        <div className="flex items-center gap-[4.5px]">
          {Array.from({ length: 5 }).map((_, i) => (
             <svg key={i} width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-5 h-5">
                <path d="M9.99992 14.7917L15.2916 18.3333L13.8999 12.3L18.3333 8.46667L12.4416 7.975L9.99992 2.5L7.55825 7.975L1.66658 8.46667L6.09992 12.3L4.70825 18.3333L9.99992 14.7917Z" fill={i < rating ? '#EF9F06' : '#E0E0E0'}/>
            </svg>
          ))}
        </div>
        <p className="w-full text-center text-[#737D7E] text-[13.24px] font-normal font-body leading-[20.96px] px-4">{address}</p>
      </div>

      {/* Tags */}
      <div className="absolute top-[417px] w-full px-5">
        <div className="w-full flex flex-wrap justify-center items-center content-center gap-x-[10px] gap-y-[10px]">
          {tags.slice(0, 7).map(tag => (
            <Badge key={tag} variant="secondary" className="h-[31px] bg-[#F1F5F9] text-[#475569] text-[8.83px] font-semibold font-body rounded-[18.26px] px-[8.43px] py-[2.81px]">
              {tag}
            </Badge>
          ))}
        </div>
      </div>
      
      {/* Separator */}
      <div className="w-full max-w-[372px] h-0 absolute top-[506px] left-1/2 -translate-x-1/2 border-b-[0.55px] border-[#DFE0E1]"></div>


      {/* Buttons */}
      <div className="absolute top-[521px] left-0 w-full flex justify-evenly items-center">
        <Button asChild className="w-[152px] h-[39px] bg-primary rounded-[18px] text-xs font-semibold font-body hover:bg-primary/90">
          <Link href={`/${slug}`}>Visit Store</Link>
        </Button>
        <Button variant="outline" asChild className="w-[125px] h-[39px] rounded-[18px] border-[0.55px] border-primary/50 bg-primary/5 text-primary text-xs font-semibold font-body hover:bg-accent hover:text-accent-foreground">
          <Link href="#">
            <Heart className="w-[17.22px] h-[17.22px] mr-2 text-primary" fill="currentColor"/> Follow
          </Link>
        </Button>
      </div>
    </div>
  );
}
