
'use client';

import { useState } from 'react';
import { CreatePost } from '@/components/create-post';
import { PostCard } from '@/components/post-card';
import { posts as initialPosts } from '@/lib/placeholder-data';
import type { Post } from '@/lib/types';
import { useUser } from '@/firebase';

export default function HomePage() {
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const { user } = useUser();

  const handleCreatePost = (content: string, image?: string) => {
    if (!user) return;

    const newPost: Post = {
      id: `p${posts.length + 1}`,
      authorId: user.uid,
      content,
      image,
      timestamp: new Date().toISOString(),
      stats: {
        likes: 0,
        comments: 0,
      },
      comments: [],
    };
    setPosts([newPost, ...posts]);
  };

  return (
    <div className="max-w-2xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <header className="mb-8">
        <h1 className="text-4xl font-headline font-bold tracking-tight text-foreground">
          Home
        </h1>
      </header>
      <CreatePost onCreatePost={handleCreatePost} />
      <div className="mt-8 flow-root">
        <div className="-my-6 divide-y divide-border">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </div>
  );
}
