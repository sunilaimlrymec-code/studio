import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { getUserById } from '@/lib/placeholder-data';
import { cn } from '@/lib/utils';
import { User } from 'lucide-react';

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
          <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
        </>
      ) : (
        <AvatarFallback>
          <User className="h-5 w-5" />
        </AvatarFallback>
      )}
    </Avatar>
  );
}
