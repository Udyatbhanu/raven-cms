export type ContentStatus = "draft" | "published" | "archived";

export interface Post {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  status: ContentStatus;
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
  status: ContentStatus;
  updatedAt: string;
}

export type MediaType = "image" | "video" | "document";

export interface MediaItem {
  id: string;
  name: string;
  type: MediaType;
  size: string;
  uploadedAt: string;
  color: string;
}

export interface SiteSettings {
  id: string;
  siteName: string;
  tagline: string;
  postsPerPage: number;
  allowComments: boolean;
  updatedAt: string;
}
