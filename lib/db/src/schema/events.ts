import { pgTable, text, boolean, timestamp, real, integer, pgEnum } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";
import { usersTable } from "./users";

export const eventTypeEnum = pgEnum("event_type", [
  "JOB_FAIR", "EXHIBITION", "CULTURAL", "SPORTS", "RELIGIOUS",
  "BUSINESS_MEET", "TRAINING", "AUCTION", "OTHER",
]);

export const eventStatusEnum = pgEnum("event_status", [
  "UPCOMING", "ONGOING", "COMPLETED", "CANCELLED",
]);

export const announcementTypeEnum = pgEnum("announcement_type", [
  "GENERAL", "GOVERNMENT", "EMERGENCY", "TENDER", "AUCTION",
  "MISSING_PERSON", "FOUND_ITEM", "HEALTH_CAMP", "OTHER",
]);

export const eventsTable = pgTable("events", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  organizerId: text("organizer_id").notNull().references(() => usersTable.id),
  title: text("title").notNull(),
  type: eventTypeEnum("type").notNull(),
  description: text("description").notNull(),
  startDate: timestamp("start_date").notNull(),
  endDate: timestamp("end_date"),
  venue: text("venue").notNull(),
  district: text("district"),
  entryFee: real("entry_fee"),
  maxAttendees: integer("max_attendees"),
  images: text("images").array().notNull().default([]),
  tags: text("tags").array().notNull().default([]),
  status: eventStatusEnum("status").notNull().default("UPCOMING"),
  attendeesCount: integer("attendees_count").notNull().default(0),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const announcementsTable = pgTable("announcements", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  authorId: text("author_id").notNull().references(() => usersTable.id),
  title: text("title").notNull(),
  content: text("content").notNull(),
  category: announcementTypeEnum("category").notNull(),
  targetArea: text("target_area").array().notNull().default([]),
  isPinned: boolean("is_pinned").notNull().default(false),
  expiresAt: timestamp("expires_at"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertEventSchema = createInsertSchema(eventsTable).omit({ id: true, createdAt: true });
export const insertAnnouncementSchema = createInsertSchema(announcementsTable).omit({ id: true, createdAt: true });
export type InsertEvent = z.infer<typeof insertEventSchema>;
export type Event = typeof eventsTable.$inferSelect;
export type Announcement = typeof announcementsTable.$inferSelect;
