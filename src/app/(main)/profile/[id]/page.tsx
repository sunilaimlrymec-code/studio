'use client';

import { PostCard } from '@/components/post-card';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { UserAvatar } from '@/components/user-avatar';
import { Mail, UserPlus } from 'lucide-react';
import { useDoc, useFirestore, useMemoFirebase, useCollection } from '@/firebase';
import { doc, collection, query, where } from 'firebase/firestore';
import type { User, Post } from '@/lib/types';


export default function ProfilePage({ params }: { params: { id: string } }) {
  const firestore = useFirestore();
  const userRef = useMemoFirebase(() => doc(firestore, 'users', params.id), [firestore, params.id]);
  const { data: user } = useDoc<User>(userRef);

  const postsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'posts'), where('authorId', '==', params.id));
  }, [firestore, params.id]);
  const { data: userPosts } = useCollection<Post>(postsQuery);

  if (!user) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p>Loading user profile...</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-4xl py-8">
      <Card className="overflow-hidden">
        <div className="h-40 bg-muted" />
        <CardContent className="p-6">
          <div className="flex items-end -mt-20">
            <UserAvatar
              userId={user.id}
              className="h-32 w-32 border-4 border-card"
            />
            <div className="ml-auto flex items-center gap-2">
              <Button variant="outline">
                <Mail className="mr-2 h-4 w-4" /> Message
              </Button>
              <Button>
                <UserPlus className="mr-2 h-4 w-4" /> Follow
              </Button>
            </div>
          </div>
          <div className="mt-4">
            <h1 className="text-2xl font-bold font-headline">{user.name || user.username}</h1>
            <p className="text-sm text-muted-foreground">@{user.username}</p>
          </div>
          <p className="mt-4 text-foreground">{user.bio}</p>
          {/* 
            TODO: Replace with real data from firestore
          */}
          {/* <div className="mt-6 flex gap-6 text-sm text-muted-foreground">
            <div>
              <span className="font-bold text-foreground">{user.stats.posts}</span> Posts
            </div>
            <div>
              <span className="font-bold text-foreground">{user.stats.followers}</span> Followers
            </div>
            <div>
              <span className="font-bold text-foreground">{user.stats.following}</span> Following
            </div>
          </div> */}
        </CardContent>
      </Card>

      <div className="mt-8">
        <h2 className="text-2xl font-headline font-bold mb-4">Posts</h2>
        <div className="space-y-6">
          {userPosts && userPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </div>
  );
}
