import React from "react";
import BlogCard from "@/components/BlogCard";

type Post = {
  id: number;
  title: string;
  body: string;
};

async function getPosts(): Promise<Post[]> {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");
  return res.json();
}

export default async function BlogPage() {
  const posts = await getPosts();
  const limitedPosts = posts.slice(0, 6);

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-semibold mb-6">Blog Posts</h1>

      <div className="grid gap-4">
        {limitedPosts.map((post) => (
          <BlogCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}
