import { pgTable, text, serial, timestamp, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";
import { usersTable } from "./users";
import { postsTable } from "./posts";

export const pageViewsTable = pgTable("page_views", {
  id: serial("id").primaryKey(),
  path: text("path").notNull(),
  postId: integer("post_id").references(() => postsTable.id),
  userId: integer("user_id").references(() => usersTable.id),
  sessionId: text("session_id"),
  referrer: text("referrer"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const clickEventsTable = pgTable("click_events", {
  id: serial("id").primaryKey(),
  elementType: text("element_type").notNull(),
  elementId: text("element_id"),
  path: text("path").notNull(),
  postId: integer("post_id").references(() => postsTable.id),
  userId: integer("user_id").references(() => usersTable.id),
  sessionId: text("session_id"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertPageViewSchema = createInsertSchema(pageViewsTable).omit({ id: true, createdAt: true });
export type InsertPageView = z.infer<typeof insertPageViewSchema>;

export const insertClickEventSchema = createInsertSchema(clickEventsTable).omit({ id: true, createdAt: true });
export type InsertClickEvent = z.infer<typeof insertClickEventSchema>;
