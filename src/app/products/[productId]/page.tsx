
import { Suspense } from 'react';
import ProductPageClient from './ProductPageClient';

type ProductPageProps = {
    params: {
        productId: string;
    };
};

// Dummy data fetching function
const getProductData = async (productId: string) => {
    const products: { [key: string]: any } = {
        'c1': { 
            id: 'c1', 
            name: 'Red Velvet Cake', 
            description: 'Vanilla flavored crimson red velvet cake. Uncovered', 
            price: 10000.00, 
            business: 'Cakelyn', 
            imageUrl: 'https://placehold.co/800x800.png', 
            imageHint: 'red velvet cake' 
        },
        'c2': {
            id: 'c2',
            name: 'Carrot Cake',
            description: 'Uncovered carrot cake. Available in 6-12 inches',
            price: 9000.00,
            business: 'Cakelyn',
            imageUrl: 'https://placehold.co/800x800.png',
            imageHint: 'carrot cake'
        },
        'c3': {
            id: 'c3',
            name: 'Chocolate Fudge Cake',
            description: 'A rich and decadent chocolate fudge cake.',
            price: 50,
            business: 'Cakelyn',
            imageUrl: 'https://placehold.co/800x800.png',
            imageHint: 'chocolate cake'
        },
        'c4': {
            id: 'c4',
            name: 'Caramel Butterscotch Cake',
            description: 'Sweet and sticky caramel butterscotch cake.',
            price: 55,
            business: 'Cakelyn',
            imageUrl: 'https://placehold.co/800x800.png',
            imageHint: 'caramel cake'
        },
        '1': { 
            id: '1', 
            name: 'Handcrafted Ceramic Mug', 
            price: 25, 
            business: 'ClayWorks', 
            imageUrl: 'https://placehold.co/800x800.png', 
            imageHint: 'ceramic mug' 
        },
        '5': { 
            id: '5', 
            name: 'Minimalist Clay Vase', 
            price: 55, 
            business: 'ClayWorks', 
            imageUrl: 'https://placehold.co/800x800.png', 
            imageHint: 'clay vase' 
        },
        '6': { 
            id: '6', 
            name: 'Ceramic Dinner Plate Set', 
            price: 120, 
            business: 'ClayWorks', 
            imageUrl: 'https://placehold.co/800x800.png', 
            imageHint: 'plate set' 
        },
    };
    return products[productId] || null;
};

export default async function ProductPage({ params }: ProductPageProps) {
    const productData = await getProductData(params.productId);

    if (!productData) {
        return <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center"><div className="bg-white p-8 rounded-lg">Product not found</div></div>;
    }

    return (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 md:px-16 lg:px-24">
            <Suspense fallback={<div className="text-white">Loading...</div>}>
                <ProductPageClient product={productData} />
            </Suspense>
        </div>
    );
}

    
