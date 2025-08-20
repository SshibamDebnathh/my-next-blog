import React from "react";

type Props = {
  params: Promise<{ slug: string }>;
};

type Post = {
  id: number;
  title: string;
  body: string;
  userId: number;
};

async function getPost(slug: string): Promise<Post> {
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${slug}`);
  
  if (!res.ok) {
    throw new Error(`Failed to fetch post: ${res.status}`);
  }
  
  return res.json();
}

export default async function PostDetailPage({ params }: Props) {
  try {
    const { slug } = await params;
    const post = await getPost(slug);

    return (
      <div className="max-w-3xl mx-auto p-6">
        <h1 className="text-3xl font-bold mb-2">{post.title}</h1>
        <p className="text-gray-700 leading-relaxed">{post.body}</p>
      </div>
    );
  } catch (error) {
    return (
      <div className="max-w-3xl mx-auto p-6">
        <h1 className="text-3xl font-bold mb-2 text-red-600">Error</h1>
        <p className="text-gray-700">
          Failed to load the post. Please try again later.
        </p>
      </div>
    );
  }
}