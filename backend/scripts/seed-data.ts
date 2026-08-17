import type { MediaItem, Page, Post, SiteSettings } from "../src/types.js";

export const seedPosts: Post[] = [
  {
    id: "1",
    title: "Getting Started with Our Platform",
    slug: "getting-started-with-our-platform",
    excerpt: "A beginner's guide to setting up your first project.",
    content:
      "Welcome to the platform! This guide walks you through creating your first project, inviting teammates, and publishing your first piece of content.\n\nStart by heading to the dashboard and clicking 'New Project'. From there you can configure your workspace settings and invite collaborators.",
    status: "published",
    author: "Jane Cooper",
    tags: ["guide", "onboarding"],
    createdAt: "2026-07-02T10:00:00Z",
    updatedAt: "2026-08-01T14:30:00Z",
  },
  {
    id: "2",
    title: "10 Tips for Better Content Writing",
    slug: "10-tips-for-better-content-writing",
    excerpt: "Practical advice to level up your writing workflow.",
    content:
      "Great content starts with clear thinking. Here are ten practical tips:\n\n1. Know your audience.\n2. Lead with the main point.\n3. Use short sentences.\n4. Break up long paragraphs.\n5. Prefer active voice.\n6. Cut filler words.\n7. Use concrete examples.\n8. Edit ruthlessly.\n9. Read your draft aloud.\n10. Ship, then iterate.",
    status: "published",
    author: "Devon Lane",
    tags: ["writing", "tips"],
    createdAt: "2026-07-15T09:20:00Z",
    updatedAt: "2026-07-20T11:00:00Z",
  },
  {
    id: "3",
    title: "Q3 Product Roadmap Preview",
    slug: "q3-product-roadmap-preview",
    excerpt: "A sneak peek at what we're shipping next quarter.",
    content:
      "We're excited to share a preview of our Q3 roadmap. Highlights include a redesigned editor, granular publishing permissions, and a new media pipeline.\n\nStay tuned for the full announcement.",
    status: "draft",
    author: "Jane Cooper",
    tags: ["roadmap", "announcement"],
    createdAt: "2026-08-05T16:45:00Z",
    updatedAt: "2026-08-10T08:15:00Z",
  },
  {
    id: "4",
    title: "How We Migrated to a Headless Architecture",
    slug: "how-we-migrated-to-headless",
    excerpt: "Lessons learned from decoupling our frontend and backend.",
    content:
      "Moving to a headless architecture let us ship faster across web and mobile. In this post we cover the migration plan, the pitfalls we hit, and the wins we saw after launch.",
    status: "published",
    author: "Courtney Henry",
    tags: ["engineering", "case-study"],
    createdAt: "2026-06-18T13:10:00Z",
    updatedAt: "2026-06-25T10:05:00Z",
  },
  {
    id: "5",
    title: "Legacy Editor Sunset Notice",
    slug: "legacy-editor-sunset-notice",
    excerpt: "The legacy editor will be retired at the end of the year.",
    content:
      "We will be sunsetting the legacy editor on December 31st. All existing documents will be automatically migrated to the new editor.",
    status: "archived",
    author: "Devon Lane",
    tags: ["announcement"],
    createdAt: "2026-05-01T09:00:00Z",
    updatedAt: "2026-05-02T12:00:00Z",
  },
];

export const seedPages: Page[] = [
  {
    id: "p1",
    title: "Home",
    slug: "/",
    content: "Landing page content with hero section and feature highlights.",
    status: "published",
    updatedAt: "2026-08-12T09:00:00Z",
  },
  {
    id: "p2",
    title: "About Us",
    slug: "/about",
    content: "Our story, mission, and the team behind the product.",
    status: "published",
    updatedAt: "2026-07-28T15:20:00Z",
  },
  {
    id: "p3",
    title: "Contact",
    slug: "/contact",
    content: "Contact form and office locations.",
    status: "published",
    updatedAt: "2026-07-10T11:45:00Z",
  },
  {
    id: "p4",
    title: "Careers",
    slug: "/careers",
    content: "Open roles and benefits. Currently being revamped.",
    status: "draft",
    updatedAt: "2026-08-14T17:30:00Z",
  },
];

export const seedMedia: MediaItem[] = [
  { id: "m1", name: "hero-banner.png", type: "image", size: "1.2 MB", uploadedAt: "2026-08-10T10:00:00Z", color: "bg-blue-200" },
  { id: "m2", name: "team-photo.jpg", type: "image", size: "3.4 MB", uploadedAt: "2026-08-08T14:30:00Z", color: "bg-emerald-200" },
  { id: "m3", name: "product-demo.mp4", type: "video", size: "24.8 MB", uploadedAt: "2026-08-05T09:15:00Z", color: "bg-purple-200" },
  { id: "m4", name: "brand-guidelines.pdf", type: "document", size: "890 KB", uploadedAt: "2026-07-30T16:00:00Z", color: "bg-amber-200" },
  { id: "m5", name: "office-tour.jpg", type: "image", size: "2.1 MB", uploadedAt: "2026-07-22T11:20:00Z", color: "bg-rose-200" },
  { id: "m6", name: "press-kit.zip", type: "document", size: "12.5 MB", uploadedAt: "2026-07-15T08:45:00Z", color: "bg-cyan-200" },
  { id: "m7", name: "launch-teaser.mp4", type: "video", size: "18.2 MB", uploadedAt: "2026-07-01T13:00:00Z", color: "bg-indigo-200" },
  { id: "m8", name: "feature-diagram.png", type: "image", size: "640 KB", uploadedAt: "2026-06-20T10:30:00Z", color: "bg-teal-200" },
];

export const seedSettings: SiteSettings = {
  id: "site",
  siteName: "My Awesome Site",
  tagline: "Content that matters.",
  postsPerPage: 10,
  allowComments: true,
  updatedAt: "2026-08-15T00:00:00Z",
};
