'use server';

import { moderateUserGeneratedContent } from '@/ai/flows/moderate-user-generated-content';
import { revalidatePath } from 'next/cache';

export async function moderateContent(prevState: any, formData: FormData) {
  const content = formData.get('content') as string;
  if (!content) {
    return {
      isViolation: true,
      reason: 'Content cannot be empty.',
      category: 'None',
    };
  }
  
  try {
    const result = await moderateUserGeneratedContent({ content });
    revalidatePath('/moderation');
    return result;
  } catch (error) {
    console.error('Error moderating content:', error);
    return {
      isViolation: true,
      reason: 'An error occurred during moderation. Please try again.',
      category: 'None',
    };
  }
}
