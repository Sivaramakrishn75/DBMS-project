import { getForumPosts } from "@/lib/data";
import CommunityForum from "@/components/community/community-forum";

export default function CommunityPage() {
    const initialPosts = getForumPosts();

    return (
        <div className="container mx-auto max-w-4xl py-8">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl font-headline">
                    Fan Forum
                </h1>
                <p className="mt-4 text-lg text-muted-foreground">
                    Join the discussion, share your thoughts, and connect with fellow Kabaddi fans!
                </p>
            </div>
            
            <CommunityForum initialPosts={initialPosts} />
        </div>
    );
}