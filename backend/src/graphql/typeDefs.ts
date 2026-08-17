export const typeDefs = /* GraphQL */ `
  enum ContentStatus {
    draft
    published
    archived
  }

  enum MediaType {
    image
    video
    document
  }

  type Post {
    id: ID!
    title: String!
    slug: String!
    excerpt: String!
    content: String!
    status: ContentStatus!
    author: String!
    tags: [String!]!
    createdAt: String!
    updatedAt: String!
  }

  type Page {
    id: ID!
    title: String!
    slug: String!
    content: String!
    status: ContentStatus!
    updatedAt: String!
  }

  type MediaItem {
    id: ID!
    name: String!
    type: MediaType!
    size: String!
    uploadedAt: String!
    color: String!
  }

  type SiteSettings {
    id: ID!
    siteName: String!
    tagline: String!
    postsPerPage: Int!
    allowComments: Boolean!
    updatedAt: String!
  }

  input CreatePostInput {
    title: String!
    slug: String!
    excerpt: String!
    content: String!
    status: ContentStatus!
    author: String!
    tags: [String!]!
  }

  input UpdatePostInput {
    title: String
    slug: String
    excerpt: String
    content: String
    status: ContentStatus
    author: String
    tags: [String!]
  }

  input CreatePageInput {
    title: String!
    slug: String!
    content: String!
    status: ContentStatus!
  }

  input UpdatePageInput {
    title: String
    slug: String
    content: String
    status: ContentStatus
  }

  input CreateMediaItemInput {
    name: String!
    type: MediaType!
    size: String!
    color: String!
  }

  input UpdateSettingsInput {
    siteName: String
    tagline: String
    postsPerPage: Int
    allowComments: Boolean
  }

  type Query {
    posts: [Post!]!
    post(id: ID!): Post
    pages: [Page!]!
    page(id: ID!): Page
    media: [MediaItem!]!
    mediaItem(id: ID!): MediaItem
    settings: SiteSettings!
  }

  type Mutation {
    createPost(input: CreatePostInput!): Post!
    updatePost(id: ID!, input: UpdatePostInput!): Post
    deletePost(id: ID!): Boolean!
    createPage(input: CreatePageInput!): Page!
    updatePage(id: ID!, input: UpdatePageInput!): Page
    deletePage(id: ID!): Boolean!
    createMediaItem(input: CreateMediaItemInput!): MediaItem!
    deleteMediaItem(id: ID!): Boolean!
    updateSettings(input: UpdateSettingsInput!): SiteSettings!
  }
`;
