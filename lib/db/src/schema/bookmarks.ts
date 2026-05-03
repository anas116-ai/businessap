import { pgTable, text, timestamp, pgEnum } from "drizzle-orm/pg-core";
import { usersTable } from "./users";

export const bookmarkTypeEnum = pgEnum("bookmark_type", [
  "JOB", "PRODUCT", "SERVICE", "PROPERTY", "BUSINESS", "EVENT",
]);

export const bookmarksTable = pgTable("bookmarks", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  userId: text("user_id").notNull().references(() => usersTable.id),
  type: bookmarkTypeEnum("type").notNull(),
  referenceId: text("reference_id").notNull(),
  title: text("title").notNull(),
  description: text("description"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export type Bookmark = typeof bookmarksTable.$inferSelect;
