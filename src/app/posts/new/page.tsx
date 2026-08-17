"use client";

import PageHeader from "@/components/PageHeader";
import PostForm from "@/components/PostForm";

export default function NewPostPage() {
  return (
    <div>
      <PageHeader title="New Post" description="Draft a new blog post." />
      <PostForm />
    </div>
  );
}
