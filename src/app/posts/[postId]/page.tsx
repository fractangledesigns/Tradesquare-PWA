
import { Suspense } from 'react';
import PostPageClient from './PostPageClient';

type PostPageProps = {
    params: {
        postId: string;
    };
};

const getPostData = async (postId: string) => {
    const mockPosts: Record<string, any> = {
        'post1': {
          id: 'post1',
          title: '10 Tips for Sustainable Living',
          content: 'We are thrilled to announce the arrival of our new summer collection. Full of vibrant colors and fresh designs, perfect for the sunny days ahead. We have been working hard to bring you the best quality and style. Come visit our store to see the full collection!',
          imageUrl: 'https://placehold.co/800x400.png',
          imageHint: 'sustainable living',
          author: 'TradeSquare',
          authorAvatar: 'https://placehold.co/40x40.png',
          date: 'June 15, 2024',
          likes: 42,
          commentsCount: 8,
          comments: [
            { id: 'c1', author: 'Jane D.', avatar: 'https://placehold.co/40x40.png', text: 'Great tips, very helpful!' },
            { id: 'c2', author: 'John S.', avatar: 'https://placehold.co/40x40.png', text: 'Love this initiative! 💚' },
          ]
        },
        'post2': {
          id: 'post2',
          title: 'The Rise of Artisanal Crafts',
          content: 'Ever wondered what goes into making your favorite ceramic mug? We are taking you behind the scenes to show you the love and dedication poured into every piece. From the wheel to the kiln, every step is a labor of love.',
          imageUrl: 'https://placehold.co/800x400.png',
          imageHint: 'pottery process',
          author: 'TradeSquare',
          authorAvatar: 'https://placehold.co/40x40.png',
          date: 'June 12, 2024',
          likes: 15,
          commentsCount: 3,
          comments: [
             { id: 'c3', author: 'Alice', avatar: 'https://placehold.co/40x40.png', text: 'So cool to see the process!' },
          ]
        }
      };
    return mockPosts[postId] || null;
};

export default async function PostPage({ params }: PostPageProps) {
    const postData = await getPostData(params.postId);

    if (!postData) {
        return <div>Post not found</div>;
    }

    return (
        <Suspense fallback={<div>Loading...</div>}>
            <PostPageClient post={postData} />
        </Suspense>
    );
}

