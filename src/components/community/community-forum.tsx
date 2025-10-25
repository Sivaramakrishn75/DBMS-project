'use client'

import { useState, useTransition, useEffect, useRef } from 'react';
import { useFormState, useFormStatus } from 'react-dom';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Heart, MessageSquare, Send } from 'lucide-react';
import type { ForumPost } from '@/lib/types';
import { submitPost, type FormState } from '@/app/community/actions';
import { useToast } from '@/hooks/use-toast';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} size="sm">
      {pending ? 'Posting...' : 'Post'}
      <Send className="ml-2 h-4 w-4" />
    </Button>
  );
}

export default function CommunityForum({ initialPosts }: { initialPosts: ForumPost[] }) {
  const [posts, setPosts] = useState(initialPosts);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  const initialState: FormState = { message: '', success: false };
  const [state, formAction] = useFormState(submitPost, initialState);
  
  useEffect(() => {
    if (state.message) {
      if (state.success) {
        toast({
          title: 'Success!',
          description: state.message,
        });
        formRef.current?.reset();
        // The list will be updated by revalidation from the server action.
      } else {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: state.message,
        });
      }
    }
  }, [state, toast]);

  return (
    <div className="space-y-8">
      <Card>
        <CardContent className="p-4">
          <form ref={formRef} action={formAction} className="space-y-4">
            <Textarea
              name="content"
              placeholder="What's on your mind?"
              className="min-h-[100px]"
              required
            />
            <div className="flex justify-end">
              <SubmitButton />
            </div>
          </form>
        </CardContent>
      </Card>

      <div className="space-y-6">
        {initialPosts.map((post) => (
          <Card key={post.id} className="p-4 md:p-6">
            <div className="flex items-start gap-4">
              <Avatar>
                <AvatarImage src={post.avatarUrl} data-ai-hint="person face" />
                <AvatarFallback>{post.author.substring(0, 2)}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-bold">{post.author}</span>
                  <span className="text-xs text-muted-foreground">{post.timestamp}</span>
                </div>
                <p className="mt-2 text-white/90">{post.content}</p>
                <div className="mt-4 flex items-center gap-4 text-muted-foreground">
                  <Button variant="ghost" size="sm" className="flex items-center gap-2">
                    <Heart className="h-4 w-4" /> {post.likes}
                  </Button>
                  <Button variant="ghost" size="sm" className="flex items-center gap-2">
                    <MessageSquare className="h-4 w-4" /> {post.replies.length} Replies
                  </Button>
                </div>

                {post.replies.length > 0 && (
                  <div className="mt-4 space-y-4 border-l-2 pl-4">
                    {post.replies.map((reply) => (
                      <div key={reply.id} className="flex items-start gap-3">
                         <Avatar className="h-8 w-8">
                            <AvatarImage src={reply.avatarUrl} data-ai-hint="person face" />
                            <AvatarFallback>{reply.author.substring(0, 2)}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                            <div className="flex items-center gap-2">
                                <span className="font-semibold text-sm">{reply.author}</span>
                                <span className="text-xs text-muted-foreground">{reply.timestamp}</span>
                            </div>
                            <p className="mt-1 text-sm text-white/80">{reply.content}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
