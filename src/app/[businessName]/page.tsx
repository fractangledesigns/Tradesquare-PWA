
import { Suspense } from 'react';
import BusinessPageClient from './BusinessPageClient';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import Image from 'next/image';
import Link from 'next/link';

type BusinessPageProps = {
    params: {
        businessName: string;
    };
};

export default function BusinessPage({ params }: BusinessPageProps) {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <BusinessPageClient businessName={params.businessName} />
        </Suspense>
    );
}
