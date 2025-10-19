
export type User = {
  id: string;
  name?: string;
  username: string;
  email?: string;
  avatar?: string;
  bio?: string;
};

export type Post = {
  id: string;
  authorId: string;
  content: string;
  image?: string;
  timestamp: string;
  stats: {
    likes: number;
    comments: number;
  };
};

export type Comment = {
  id: string;
  postId: string;
  authorId: string;
  content: string;
  timestamp: string;
};

export type Message = {
  id: string;
  conversationId: string;
  senderId: string;
  content: string;
  timestamp: string;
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
  timestamp: string;
  read: boolean;
};
