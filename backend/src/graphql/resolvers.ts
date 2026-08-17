import { media, pages, posts, settings } from "../db/repository.js";
import type { MediaItem, Page, Post, SiteSettings } from "../types.js";

type CreatePostInput = Omit<Post, "id" | "createdAt" | "updatedAt">;
type UpdatePostInput = Partial<CreatePostInput>;
type CreatePageInput = Omit<Page, "id" | "updatedAt">;
type UpdatePageInput = Partial<CreatePageInput>;
type CreateMediaItemInput = Omit<MediaItem, "id" | "uploadedAt">;
type UpdateSettingsInput = Partial<
  Omit<SiteSettings, "id" | "updatedAt">
>;

export const resolvers = {
  Query: {
    posts: () => posts.list(),
    post: (_: unknown, { id }: { id: string }) => posts.get(id),
    pages: () => pages.list(),
    page: (_: unknown, { id }: { id: string }) => pages.get(id),
    media: () => media.list(),
    mediaItem: (_: unknown, { id }: { id: string }) => media.get(id),
    settings: () => settings.get(),
  },
  Mutation: {
    createPost: (_: unknown, { input }: { input: CreatePostInput }) =>
      posts.create(input),
    updatePost: (
      _: unknown,
      { id, input }: { id: string; input: UpdatePostInput }
    ) => posts.update(id, input),
    deletePost: (_: unknown, { id }: { id: string }) => posts.delete(id),
    createPage: (_: unknown, { input }: { input: CreatePageInput }) =>
      pages.create(input),
    updatePage: (
      _: unknown,
      { id, input }: { id: string; input: UpdatePageInput }
    ) => pages.update(id, input),
    deletePage: (_: unknown, { id }: { id: string }) => pages.delete(id),
    createMediaItem: (
      _: unknown,
      { input }: { input: CreateMediaItemInput }
    ) => media.create(input),
    deleteMediaItem: (_: unknown, { id }: { id: string }) => media.delete(id),
    updateSettings: (
      _: unknown,
      { input }: { input: UpdateSettingsInput }
    ) => settings.update(input),
  },
};
