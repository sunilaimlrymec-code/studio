'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import { User as UserIcon } from 'lucide-react';
import { getUserById } from '@/lib/placeholder-data';


type UserAvatarProps = {
  userId: string;
  className?: string;
};

export function UserAvatar({ userId, className }: UserAvatarProps) {
    const user = getUserById(userId);

  return (
    <Avatar className={cn('ring-2 ring-background', className)}>
      {user ? (
        <>
          <AvatarImage src={user.avatar} alt={user.name} />
          <AvatarFallback>{user.username?.charAt(0).toUpperCase()}</AvatarFallback>
        </>
      ) : (
        <AvatarFallback>
          <UserIcon className="h-5 w-5" />
        </AvatarFallback>
      )}
    </Avatar>
  );
}
