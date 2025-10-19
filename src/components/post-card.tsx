'use client';

import Link from 'next/link';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { UserAvatar } from './user-avatar';
import { Post as PostType, User as UserType } from '@/lib/types';
import { formatDistanceToNow } from 'date-fns';
import { Heart, MessageCircle, Share2, MoreHorizontal } from 'lucide-react';
import Image from 'next/image';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useDoc, useFirestore, useMemoFirebase } from '@/firebase';
import { doc, Timestamp } from 'firebase/firestore';

type PostCardProps = {
  post: PostType;
};

export function PostCard({ post }: PostCardProps) {
  const firestore = useFirestore();
  const authorRef = useMemoFirebase(() => doc(firestore, 'users', post.authorId), [firestore, post.authorId]);
  const { data: author } = useDoc<UserType>(authorRef);

  const getPostTimestamp = () => {
    if (!post.timestamp) return 'Just now';
    
    let date: Date;
    if (post.timestamp instanceof Timestamp) {
      date = post.timestamp.toDate();
    } else if (typeof post.timestamp === 'string') {
      date = new Date(post.timestamp);
    } else {
        return "a while ago";
    }

    return formatDistanceToNow(date, { addSuffix: true });
  }

  if (!author) {
    return null;
  }

  return (
    <Card className="py-6 rounded-none shadow-none border-x-0 border-t-0 first:border-t-transparent">
      <CardHeader className="p-0">
        <div className="flex items-center gap-3">
          <Link href={`/profile/${author.id}`}>
            <UserAvatar userId={author.id} />
          </Link>
          <div className="flex-1">
            <Link
              href={`/profile/${author.id}`}
              className="font-semibold hover:underline"
            >
              {author.name || author.username}
            </Link>
            <div className="text-sm text-muted-foreground">
              <span>@{author.username}</span> ·{' '}
              <time dateTime={post.timestamp ? (post.timestamp instanceof Timestamp ? post.timestamp.toDate().toISOString() : new Date(post.timestamp).toISOString()) : new Date().toISOString()}>
                {getPostTimestamp()}
              </time>
            </div>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <MoreHorizontal className="h-5 w-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem>View</DropdownMenuItem>
              <DropdownMenuItem>Report</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardHeader>
      <CardContent className="p-0 mt-4">
        <p className="whitespace-pre-wrap">{post.content}</p>
        {post.image && (
          <div className="mt-4 rounded-lg overflow-hidden border">
            <Image
              src={post.image}
              alt="Post image"
              width={600}
              height={400}
              className="object-cover w-full"
              data-ai-hint="social media post image"
            />
          </div>
        )}
      </CardContent>
      <CardFooter className="p-0 mt-4 flex justify-between">
        <Button variant="ghost" size="sm" className="text-muted-foreground">
          <Heart className="mr-2" />
          {post.stats.likes}
        </Button>
        <Button variant="ghost" size="sm" className="text-muted-foreground">
          <MessageCircle className="mr-2" />
          {post.stats.comments}
        </Button>
        <Button variant="ghost" size="sm" className="text-muted-foreground">
          <Share2 className="mr-2" />
          Share
        </Button>
      </CardFooter>
    </Card>
  );
}
