export type PostStatus = "draft" | "published" | "archived";

export interface Post {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  status: PostStatus;
  author: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

export interface Page {
  id: string;
  title: string;
  slug: string;
  content: string;
  status: PostStatus;
  updatedAt: string;
}

export interface MediaItem {
  id: string;
  name: string;
  type: "image" | "video" | "document";
  size: string;
  uploadedAt: string;
  color: string;
}
