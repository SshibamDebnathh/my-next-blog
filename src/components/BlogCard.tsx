import React from "react";
import Link from "next/link";

interface BlogCardProps {
  post: {
    id: number;
    title: string;
    body: string;
  };
}

const BlogCard: React.FC<BlogCardProps> = ({ post }) => {
  return (
    <div className="p-4 border rounded hover:shadow">
      <Link href={`/posts/${post.id}`}>
        <h2 className="text-xl font-bold hover:underline">{post.title}</h2>
      </Link>
      <p className="text-sm text-gray-600">{post.body.slice(0, 100)}...</p>
    </div>
  );
};

export default BlogCard;
