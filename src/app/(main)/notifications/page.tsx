'use client';

import { Bell, Heart, MessageCircle, UserPlus } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { UserAvatar } from '@/components/user-avatar';
import { formatDistanceToNow } from 'date-fns';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import type { Notification, User } from '@/lib/types';
import { notifications as placeholderNotifications, getUserById } from '@/lib/placeholder-data';
import { useAuth } from '@/hooks/use-auth';

function NotificationIcon({ type }: { type: Notification['type'] }) {
  switch (type) {
    case 'like':
      return <Heart className="h-5 w-5 text-red-500" />;
    case 'comment':
      return <MessageCircle className="h-5 w-5 text-blue-500" />;
    case 'follow':
      return <UserPlus className="h-5 w-5 text-green-500" />;
    default:
      return <Bell className="h-5 w-5 text-muted-foreground" />;
  }
}

function NotificationText({ notification }: { notification: Notification }) {
  const author = getUserById(notification.authorId);
  const recipient = getUserById(notification.recipientId);
  
  if (!author || !recipient) return null;

  const authorLink = (
    <Link href={`/profile/${author.id}`} className="font-semibold hover:underline">
      {author.username}
    </Link>
  );

  const recipientLink = (
    <Link href={`/profile/${recipient.id}`} className="font-semibold hover:underline">
        {recipient.id === useAuth().user?.id ? 'your' : `${recipient.username}'s`}
    </Link>
  );

  switch (notification.type) {
    case 'like':
      return (
        <p>
          {authorLink} liked {recipientLink}{' '}
          <Link href={`/post/${notification.postId}`} className="font-semibold hover:underline">
            post
          </Link>
          .
        </p>
      );
    case 'comment':
      return (
        <p>
          {authorLink} commented on {recipientLink}{' '}
          <Link href={`/post/${notification.postId}`} className="font-semibold hover:underline">
            post
          </Link>
          .
        </p>
      );
    case 'follow':
      return <p>{authorLink} started following {recipientLink}.</p>;
    default:
      return null;
  }
}

export default function NotificationsPage() {
  const { user: currentUser } = useAuth();

  if (!currentUser) {
    return <div className="max-w-2xl mx-auto py-8 px-4 sm:px-6 lg:px-8">Loading notifications...</div>;
  }

  const notifications = placeholderNotifications;

  const getNotificationTimestamp = (timestamp: any) => {
    if (!timestamp) return 'Just now';
    let date = new Date(timestamp);
    return formatDistanceToNow(date, { addSuffix: true });
  }

  return (
    <div className="max-w-2xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <header className="mb-8">
        <h1 className="text-4xl font-headline font-bold tracking-tight text-foreground">
          All Activity
        </h1>
      </header>

      <Card>
        <CardContent className="p-0">
          <div className="flow-root">
            <div className="divide-y divide-border">
              {notifications.map((notification) => (
                <div
                  key={notification.id}
                  className={cn(
                    'p-4 flex items-start gap-4 transition-colors',
                    !notification.read && notification.recipientId === currentUser.id && 'bg-muted/50'
                  )}
                >
                  <UserAvatar userId={notification.authorId} className="mt-1" />
                  <div className="flex-1">
                    <NotificationText notification={notification} />
                    <p className="text-sm text-muted-foreground mt-1">
                      {getNotificationTimestamp(notification.timestamp)}
                    </p>
                  </div>
                  <div className="mt-1">
                    <NotificationIcon type={notification.type} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
