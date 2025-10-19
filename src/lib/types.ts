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
};

export type Comment = {
  id: string;
  authorId: string;
  content: string;
  timestamp: Timestamp | string;
};

export type Message = {
  id: string;
  senderId: string;
  content: string;
  timestamp: Timestamp | string;
};

export type Conversation = {
  id: string;
  participantIds: string[];
};

export type Notification = {
  id: string;
  type: 'follow' | 'like' | 'comment';
  recipientId: string;
  authorId: string;
  postId?: string;
  timestamp: Timestamp | string;
  read: boolean;
};
