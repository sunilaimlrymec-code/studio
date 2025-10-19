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
import type { Conversation, Message } from '@/lib/types';
import { formatDistanceToNow } from 'date-fns';
import { Send } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuth } from '@/hooks/use-auth';
import { conversations as allConversations, messages as allMessages, users as allUsers } from '@/lib/placeholder-data';
import { getUserById } from '@/lib/placeholder-data';

const UserDisplay = ({ userId }: { userId: string }) => {
    const user = getUserById(userId);

  if (!user) {
    return <p className="font-semibold">User</p>;
  }

  return <p className="font-semibold">{user.username}</p>;
}


export default function MessagesPage() {
  const { user: currentUser } = useAuth();
  
  const [conversations] = useState(allConversations);
  const [messages, setMessages] = useState<Message[]>([]);
  
  const [selectedConversation, setSelectedConversation] =
    useState<Conversation | null>(null);
  
  const [newMessage, setNewMessage] = useState('');

  const getParticipantId = (convo: Conversation) => {
    if (!currentUser) return convo.participantIds[0];
    return convo.participantIds.find(
      (id) => id !== currentUser.id
    ) || convo.participantIds.find(id => id !== convo.participantIds[0]);
  };
  
  const getOtherParticipant = (convo: Conversation) => {
     if (!currentUser) return convo.participantIds[1];
     return convo.participantIds.find(p => p !== currentUser.id);
  }

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser || !selectedConversation || !newMessage.trim()) return;

    const newMsg: Message = {
        id: `msg-${Date.now()}`,
        conversationId: selectedConversation.id,
        senderId: currentUser.id,
        content: newMessage,
        timestamp: new Date().toISOString(),
    };

    setMessages([...messages, newMsg]);
    setNewMessage('');
  };
  
  const selectConversation = (convo: Conversation) => {
    setSelectedConversation(convo);
    setMessages(allMessages.filter(m => m.conversationId === convo.id));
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
            <CardTitle>All Conversations</CardTitle>
            <CardDescription>Select a conversation to view.</CardDescription>
          </CardHeader>
          <CardContent className="p-0 flex-1">
            <ScrollArea className="h-full">
              <div className="flex flex-col">
                {conversations && conversations.map((convo) => {
                  const participant1 = getUserById(convo.participantIds[0]);
                  const participant2 = getUserById(convo.participantIds[1]);

                  return (
                    <button
                      key={convo.id}
                      onClick={() => selectConversation(convo)}
                      className={cn(
                        'flex items-center gap-4 p-4 text-left hover:bg-muted/50 transition-colors w-full',
                        selectedConversation?.id === convo.id && 'bg-muted'
                      )}
                    >
                      <div className="flex -space-x-4">
                        <UserAvatar userId={convo.participantIds[0]} />
                        <UserAvatar userId={convo.participantIds[1]} />
                      </div>
                      <div className="flex-1 truncate">
                        <p className="font-semibold text-sm">{participant1?.username} & {participant2?.username}</p>
                        <p className="text-sm text-muted-foreground truncate">
                          Conversation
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
                <div className="flex -space-x-2">
                    <UserAvatar userId={selectedConversation.participantIds[0]} />
                    <UserAvatar userId={selectedConversation.participantIds[1]} />
                </div>
                <div>
                  <CardTitle>
                    <UserDisplay userId={selectedConversation.participantIds[0]} /> & <UserDisplay userId={selectedConversation.participantIds[1]} />
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="flex-1 p-0">
                <ScrollArea className="h-full p-6">
                  <div className="space-y-6">
                    {messages && messages.map((message: Message) => {
                      const isCurrentUser = message.senderId === currentUser.id;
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
                            {message.timestamp && <p className="text-xs text-right mt-1 opacity-70">
                              {formatDistanceToNow(new Date(message.timestamp), {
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
                Select a conversation to view the chat.
              </p>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
