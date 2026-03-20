import { sql } from "drizzle-orm";
import { mysqlTable, varchar, text, int, timestamp } from "drizzle-orm/mysql-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

function generateRandomTenDigitId(): string {
  return Math.floor(1000000000 + Math.random() * 9000000000).toString();
}

// Bảng users cho authentication
export const users = mysqlTable("users", {
  id: varchar("id", { length: 36 }).primaryKey().$defaultFn(() => crypto.randomUUID()),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// Bảng admin users (liên kết với Firebase)
export const adminUsers = mysqlTable("admin_users", {
  id: varchar("id", { length: 36 }).primaryKey().$defaultFn(() => crypto.randomUUID()),
  firebaseUid: text("firebase_uid").notNull().unique(),
  email: varchar("email", { length: 255 }).notNull(),
  displayName: varchar("display_name", { length: 255 }),
  photoUrl: text("photo_url"),
  bio: text("bio"),
  location: varchar("location", { length: 255 }),
  avatarUrl: text("avatar_url"),
  role: varchar("role", { length: 50 }).notNull().default("user"), // admin, artist, user
  status: varchar("status", { length: 50 }).notNull().default("active"), // active, inactive
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
});

// Bảng artworks
export const artworks = mysqlTable("artworks", {
  id: varchar("id", { length: 36 }).primaryKey().$defaultFn(() => generateRandomTenDigitId()),
  title: varchar("title", { length: 255 }).notNull(),
  artist: varchar("artist", { length: 255 }).notNull(),
  description: text("description"),
  imageUrl: text("image_url").notNull(),
  thumbnailUrl: text("thumbnail_url"), // Thumbnail for videos
  mediaType: varchar("media_type", { length: 50 }).notNull().default("image"), // image, video
  likes: int("likes").notNull().default(0),
  views: int("views").notNull().default(0),
  status: varchar("status", { length: 50 }).notNull().default("published"), // published, draft, scheduled, archived
  scheduledAt: timestamp("scheduled_at"),
  userId: varchar("user_id", { length: 36 }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
});

// Bảng blog posts
export const blogPosts = mysqlTable("blog_posts", {
  id: varchar("id", { length: 36 }).primaryKey().$defaultFn(() => crypto.randomUUID()),
  title: varchar("title", { length: 255 }).notNull(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  content: text("content").notNull(),
  excerpt: text("excerpt"),
  coverImage: text("cover_image"),
  authorId: varchar("author_id", { length: 36 }),
  status: varchar("status", { length: 50 }).notNull().default("draft"), // draft, published, archived
  publishedAt: timestamp("published_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
});

// Bảng job listings
export const jobListings = mysqlTable("job_listings", {
  id: varchar("id", { length: 36 }).primaryKey().$defaultFn(() => crypto.randomUUID()),
  title: varchar("title", { length: 255 }).notNull(),
  company: varchar("company", { length: 255 }).notNull(),
  location: varchar("location", { length: 255 }).notNull(),
  type: varchar("type", { length: 50 }).notNull(), // full-time, part-time, contract, freelance
  description: text("description").notNull(),
  requirements: text("requirements"),
  salary: varchar("salary", { length: 100 }),
  applyUrl: text("apply_url"),
  status: varchar("status", { length: 50 }).notNull().default("active"), // active, closed, archived
  postedBy: varchar("posted_by", { length: 36 }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
});

// Bảng comments
export const comments = mysqlTable("comments", {
  id: varchar("id", { length: 36 }).primaryKey().$defaultFn(() => crypto.randomUUID()),
  artworkId: varchar("artwork_id", { length: 36 }).notNull(),
  userId: varchar("user_id", { length: 36 }).notNull(),
  username: varchar("username", { length: 255 }).notNull(),
  content: text("content").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
});

// Bảng reposts
export const reposts = mysqlTable("reposts", {
  id: varchar("id", { length: 36 }).primaryKey().$defaultFn(() => crypto.randomUUID()),
  artworkId: varchar("artwork_id", { length: 36 }).notNull(),
  userId: varchar("user_id", { length: 36 }).notNull(),
  username: varchar("username", { length: 255 }).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Bảng saved posts
export const savedPosts = mysqlTable("saved_posts", {
  id: varchar("id", { length: 36 }).primaryKey().$defaultFn(() => crypto.randomUUID()),
  artworkId: varchar("artwork_id", { length: 36 }).notNull(),
  userId: varchar("user_id", { length: 36 }).notNull(),
  username: varchar("username", { length: 255 }).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Bảng likes
export const likes = mysqlTable("likes", {
  id: varchar("id", { length: 36 }).primaryKey().$defaultFn(() => crypto.randomUUID()),
  artworkId: varchar("artwork_id", { length: 36 }).notNull(),
  userId: varchar("user_id", { length: 36 }).notNull(),
  username: varchar("username", { length: 255 }).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Bảng follows
export const follows = mysqlTable("follows", {
  id: varchar("id", { length: 36 }).primaryKey().$defaultFn(() => crypto.randomUUID()),
  followerUsername: varchar("follower_username", { length: 255 }).notNull(),
  followingUsername: varchar("following_username", { length: 255 }).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Insert schemas
export const insertAdminUserSchema = createInsertSchema(adminUsers);
export const insertArtworkSchema = createInsertSchema(artworks);
export const insertBlogPostSchema = createInsertSchema(blogPosts);
export const insertJobListingSchema = createInsertSchema(jobListings);
export const insertCommentSchema = createInsertSchema(comments);
export const insertRepostSchema = createInsertSchema(reposts);
export const insertSavedPostSchema = createInsertSchema(savedPosts);
export const insertFollowSchema = createInsertSchema(follows);
export const insertLikeSchema = createInsertSchema(likes);

// Types
export type AdminUser = typeof adminUsers.$inferSelect;
export type InsertAdminUser = z.infer<typeof insertAdminUserSchema>;
export type ArtworkDB = typeof artworks.$inferSelect;
export type InsertArtwork = z.infer<typeof insertArtworkSchema>;
export type BlogPost = typeof blogPosts.$inferSelect;
export type InsertBlogPost = z.infer<typeof insertBlogPostSchema>;
export type JobListing = typeof jobListings.$inferSelect;
export type InsertJobListing = z.infer<typeof insertJobListingSchema>;
export type Comment = typeof comments.$inferSelect;
export type InsertComment = z.infer<typeof insertCommentSchema>;
export type Repost = typeof reposts.$inferSelect;
export type InsertRepost = z.infer<typeof insertRepostSchema>;
export type SavedPost = typeof savedPosts.$inferSelect;
export type InsertSavedPost = z.infer<typeof insertSavedPostSchema>;
export type Follow = typeof follows.$inferSelect;
export type InsertFollow = z.infer<typeof insertFollowSchema>;
export type Like = typeof likes.$inferSelect;
export type InsertLike = z.infer<typeof insertLikeSchema>;

// Frontend interfaces (giữ để tương thích)
export interface Artist {
  id: string;
  username: string;
  displayName: string;
  avatarUrl: string;
  verified: boolean;
  followersCount: number;
}

export interface Artwork {
  id: string;
  artistId: string;
  artist: Artist;
  imageUrl: string;
  title: string;
  description?: string;
  likesCount: number;
  commentsCount: number;
  isLiked: boolean;
  hasContentWarning: boolean;
  contentWarningShown: boolean;
  createdAt: string;
  aspectRatio: number;
}

export interface Event {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  linkUrl: string;
}

export type FeedTab = 'discover' | 'following' | 'latest';

