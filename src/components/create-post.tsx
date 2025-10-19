'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { UserAvatar } from './user-avatar';
import { users } from '@/lib/placeholder-data';
import { Image as ImageIcon, Send } from 'lucide-react';

export function CreatePost() {
  const currentUser = users[0];

  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex items-start gap-4">
          <UserAvatar userId={currentUser.id} />
          <div className="flex-1">
            <form>
              <Textarea
                placeholder="What's on your mind?"
                className="w-full border-0 focus-visible:ring-0 ring-offset-0 p-0 shadow-none text-base"
                rows={3}
              />
              <div className="mt-4 flex justify-between items-center">
                <div className="flex gap-2">
                  <Button variant="ghost" size="icon">
                    <ImageIcon className="h-5 w-5 text-muted-foreground" />
                  </Button>
                </div>
                <Button>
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
