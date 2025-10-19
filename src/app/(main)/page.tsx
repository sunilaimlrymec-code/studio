import { CreatePost } from '@/components/create-post';
import { PostCard } from '@/components/post-card';
import { posts } from '@/lib/placeholder-data';

export default function HomePage() {
  return (
    <div className="max-w-2xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <header className="mb-8">
        <h1 className="text-4xl font-headline font-bold tracking-tight text-foreground">
          Home
        </h1>
      </header>
      <CreatePost />
      <div className="mt-8 flow-root">
        <div className="-my-6 divide-y divide-border">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </div>
  );
}
