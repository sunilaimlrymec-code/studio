import {
  Comment,
} from './types';
import { subMinutes } from 'date-fns';

export const comments: Comment[] = [
  { id: 'c1', authorId: '2', content: 'This is amazing!', timestamp: subMinutes(new Date(), 5).toISOString() },
  { id: 'c2', authorId: '3', content: 'I love this perspective.', timestamp: subMinutes(new Date(), 10).toISOString() },
  { id: 'c3', authorId: '1', content: 'Great shot!', timestamp: subMinutes(new Date(), 2).toISOString() },
  { id: 'c4', authorId: '4', content: 'Beautiful colors!', timestamp: subMinutes(new Date(), 1).toISOString() },
];
