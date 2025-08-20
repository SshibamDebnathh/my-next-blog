import React from "react";
import { useParams } from 'next/navigation';   // optional if you want params

type Props = {
  params: {
    slug: string;
  };
};

// This is the page that handles dynamic route like /posts/hello-world
const PostDetailPage = ({ params }: Props) => {
  const { slug } = params;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Post: {slug}</h1>
      <p>This is the post details page for: {slug}</p>
      {/* Later you'll fetch data based on slug */}
    </div>
  );
};

export default PostDetailPage;
