import { randomUUID } from "node:crypto";
import {
  DeleteCommand,
  GetCommand,
  PutCommand,
  QueryCommand,
} from "@aws-sdk/lib-dynamodb";
import { docClient, TABLE_NAME } from "./client.js";
import type { MediaItem, Page, Post, SiteSettings } from "../types.js";

export type EntityType = "POST" | "PAGE" | "MEDIA" | "SETTINGS";

export const SETTINGS_ID = "site";

interface Keyed {
  PK: EntityType;
  SK: string;
}

function stripKeys<T>(item: Record<string, unknown>): T {
  const { PK, SK, ...rest } = item as Keyed & Record<string, unknown>;
  return rest as T;
}

async function listByType<T>(type: EntityType): Promise<T[]> {
  const result = await docClient.send(
    new QueryCommand({
      TableName: TABLE_NAME,
      KeyConditionExpression: "PK = :pk",
      ExpressionAttributeValues: { ":pk": type },
    })
  );
  return (result.Items ?? []).map((item) => stripKeys<T>(item));
}

async function getByTypeAndId<T>(type: EntityType, id: string): Promise<T | null> {
  const result = await docClient.send(
    new GetCommand({ TableName: TABLE_NAME, Key: { PK: type, SK: id } })
  );
  return result.Item ? stripKeys<T>(result.Item) : null;
}

export async function putItem(
  type: EntityType,
  id: string,
  item: object
): Promise<void> {
  await docClient.send(
    new PutCommand({
      TableName: TABLE_NAME,
      Item: { PK: type, SK: id, ...item },
    })
  );
}

async function deleteItem(type: EntityType, id: string): Promise<void> {
  await docClient.send(
    new DeleteCommand({ TableName: TABLE_NAME, Key: { PK: type, SK: id } })
  );
}

export const posts = {
  list: () => listByType<Post>("POST"),
  get: (id: string) => getByTypeAndId<Post>("POST", id),
  async create(
    input: Omit<Post, "id" | "createdAt" | "updatedAt">
  ): Promise<Post> {
    const now = new Date().toISOString();
    const post: Post = { ...input, id: randomUUID(), createdAt: now, updatedAt: now };
    await putItem("POST", post.id, post);
    return post;
  },
  async update(
    id: string,
    updates: Partial<Omit<Post, "id" | "createdAt">>
  ): Promise<Post | null> {
    const existing = await getByTypeAndId<Post>("POST", id);
    if (!existing) return null;
    const updated: Post = {
      ...existing,
      ...updates,
      id,
      updatedAt: new Date().toISOString(),
    };
    await putItem("POST", id, updated);
    return updated;
  },
  async delete(id: string): Promise<boolean> {
    const existing = await getByTypeAndId<Post>("POST", id);
    if (!existing) return false;
    await deleteItem("POST", id);
    return true;
  },
};

export const pages = {
  list: () => listByType<Page>("PAGE"),
  get: (id: string) => getByTypeAndId<Page>("PAGE", id),
  async create(input: Omit<Page, "id" | "updatedAt">): Promise<Page> {
    const page: Page = {
      ...input,
      id: randomUUID(),
      updatedAt: new Date().toISOString(),
    };
    await putItem("PAGE", page.id, page);
    return page;
  },
  async update(
    id: string,
    updates: Partial<Omit<Page, "id">>
  ): Promise<Page | null> {
    const existing = await getByTypeAndId<Page>("PAGE", id);
    if (!existing) return null;
    const updated: Page = {
      ...existing,
      ...updates,
      id,
      updatedAt: new Date().toISOString(),
    };
    await putItem("PAGE", id, updated);
    return updated;
  },
  async delete(id: string): Promise<boolean> {
    const existing = await getByTypeAndId<Page>("PAGE", id);
    if (!existing) return false;
    await deleteItem("PAGE", id);
    return true;
  },
};

export const media = {
  list: () => listByType<MediaItem>("MEDIA"),
  get: (id: string) => getByTypeAndId<MediaItem>("MEDIA", id),
  async create(input: Omit<MediaItem, "id" | "uploadedAt">): Promise<MediaItem> {
    const item: MediaItem = {
      ...input,
      id: randomUUID(),
      uploadedAt: new Date().toISOString(),
    };
    await putItem("MEDIA", item.id, item);
    return item;
  },
  async delete(id: string): Promise<boolean> {
    const existing = await getByTypeAndId<MediaItem>("MEDIA", id);
    if (!existing) return false;
    await deleteItem("MEDIA", id);
    return true;
  },
};

const DEFAULT_SETTINGS: Omit<SiteSettings, "updatedAt"> = {
  id: SETTINGS_ID,
  siteName: "My Awesome Site",
  tagline: "Content that matters.",
  postsPerPage: 10,
  allowComments: true,
};

export const settings = {
  async get(): Promise<SiteSettings> {
    const existing = await getByTypeAndId<SiteSettings>("SETTINGS", SETTINGS_ID);
    return (
      existing ?? { ...DEFAULT_SETTINGS, updatedAt: new Date().toISOString() }
    );
  },
  async update(
    updates: Partial<Omit<SiteSettings, "id" | "updatedAt">>
  ): Promise<SiteSettings> {
    const current = await settings.get();
    const updated: SiteSettings = {
      ...current,
      ...updates,
      id: SETTINGS_ID,
      updatedAt: new Date().toISOString(),
    };
    await putItem("SETTINGS", SETTINGS_ID, updated);
    return updated;
  },
};
