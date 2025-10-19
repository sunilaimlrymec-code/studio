'use client';

import { useState, useEffect } from 'react';
import { CreatePost } from '@/components/create-post';
import { PostCard } from '@/components/post-card';
import type { Post } from '@/lib/types';
import { useAuth } from '@/hooks/use-auth';
import { posts as placeholderPosts } from '@/lib/placeholder-data';

export default function HomePage() {
  const { user } = useAuth();
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    // This code runs only on the client, after the component has mounted.
    const storedPosts = localStorage.getItem('user-posts');
    if (storedPosts) {
      setPosts(JSON.parse(storedPosts));
    } else {
      // If no posts are in local storage, initialize with placeholder data.
      setPosts(placeholderPosts);
    }
  }, []);

  const handleCreatePost = (content: string, image?: string) => {
    if (!user) return;

    const newPost: Post = {
      id: `post-${Date.now()}`,
      authorId: user.id,
      content,
      image,
      timestamp: new Date().toISOString(),
      stats: {
        likes: 0,
        comments: 0,
      },
    };

    const updatedPosts = [newPost, ...posts];
    setPosts(updatedPosts);
    localStorage.setItem('user-posts', JSON.stringify(updatedPosts));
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
