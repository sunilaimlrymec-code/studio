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
import { conversations, users } from '@/lib/placeholder-data';
import type { Conversation, Message, User } from '@/lib/types';
import { formatDistanceToNow } from 'date-fns';
import { Send } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useUser, useDoc, useFirestore, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';

const getUserById = (id: string, firestore: any) => {
  const userRef = useMemoFirebase(() => doc(firestore, 'users', id), [firestore, id]);
  const { data: user } = useDoc<User>(userRef);
  return user;
}


export default function MessagesPage() {
  const [selectedConversation, setSelectedConversation] =
    useState<Conversation | null>(conversations[0]);
  const { user: currentUser } = useUser();
  const firestore = useFirestore();

  const getParticipant = (convo: Conversation) => {
    if (!currentUser) return null;
    const participantId = convo.participantIds.find(
      (id) => id !== currentUser.uid
    );
    if (!participantId) return null;
    return getUserById(participantId, firestore);
  };
  
  const getSender = (senderId: string) => {
    return getUserById(senderId, firestore);
  };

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
                {conversations.map((convo) => {
                  const participantId = convo.participantIds.find(id => id !== currentUser.uid);
                  if(!participantId) return null;
                  const lastMessage = convo.messages[convo.messages.length - 1];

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
                        {/*This needs to be implemented with real data*/}
                        <p className="font-semibold">User</p>
                        <p className="text-sm text-muted-foreground truncate">
                          {lastMessage?.content}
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
                <UserAvatar userId={getParticipant(selectedConversation)!.id} />
                <div>
                  <CardTitle>
                    {getParticipant(selectedConversation)!.username}
                  </CardTitle>
                  <p className="text-sm text-muted-foreground">Online</p>
                </div>
              </CardHeader>
              <CardContent className="flex-1 p-0">
                <ScrollArea className="h-full p-6">
                  <div className="space-y-6">
                    {selectedConversation.messages.map((message: Message) => {
                      const sender = getSender(message.senderId);
                      const isCurrentUser = message.senderId === currentUser.uid;
                      if (!sender) return null;
                      return (
                        <div
                          key={message.id}
                          className={cn(
                            'flex items-start gap-4',
                            isCurrentUser && 'flex-row-reverse'
                          )}
                        >
                          <UserAvatar userId={sender.id} />
                          <div
                            className={cn(
                              'max-w-xs lg:max-w-md p-3 rounded-lg',
                              isCurrentUser
                                ? 'bg-primary text-primary-foreground'
                                : 'bg-muted'
                            )}
                          >
                            <p className="text-sm">{message.content}</p>
                            <p className="text-xs text-right mt-1 opacity-70">
                              {formatDistanceToNow(new Date(message.timestamp), {
                                addSuffix: true,
                              })}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </ScrollArea>
              </CardContent>
              <div className="p-4 border-t">
                <form className="flex items-center gap-2">
                  <Input placeholder="Type a message..." className="flex-1" />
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
