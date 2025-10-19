'use client';

import { useState, useRef } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { UserAvatar } from './user-avatar';
import { ImageIcon, Send, X } from 'lucide-react';
import { useAuth } from '@/hooks/use-auth';
import Image from 'next/image';

type CreatePostProps = {
  onCreatePost: (content: string, image?: string) => void;
};

export function CreatePost({ onCreatePost }: CreatePostProps) {
  const { user } = useAuth();
  const [content, setContent] = useState('');
  const [image, setImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim() && !image) return;
    onCreatePost(content, image || undefined);
    setContent('');
    setImage(null);
    if(fileInputRef.current) {
        fileInputRef.current.value = '';
    }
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
              
              {image && (
                <div className="mt-4 relative">
                  <Image
                    src={image}
                    alt="Image preview"
                    width={500}
                    height={300}
                    className="rounded-lg object-cover w-full max-h-96"
                  />
                  <Button
                    variant="destructive"
                    size="icon"
                    className="absolute top-2 right-2 h-7 w-7"
                    onClick={() => {
                        setImage(null);
                        if (fileInputRef.current) {
                            fileInputRef.current.value = '';
                        }
                    }}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              )}

              <div className="mt-4 flex justify-between items-center">
                <div className="flex gap-2">
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleImageChange}
                    className="hidden"
                    accept="image/*"
                  />
                  <Button
                    variant="ghost"
                    size="icon"
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <ImageIcon className="h-5 w-5 text-muted-foreground" />
                  </Button>
                </div>
                <Button type="submit" disabled={!content.trim() && !image}>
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
