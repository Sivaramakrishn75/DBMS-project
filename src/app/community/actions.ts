'use server'

import { revalidatePath } from 'next/cache'
import { z } from 'zod'
import { moderateCommunityPost } from '@/ai/flows/moderate-community-posts'

// This is a mock database. In a real app, you would interact with Firestore.
import { getForumPosts } from '@/lib/data';
import type { ForumPost } from '@/lib/types';

let posts: ForumPost[] = getForumPosts();

const addPostToDatabase = async (content: string) => {
  const newPost: ForumPost = {
    id: `post-${Date.now()}`,
    author: 'KabaddiFan',
    avatarUrl: 'https://picsum.photos/seed/useravatar/40/40',
    timestamp: 'Just now',
    content,
    likes: 0,
    replies: [],
  };
  posts.unshift(newPost); // Add to the start of the array
  return newPost;
};

const formSchema = z.object({
  content: z.string().min(10, 'Post must be at least 10 characters long.').max(500, 'Post must be 500 characters or less.'),
})

export type FormState = {
  message: string;
  success: boolean;
};

export async function submitPost(prevState: FormState, formData: FormData): Promise<FormState> {
  const validatedFields = formSchema.safeParse({
    content: formData.get('content'),
  })

  if (!validatedFields.success) {
    return {
      message: validatedFields.error.flatten().fieldErrors.content?.[0] || 'Invalid input.',
      success: false,
    }
  }

  const { content } = validatedFields.data

  try {
    const moderationResult = await moderateCommunityPost({ text: content });

    if (!moderationResult.isAppropriate) {
      return {
        message: `Post is inappropriate: ${moderationResult.reason || 'Violates community guidelines.'}`,
        success: false,
      }
    }
    
    await addPostToDatabase(content);

    revalidatePath('/community')
    return { message: 'Post submitted successfully!', success: true }
  } catch (error) {
    console.error(error);
    return { message: 'An AI error occurred. Please try again.', success: false }
  }
}
