import {
  User,
  Post,
  Comment,
  Conversation,
  Notification,
} from './types';
import { subDays, subHours, subMinutes } from 'date-fns';
import { PlaceHolderImages } from './placeholder-images';

const getImage = (id: string) =>
  PlaceHolderImages.find((img) => img.id === id)?.imageUrl || '';

export const users: User[] = [
  {
    id: '1',
    name: 'Sophia Davis',
    username: 'sophia_d',
    avatar: getImage('avatar-1'),
    bio: 'Digital artist & coffee enthusiast 🎨☕️ Exploring the intersection of technology and creativity.',
    stats: { posts: 12, followers: 1250, following: 340 },
    posts: [],
  },
  {
    id: '2',
    name: 'Alex Chen',
    username: 'alex_chen',
    avatar: getImage('avatar-2'),
    bio: 'Frontend developer and aspiring photographer. Capturing moments and building pixels.',
    stats: { posts: 34, followers: 876, following: 210 },
    posts: [],
  },
  {
    id: '3',
    name: 'Isabella Rodriguez',
    username: 'isa_r',
    avatar: getImage('avatar-3'),
    bio: 'Musician and nature lover. Strumming my guitar under the stars.',
    stats: { posts: 5, followers: 2300, following: 150 },
    posts: [],
  },
  {
    id: '4',
    name: 'Liam Goldberg',
    username: 'liam_g',
    avatar: getImage('avatar-4'),
    bio: 'Chef, foodie, and world traveler. Join me on my culinary adventures!',
    stats: { posts: 78, followers: 5600, following: 50 },
    posts: [],
  },
];

export const comments: Comment[] = [
  { id: 'c1', authorId: '2', content: 'This is amazing!', timestamp: subMinutes(new Date(), 5).toISOString() },
  { id: 'c2', authorId: '3', content: 'I love this perspective.', timestamp: subMinutes(new Date(), 10).toISOString() },
  { id: 'c3', authorId: '1', content: 'Great shot!', timestamp: subMinutes(new Date(), 2).toISOString() },
  { id: 'c4', authorId: '4', content: 'Beautiful colors!', timestamp: subMinutes(new Date(), 1).toISOString() },
];

export const posts: Post[] = [
  {
    id: 'p1',
    authorId: '1',
    content: 'Just finished a new digital painting. This one was a challenge but so rewarding. What do you all think? #digitalart #procreate',
    image: getImage('post-1'),
    timestamp: subHours(new Date(), 2).toISOString(),
    stats: { likes: 152, comments: 2 },
    comments: [comments[0], comments[1]],
  },
  {
    id: 'p2',
    authorId: '2',
    content: 'Golden hour at the coast. Never gets old. 🌅 #photography #landscape',
    image: getImage('post-2'),
    timestamp: subHours(new Date(), 8).toISOString(),
    stats: { likes: 230, comments: 2 },
    comments: [comments[2], comments[3]],
  },
  {
    id: 'p3',
    authorId: '4',
    content: 'Perfecting my sourdough recipe. The smell of fresh bread is the best. #baking #sourdough',
    image: getImage('post-3'),
    timestamp: subDays(new Date(), 1).toISOString(),
    stats: { likes: 412, comments: 0 },
    comments: [],
  },
  {
    id: 'p4',
    authorId: '3',
    content: 'Wrote a new song today. Feeling inspired by the quiet of the forest. 🌳🎶 #songwriter #acoustic',
    timestamp: subDays(new Date(), 2).toISOString(),
    stats: { likes: 98, comments: 0 },
    comments: [],
  },
];

// Assign posts to users
users[0].posts = [posts[0]];
users[1].posts = [posts[1]];
users[2].posts = [posts[3]];
users[3].posts = [posts[2]];

export const conversations: Conversation[] = [
  {
    id: 'conv1',
    participantIds: ['1', '2'],
    messages: [
      { id: 'm1', senderId: '2', content: 'Hey, saw your latest art piece. It\'s incredible!', timestamp: subHours(new Date(), 1).toISOString() },
      { id: 'm2', senderId: '1', content: 'Thanks so much, Alex! I really appreciate that.', timestamp: subMinutes(new Date(), 58).toISOString() },
    ],
  },
  {
    id: 'conv2',
    participantIds: ['1', '3'],
    messages: [
      { id: 'm3', senderId: '3', content: 'Your digital art is so inspiring!', timestamp: subDays(new Date(), 1).toISOString() },
    ],
  },
];

export const notifications: Notification[] = [
    { id: 'n1', type: 'follow', authorId: '4', timestamp: subHours(new Date(), 3).toISOString(), read: false },
    { id: 'n2', type: 'like', authorId: '2', postId: 'p1', timestamp: subHours(new Date(), 2).toISOString(), read: false },
    { id: 'n3', type: 'comment', authorId: '3', postId: 'p1', timestamp: subHours(new Date(), 1).toISOString(), read: true },
    { id: 'n4', type: 'like', authorId: '1', postId: 'p2', timestamp: subDays(new Date(), 1).toISOString(), read: true },
];

export const getUserById = (id: string): User | undefined =>
  users.find((user) => user.id === id);

export const getPostById = (id: string): Post | undefined =>
    posts.find((post) => post.id === id);
