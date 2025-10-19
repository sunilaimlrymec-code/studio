'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useDoc, useFirestore, useMemoFirebase } from '@/firebase';
import type { User as UserType } from '@/lib/types';
import { cn } from '@/lib/utils';
import { doc } from 'firebase/firestore';
import { User } from 'lucide-react';

type UserAvatarProps = {
  userId: string;
  className?: string;
};

export function UserAvatar({ userId, className }: UserAvatarProps) {
  const firestore = useFirestore();
  const userRef = useMemoFirebase(() => doc(firestore, 'users', userId), [firestore, userId]);
  const { data: user } = useDoc<UserType>(userRef);

  return (
    <Avatar className={cn('ring-2 ring-background', className)}>
      {user ? (
        <>
          <AvatarImage src={user.avatar} alt={user.name} />
          <AvatarFallback>{user.username?.charAt(0).toUpperCase()}</AvatarFallback>
        </>
      ) : (
        <AvatarFallback>
          <User className="h-5 w-5" />
        </AvatarFallback>
      )}
    </Avatar>
  );
}
