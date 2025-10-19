'use client';

import Link from 'next/link';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { UserAvatar } from './user-avatar';
import { Post as PostType } from '@/lib/types';
import { formatDistanceToNow } from 'date-fns';
import { Heart, MessageCircle, Share2, MoreHorizontal, Twitter, Facebook, Linkedin, Link2 } from 'lucide-react';
import Image from 'next/image';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { getUserById } from '@/lib/placeholder-data';
import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

type PostCardProps = {
  post: PostType;
};

export function PostCard({ post }: PostCardProps) {
  const author = getUserById(post.authorId);
  const { toast } = useToast();
  
  const [isLiked, setIsLiked] = useState(false);
  const [likes, setLikes] = useState(post.stats.likes);
  const [showCommentInput, setShowCommentInput] = useState(false);

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikes(likes + (isLiked ? -1 : 1));
  };
  
  const handleShare = (platform: 'twitter' | 'facebook' | 'linkedin' | 'copy') => {
    const postUrl = `${window.location.origin}/post/${post.id}`;
    const text = encodeURIComponent(post.content);

    let shareUrl = '';

    switch (platform) {
      case 'twitter':
        shareUrl = `https://twitter.com/intent/tweet?url=${postUrl}&text=${text}`;
        break;
      case 'facebook':
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${postUrl}`;
        break;
      case 'linkedin':
        shareUrl = `https://www.linkedin.com/shareArticle?mini=true&url=${postUrl}`;
        break;
      case 'copy':
        navigator.clipboard.writeText(postUrl);
        toast({
          title: 'Link Copied!',
          description: 'The post link has been copied to your clipboard.',
        });
        return;
    }

    window.open(shareUrl, '_blank', 'noopener,noreferrer');
  };

  const getPostTimestamp = () => {
    if (!post.timestamp) return 'Just now';
    
    const date = new Date(post.timestamp);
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
              <time dateTime={new Date(post.timestamp).toISOString()}>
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
        <Button variant="ghost" size="sm" className="text-muted-foreground" onClick={handleLike}>
          <Heart className={cn("mr-2 h-5 w-5", isLiked && 'fill-red-500 text-red-500')} />
          {likes}
        </Button>
        <Button variant="ghost" size="sm" className="text-muted-foreground" onClick={() => setShowCommentInput(!showCommentInput)}>
          <MessageCircle className="mr-2 h-5 w-5" />
          {post.stats.comments}
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm" className="text-muted-foreground">
              <Share2 className="mr-2 h-5 w-5" />
              Share
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem onClick={() => handleShare('copy')}>
              <Link2 className="mr-2 h-4 w-4" />
              <span>Copy Link</span>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => handleShare('twitter')}>
              <Twitter className="mr-2 h-4 w-4" />
              <span>Share on Twitter</span>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => handleShare('facebook')}>
              <Facebook className="mr-2 h-4 w-4" />
              <span>Share on Facebook</span>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => handleShare('linkedin')}>
              <Linkedin className="mr-2 h-4 w-4" />
              <span>Share on LinkedIn</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </CardFooter>
      {showCommentInput && (
        <div className="mt-4 px-0">
           <form
            onSubmit={(e) => {
              e.preventDefault();
              // In a real app, you would handle the comment submission here
              toast({ title: 'Comment posted!' });
              (e.target as HTMLFormElement).reset();
              setShowCommentInput(false);
            }}
          >
          <Input placeholder="Write a comment..." />
          </form>
        </div>
      )}
    </Card>
  );
}
