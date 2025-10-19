'use client';

import { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { UserAvatar } from '@/components/user-avatar';
import type { Conversation, Message, User } from '@/lib/types';
import { formatDistanceToNow } from 'date-fns';
import { Send } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useUser, useDoc, useFirestore, useMemoFirebase, useCollection } from '@/firebase';
import { collection, doc, query, where, addDoc, serverTimestamp, orderBy } from 'firebase/firestore';

const UserDisplay = ({ userId }: { userId: string }) => {
  const firestore = useFirestore();
  const userRef = useMemoFirebase(
    () => (firestore ? doc(firestore, 'users', userId) : null),
    [firestore, userId]
  );
  const { data: user } = useDoc<User>(userRef);

  if (!user) {
    return <p className="font-semibold">User</p>;
  }

  return <p className="font-semibold">{user.username}</p>;
}


export default function MessagesPage() {
  const { user: currentUser } = useUser();
  const firestore = useFirestore();

  const conversationsQuery = useMemoFirebase(() => {
    if (!firestore || !currentUser) return null;
    return query(collection(firestore, 'conversations'), where('participantIds', 'array-contains', currentUser.uid));
  }, [firestore, currentUser]);

  const { data: conversations } = useCollection<Conversation>(conversationsQuery);
  
  const [selectedConversation, setSelectedConversation] =
    useState<Conversation | null>(null);
  
  const [newMessage, setNewMessage] = useState('');

  const getParticipantId = (convo: Conversation) => {
    if (!currentUser) return null;
    return convo.participantIds.find(
      (id) => id !== currentUser.uid
    );
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!firestore || !currentUser || !selectedConversation || !newMessage.trim()) return;

    const messagesCollection = collection(firestore, 'conversations', selectedConversation.id, 'messages');
    await addDoc(messagesCollection, {
        senderId: currentUser.uid,
        content: newMessage,
        timestamp: serverTimestamp(),
    });

    setNewMessage('');
  };
  
  const conversationMessagesQuery = useMemoFirebase(() => {
    if (!firestore || !selectedConversation) return null;
    return query(collection(firestore, 'conversations', selectedConversation.id, 'messages'), orderBy('timestamp', 'asc'));
  }, [firestore, selectedConversation]);

  const { data: messages } = useCollection<Message>(conversationMessagesQuery);

  if (!currentUser) {
    return <div>Loading...</div>
  }

  return (
    <div className="h-[calc(100vh-2rem)] flex flex-col">
      <header className="px-8 py-6">
        <h1 className="text-4xl font-headline font-bold tracking-tight text-foreground">
          Messages
        </h1>
      </header>
      <div className="flex-1 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 px-8 pb-6 overflow-hidden">
        <Card className="md:col-span-1 lg:col-span-1 h-full flex flex-col">
          <CardHeader>
            <CardTitle>Contacts</CardTitle>
            <CardDescription>Select a conversation to start chatting.</CardDescription>
          </CardHeader>
          <CardContent className="p-0 flex-1">
            <ScrollArea className="h-full">
              <div className="flex flex-col">
                {conversations && conversations.map((convo) => {
                  const participantId = getParticipantId(convo);
                  if(!participantId) return null;

                  return (
                    <button
                      key={convo.id}
                      onClick={() => setSelectedConversation(convo)}
                      className={cn(
                        'flex items-center gap-4 p-4 text-left hover:bg-muted/50 transition-colors w-full',
                        selectedConversation?.id === convo.id && 'bg-muted'
                      )}
                    >
                      <UserAvatar userId={participantId} />
                      <div className="flex-1 truncate">
                        <UserDisplay userId={participantId} />
                        <p className="text-sm text-muted-foreground truncate">
                          ...
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>

        <Card className="md:col-span-2 lg:col-span-3 h-full flex flex-col">
          {selectedConversation ? (
            <>
              <CardHeader className="flex flex-row items-center gap-4 border-b">
                <UserAvatar userId={getParticipantId(selectedConversation)!} />
                <div>
                  <CardTitle>
                    <UserDisplay userId={getParticipantId(selectedConversation)!} />
                  </CardTitle>
                  <p className="text-sm text-muted-foreground">Online</p>
                </div>
              </CardHeader>
              <CardContent className="flex-1 p-0">
                <ScrollArea className="h-full p-6">
                  <div className="space-y-6">
                    {messages && messages.map((message: Message) => {
                      const isCurrentUser = message.senderId === currentUser.uid;
                      const timestamp = message.timestamp as any;
                      return (
                        <div
                          key={message.id}
                          className={cn(
                            'flex items-start gap-4',
                            isCurrentUser && 'flex-row-reverse'
                          )}
                        >
                          <UserAvatar userId={message.senderId} />
                          <div
                            className={cn(
                              'max-w-xs lg:max-w-md p-3 rounded-lg',
                              isCurrentUser
                                ? 'bg-primary text-primary-foreground'
                                : 'bg-muted'
                            )}
                          >
                            <p className="text-sm">{message.content}</p>
                            {timestamp && <p className="text-xs text-right mt-1 opacity-70">
                              {formatDistanceToNow(new Date(timestamp.seconds * 1000), {
                                addSuffix: true,
                              })}
                            </p>}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </ScrollArea>
              </CardContent>
              <div className="p-4 border-t">
                <form onSubmit={handleSendMessage} className="flex items-center gap-2">
                  <Input 
                    placeholder="Type a message..." 
                    className="flex-1"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                  />
                  <Button type="submit" size="icon">
                    <Send className="h-4 w-4" />
                  </Button>
                </form>
              </div>
            </>
          ) : (
            <div className="flex flex-1 items-center justify-center">
              <p className="text-muted-foreground">
                Select a conversation to start chatting.
              </p>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
