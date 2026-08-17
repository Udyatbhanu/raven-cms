"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { initialMedia, initialPages, initialPosts } from "./data";
import type { MediaItem, Page, Post } from "./types";

interface CmsStore {
  posts: Post[];
  pages: Page[];
  media: MediaItem[];
  createPost: (post: Omit<Post, "id" | "createdAt" | "updatedAt">) => Post;
  updatePost: (id: string, updates: Partial<Omit<Post, "id" | "createdAt">>) => void;
  deletePost: (id: string) => void;
}

const CmsContext = createContext<CmsStore | null>(null);

export function CmsProvider({ children }: { children: ReactNode }) {
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [pages] = useState<Page[]>(initialPages);
  const [media] = useState<MediaItem[]>(initialMedia);

  const createPost: CmsStore["createPost"] = (post) => {
    const now = new Date().toISOString();
    const newPost: Post = {
      ...post,
      id: crypto.randomUUID(),
      createdAt: now,
      updatedAt: now,
    };
    setPosts((prev) => [newPost, ...prev]);
    return newPost;
  };

  const updatePost: CmsStore["updatePost"] = (id, updates) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, ...updates, updatedAt: new Date().toISOString() } : p
      )
    );
  };

  const deletePost: CmsStore["deletePost"] = (id) => {
    setPosts((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <CmsContext.Provider value={{ posts, pages, media, createPost, updatePost, deletePost }}>
      {children}
    </CmsContext.Provider>
  );
}

export function useCms(): CmsStore {
  const ctx = useContext(CmsContext);
  if (!ctx) throw new Error("useCms must be used within a CmsProvider");
  return ctx;
}
