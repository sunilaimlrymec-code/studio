import { Timestamp } from "firebase/firestore";

export type User = {
  id: string;
  name?: string;
  username: string;
  avatar?: string;
  bio?: string;
};

export type Post = {
  id: string;
  authorId: string;
  content: string;
  image?: string;
  timestamp: Timestamp | string;
  stats: {
    likes: number;
    comments: number;
  };
  comments: Comment[];
};

export type Comment = {
  id: string;
  authorId: string;
  content: string;
  timestamp: string;
};

export type Message = {
  id: string;
  senderId: string;
  content: string;
  timestamp: string;
};

export type Conversation = {
  id: string;
  participantIds: string[];
  messages: Message[];
};

export type Notification = {
  id: string;
  type: 'follow' | 'like' | 'comment';
  recipientId: string;
  authorId: string;
  postId?: string;
  timestamp: string;
  read: boolean;
};
