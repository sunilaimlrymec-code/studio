
'use client';

import Link from 'next/link';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { UserAvatar } from './user-avatar';
import { Post as PostType, Comment as CommentType } from '@/lib/types';
import { formatDistanceToNow } from 'date-fns';
import { Heart, MessageCircle, Share2, MoreHorizontal, Twitter, Facebook, Linkedin, Link2 } from 'lucide-react';
import Image from 'next/image';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { getUserById, comments as placeholderComments } from '@/lib/placeholder-data';
import { useState, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { useAuth } from '@/hooks/use-auth';

type PostCardProps = {
  post: PostType;
};

function CommentSection({ comments }: { comments: CommentType[] }) {
    if (comments.length === 0) {
        return null;
    }
    
    return (
        <div className="mt-4 space-y-4">
            {comments.map(comment => {
                const author = getUserById(comment.authorId);
                if (!author) return null;
                return (
                    <div key={comment.id} className="flex items-start gap-3">
                        <UserAvatar userId={author.id} className="h-8 w-8" />
                        <div className="flex-1">
                            <div className="bg-muted p-3 rounded-lg">
                                <Link href={`/profile/${author.id}`} className="font-semibold text-sm hover:underline">
                                    {author.name || author.username}
                                </Link>
                                <p className="text-sm">{comment.content}</p>
                            </div>
                            <p className="text-xs text-muted-foreground mt-1 ml-1">
                                {formatDistanceToNow(new Date(comment.timestamp), { addSuffix: true })}
                            </p>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}

export function PostCard({ post }: PostCardProps) {
  const author = getUserById(post.authorId);
  const { user: currentUser } = useAuth();
  const { toast } = useToast();
  
  const [isLiked, setIsLiked] = useState(false);
  const [likes, setLikes] = useState(post.stats.likes);
  const [showCommentInput, setShowCommentInput] = useState(false);
  
  const [postComments, setPostComments] = useState<CommentType[]>([]);
  
  useEffect(() => {
    const storedComments = localStorage.getItem('user-comments');
    const allComments: CommentType[] = storedComments ? JSON.parse(storedComments) : placeholderComments;
    setPostComments(allComments.filter(c => c.postId === post.id));
  }, [post.id]);

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikes(likes + (isLiked ? -1 : 1));
  };

  const handleCommentSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!currentUser) return;
    const commentInput = e.currentTarget.elements.namedItem('comment') as HTMLInputElement;
    const content = commentInput.value.trim();

    if (!content) return;
    
    const newComment: CommentType = {
        id: `comment-${Date.now()}`,
        postId: post.id,
        authorId: currentUser.id,
        content: content,
        timestamp: new Date().toISOString(),
    };
    
    // Add to current component state
    setPostComments(prevComments => [newComment, ...prevComments]);

    // Add to global local storage
    const storedComments = localStorage.getItem('user-comments');
    const allComments: CommentType[] = storedComments ? JSON.parse(storedComments) : placeholderComments;
    const updatedAllComments = [newComment, ...allComments];
    localStorage.setItem('user-comments', JSON.stringify(updatedAllComments));

    toast({ title: 'Comment posted!' });
    (e.target as HTMLFormElement).reset();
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
          {postComments.length}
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
           <form onSubmit={handleCommentSubmit} className="flex items-center gap-2">
            <UserAvatar userId={currentUser!.id} className="h-8 w-8" />
            <Input name="comment" placeholder="Write a comment..." className="flex-1" />
            <Button type="submit" size="sm">Post</Button>
          </form>
        </div>
      )}
      
      <CommentSection comments={postComments} />
    </Card>
  );
}
