import { config } from 'dotenv';
config();

import '@/ai/flows/suggest-related-content.ts';
import '@/ai/flows/summarize-user-profile.ts';
import '@/ai/flows/moderate-user-generated-content.ts';
