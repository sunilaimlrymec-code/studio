import { User, Post, Comment, Notification, Message, Conversation } from './types';
import { subMinutes, subHours, subDays } from 'date-fns';

export const users: User[] = [
  {
    id: 'user-1',
    name: 'Sophia Davis',
    username: 'sophia_d',
    avatar: 'https://images.unsplash.com/photo-1609505848912-b7c3b8b4beda?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw3fHx3b21hbiUyMHBvcnRyYWl0fGVufDB8fHx8MTc2MDgzNjQ2Mnww&ixlib=rb-4.1.0&q=80&w=1080',
    bio: 'Digital artist creating vibrant worlds. Coffee enthusiast. Cat mom.',
  },
  {
    id: 'user-2',
    name: 'Alex Chen',
    username: 'alex_chen',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxtYW4lMjBwb3J0cmFpdHxlbnwwfHx8fDE3NjA4MzQ4MTV8MA&ixlib=rb-4.1.0&q=80&w=1080',
    bio: 'Photographer capturing moments. Avid hiker and traveler. Exploring the world one snapshot at a time.',
  },
  {
    id: 'user-3',
    name: 'Isabella Rodriguez',
    username: 'isa_r',
    avatar: 'https://images.unsplash.com/photo-1581403341630-a6e0b9d2d257?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw3fHx3b21hbiUyMHByb2ZpbGV8ZW58MHx8fHwxNzYwODI5NTk2fDA&ixlib=rb-4.1.0&q=80&w=1080',
    bio: 'Baker and food blogger. Passionate about sourdough and all things pastry. Sharing my kitchen adventures.',
  },
  {
    id: 'user-4',
    name: 'Liam Goldberg',
    username: 'liam_g',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxtYW4lMjBwcm9maWxlfGVufDB8fHx8MTc2MDg1Mzk4OHww&ixlib=rb-4.1.0&q=80&w=1080',
    bio: 'Your friendly neighborhood tech enthusiast. Building the future, one line of code at a time.',
    email: 'liam@example.com',
  },
];

export function getUserById(id: string): User | undefined {
  return users.find((user) => user.id === id);
}
export function getUserByEmail(email: string): User | undefined {
  return users.find((user) => user.email === email);
}

export const posts: Post[] = [
  {
    id: 'post-1',
    authorId: 'user-1',
    content: 'Just finished this piece! I call it "Electric Dreams". What do you guys think?',
    image: 'https://images.unsplash.com/photo-1533208087231-c3618eab623c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwzfHxhYnN0cmFjdCUyMHBhaW50aW5nfGVufDB8fHx8MTc2MDczNDkzOXww&ixlib=rb-4.1.0&q=80&w=1080',
    timestamp: subMinutes(new Date(), 15).toISOString(),
    stats: {
      likes: 102,
      comments: 12,
    },
  },
  {
    id: 'post-2',
    authorId: 'user-2',
    content: 'Chasing the sunset along the coast. The views were absolutely breathtaking. #photography #sunset',
    image: 'https://images.unsplash.com/photo-1693790609412-4e6dc81cc00d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw5fHxjb2FzdCUyMHN1bnNldHxlbnwwfHx8fDE3NjA4NTM5ODh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    timestamp: subHours(new Date(), 2).toISOString(),
    stats: {
      likes: 256,
      comments: 34,
    },
  },
  {
    id: 'post-3',
    authorId: 'user-3',
    content: "My sourdough game is getting stronger! Look at that perfect crust. 🍞 #baking #sourdough",
    image: 'https://images.unsplash.com/photo-1591458736923-c06a260e3412?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw3fHxzb3VyZG91Z2glMjBicmVhZHxlbnwwfHx8fDE3NjA4NDU1NjZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    timestamp: subDays(new Date(), 1).toISOString(),
    stats: {
      likes: 541,
      comments: 78,
    },
  },
];

export const comments: Comment[] = [
  {
    id: 'comment-1',
    postId: 'post-1',
    authorId: 'user-2',
    content: 'Wow, the colors are amazing! So vibrant.',
    timestamp: subMinutes(new Date(), 10).toISOString(),
  },
  {
    id: 'comment-2',
    postId: 'post-1',
    authorId: 'user-3',
    content: 'This is incredible! You are so talented.',
    timestamp: subMinutes(new Date(), 5).toISOString(),
  },
];

export const notifications: Notification[] = [
    {
        id: 'notif-1',
        type: 'like',
        recipientId: 'user-4',
        authorId: 'user-1',
        postId: 'post-1',
        timestamp: subMinutes(new Date(), 30).toISOString(),
        read: false,
    },
    {
        id: 'notif-2',
        type: 'follow',
        recipientId: 'user-4',
        authorId: 'user-2',
        timestamp: subHours(new Date(), 3).toISOString(),
        read: false,
    },
    {
        id: 'notif-3',
        type: 'comment',
        recipientId: 'user-4',
        authorId: 'user-3',
        postId: 'post-3',
        timestamp: subDays(new Date(), 2).toISOString(),
        read: true,
    }
];

export const conversations: Conversation[] = [
    { id: 'convo-1', participantIds: ['user-4', 'user-1'] },
    { id: 'convo-2', participantIds: ['user-4', 'user-2'] },
];

export const messages: Message[] = [
    { id: 'msg-1', conversationId: 'convo-1', senderId: 'user-1', content: 'Hey! Loved your latest post.', timestamp: subMinutes(new Date(), 20).toISOString() },
    { id: 'msg-2', conversationId: 'convo-1', senderId: 'user-4', content: 'Thanks so much! I appreciate it.', timestamp: subMinutes(new Date(), 18).toISOString() },
    { id: 'msg-3', conversationId: 'convo-2', senderId: 'user-2', content: 'Are you free to collaborate on a project next week?', timestamp: subHours(new Date(), 1).toISOString() },
];
