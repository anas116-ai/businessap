import { pgTable, text, boolean, timestamp, pgEnum } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const genderEnum = pgEnum("gender", ["MALE", "FEMALE", "OTHER"]);
export const roleTypeEnum = pgEnum("role_type", [
  "WORKER",
  "STUDENT_WORKER",
  "EMPLOYER",
  "BUSINESS_OWNER",
  "FREELANCER",
  "SERVICE_PROVIDER",
  "CUSTOMER",
  "ADMIN",
  "MODERATOR",
]);

export const usersTable = pgTable("users", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  fullName: text("full_name").notNull(),
  phone: text("phone").notNull().unique(),
  email: text("email").unique(),
  profileImage: text("profile_image"),
  gender: genderEnum("gender"),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const userRolesTable = pgTable("user_roles", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  userId: text("user_id").notNull().references(() => usersTable.id),
  role: roleTypeEnum("role").notNull(),
  isPrimary: boolean("is_primary").notNull().default(false),
});

export const userLocationsTable = pgTable("user_locations", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  userId: text("user_id").notNull().unique().references(() => usersTable.id),
  addressLine: text("address_line"),
  village: text("village"),
  mandal: text("mandal"),
  district: text("district").notNull(),
  state: text("state").notNull(),
  pincode: text("pincode"),
});

export const insertUserSchema = createInsertSchema(usersTable).omit({ id: true, createdAt: true, updatedAt: true });
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof usersTable.$inferSelect;
export type UserRole = typeof userRolesTable.$inferSelect;
export type UserLocation = typeof userLocationsTable.$inferSelect;
