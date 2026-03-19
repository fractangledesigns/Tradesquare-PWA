
import { Suspense } from 'react';
import ServicePageClient from './ServicePageClient';

type ServicePageProps = {
    params: {
        serviceId: string;
    };
};

const getServiceData = async (serviceId: string) => {
    const services: { [key: string]: any } = {
        'wedding-photography': {
            id: 'wedding-photography',
            name: 'Professional Wedding Photography',
            description: 'Capture every moment of your special day with our professional wedding photography service. We offer various packages to suit your needs, ensuring you get stunning, high-quality photos to cherish forever.',
            vendor: 'Cakelyn',
            vendorSlogan: 'Baking Memories, One Cake at a Time',
            vendorAvatarUrl: 'https://placehold.co/80x80.png',
            images: [
                'https://placehold.co/800x600.png',
                'https://placehold.co/800x600.png',
                'https://placehold.co/800x600.png',
                'https://placehold.co/800x600.png',
            ],
            imageHints: ['wedding couple', 'wedding ceremony', 'wedding rings', 'wedding reception'],
            packages: [
                { id: 'p1', name: 'Basic', price: 500, description: '4 hours of coverage, 200 edited photos.' },
                { id: 'p2', name: 'Standard', price: 950, description: '8 hours of coverage, 400 edited photos, 1-minute highlight video.' },
                { id: 'p3', name: 'Premium', price: 1500, description: 'Full day coverage, 600+ edited photos, 5-minute cinematic video, photo album.' },
            ],
            addOns: [
                { id: 'a1', label: 'Second Photographer', price: 300, type: 'checkbox' },
                { id: 'a2', label: 'Engagement Shoot', price: 250, type: 'checkbox' },
                { id: 'a3', label: 'Photo Album', price: 200, type: 'checkbox' },
                { id: 'a4', label: 'Special Request', type: 'textarea', placeholder: 'Let us know your special request' },
            ]
        }
    };
    return services[serviceId] || null;
}

export default async function ServicePage({ params }: ServicePageProps) {
    const serviceData = await getServiceData(params.serviceId);

    if (!serviceData) {
        return <div>Service not found</div>;
    }

    return (
        <Suspense fallback={<div>Loading...</div>}>
            <ServicePageClient service={serviceData} />
        </Suspense>
    );
}
