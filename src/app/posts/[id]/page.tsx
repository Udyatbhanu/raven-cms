"use client";

import { use } from "react";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import PostForm from "@/components/PostForm";
import { useCms } from "@/lib/store";

export default function EditPostPage({ params }: PageProps<"/posts/[id]">) {
  const { id } = use(params);
  const { posts } = useCms();
  const post = posts.find((p) => p.id === id);

  if (!post) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <h1 className="text-xl font-semibold text-gray-900">Post not found</h1>
        <p className="mt-2 text-sm text-gray-500">
          This post may have been deleted.
        </p>
        <Link
          href="/posts"
          className="mt-4 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-700"
        >
          Back to posts
        </Link>
      </div>
    );
  }

  return (
    <div>
      <PageHeader title="Edit Post" description={post.title} />
      <PostForm post={post} />
    </div>
  );
}
