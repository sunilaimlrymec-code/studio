'use client';

import { Bell, Heart, MessageCircle, UserPlus } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { UserAvatar } from '@/components/user-avatar';
import { formatDistanceToNow } from 'date-fns';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import type { Notification, User } from '@/lib/types';
import { useDoc, useFirestore, useMemoFirebase, useCollection, useUser } from '@/firebase';
import { collection, doc, query, where, Timestamp, orderBy } from 'firebase/firestore';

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
  const firestore = useFirestore();
  const userRef = useMemoFirebase(() => firestore ? doc(firestore, 'users', notification.authorId) : null, [firestore, notification.authorId]);
  const { data: user } = useDoc<User>(userRef);
  
  if (!user) return null;

  const userLink = (
    <Link href={`/profile/${user.id}`} className="font-semibold hover:underline">
      {user.username}
    </Link>
  );

  switch (notification.type) {
    case 'like':
      return (
        <p>
          {userLink} liked your{' '}
          <Link href={`/post/${notification.postId}`} className="font-semibold hover:underline">
            post
          </Link>
          .
        </p>
      );
    case 'comment':
      return (
        <p>
          {userLink} commented on your{' '}
          <Link href={`/post/${notification.postId}`} className="font-semibold hover:underline">
            post
          </Link>
          .
        </p>
      );
    case 'follow':
      return <p>{userLink} started following you.</p>;
    default:
      return null;
  }
}

export default function NotificationsPage() {
  const { user: currentUser } = useUser();
  const firestore = useFirestore();

  const notificationsQuery = useMemoFirebase(() => {
    if (!firestore || !currentUser) return null;
    return query(collection(firestore, 'notifications'), where('recipientId', '==', currentUser.uid), orderBy('timestamp', 'desc'));
  }, [firestore, currentUser]);

  const { data: notifications } = useCollection<Notification>(notificationsQuery);

  const getNotificationTimestamp = (timestamp: any) => {
    if (!timestamp) return 'Just now';
    let date: Date;
    if (timestamp instanceof Timestamp) {
      date = timestamp.toDate();
    } else if (typeof timestamp === 'string') {
      date = new Date(timestamp);
    } else if (timestamp.seconds) {
      date = new Date(timestamp.seconds * 1000)
    }
    else {
        return "a while ago";
    }
    return formatDistanceToNow(date, { addSuffix: true });
  }

  if (!notifications) {
    return <div className="max-w-2xl mx-auto py-8 px-4 sm:px-6 lg:px-8">Loading notifications...</div>;
  }

  return (
    <div className="max-w-2xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <header className="mb-8">
        <h1 className="text-4xl font-headline font-bold tracking-tight text-foreground">
          Notifications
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
                    !notification.read && 'bg-muted/50'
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
