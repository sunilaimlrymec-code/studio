'use client';

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { UserAvatar } from './user-avatar';
import { Image as ImageIcon, Send } from 'lucide-react';
import { useAuth } from '@/hooks/use-auth';

type CreatePostProps = {
  onCreatePost: (content: string) => void;
};

export function CreatePost({ onCreatePost }: CreatePostProps) {
  const { user } = useAuth();
  const [content, setContent] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;
    onCreatePost(content);
    setContent('');
  };

  if (!user) {
    return null;
  }

  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex items-start gap-4">
          <UserAvatar userId={user.id} />
          <div className="flex-1">
            <form onSubmit={handleSubmit}>
              <Textarea
                placeholder="What's on your mind?"
                className="w-full border-0 focus-visible:ring-0 ring-offset-0 p-0 shadow-none text-base"
                rows={3}
                value={content}
                onChange={(e) => setContent(e.target.value)}
              />
              <div className="mt-4 flex justify-between items-center">
                <div className="flex gap-2">
                  <Button variant="ghost" size="icon" type="button">
                    <ImageIcon className="h-5 w-5 text-muted-foreground" />
                  </Button>
                </div>
                <Button type="submit" disabled={!content.trim()}>
                  <Send className="mr-2 h-4 w-4" /> Post
                </Button>
              </div>
            </form>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
