import { pgTable, text, boolean, timestamp, real, integer, pgEnum } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";
import { usersTable } from "./users";

export const businessCategoryEnum = pgEnum("business_category", [
  "FOOD_AND_RESTAURANT", "GROCERY_AND_SUPERMARKET", "MEDICAL_AND_PHARMACY",
  "HARDWARE_AND_CONSTRUCTION", "CLOTHING_AND_FASHION", "ELECTRONICS",
  "EDUCATION_AND_COACHING", "BEAUTY_AND_SALON", "AUTOMOBILE", "REAL_ESTATE",
  "AGRICULTURE", "TRANSPORT_AND_LOGISTICS", "HOTEL_AND_LODGING", "GYM_AND_FITNESS",
  "EVENTS_AND_ENTERTAINMENT", "PRINTING_AND_STATIONERY", "JEWELLERY", "FURNITURE",
  "HOME_SERVICES", "PROFESSIONAL_SERVICES", "OTHER",
]);

export const businessProfilesTable = pgTable("business_profiles", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  userId: text("user_id").notNull().unique().references(() => usersTable.id),
  businessName: text("business_name").notNull(),
  category: businessCategoryEnum("category").notNull(),
  subCategory: text("sub_category"),
  description: text("description"),
  logoUrl: text("logo_url"),
  coverImageUrl: text("cover_image_url"),
  isVerified: boolean("is_verified").notNull().default(false),
  isOpen: boolean("is_open").notNull().default(true),
  openTime: text("open_time"),
  closeTime: text("close_time"),
  rating: real("rating").notNull().default(0),
  totalReviews: integer("total_reviews").notNull().default(0),
  district: text("district"),
  state: text("state"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertBusinessSchema = createInsertSchema(businessProfilesTable).omit({ id: true, createdAt: true });
export type InsertBusiness = z.infer<typeof insertBusinessSchema>;
export type Business = typeof businessProfilesTable.$inferSelect;
