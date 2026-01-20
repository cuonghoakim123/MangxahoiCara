import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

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
