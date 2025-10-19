
'use client';

import { CreatePost } from '@/components/create-post';
import { PostCard } from '@/components/post-card';
import type { Post } from '@/lib/types';
import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { addDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { collection, serverTimestamp, query, orderBy } from 'firebase/firestore';

export default function HomePage() {
  const { user } = useUser();
  const firestore = useFirestore();

  const postsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'posts'), orderBy('timestamp', 'desc'));
  }, [firestore]);

  const { data: posts } = useCollection<Post>(postsQuery);

  const handleCreatePost = (content: string, image?: string) => {
    if (!user || !firestore) return;
    const postsCollection = collection(firestore, 'posts');
    addDocumentNonBlocking(postsCollection, {
      authorId: user.uid,
      content,
      image,
      timestamp: serverTimestamp(),
      stats: {
        likes: 0,
        comments: 0,
      },
      comments: [],
    });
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
          {posts && posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </div>
  );
}
