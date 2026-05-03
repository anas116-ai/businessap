import { pgTable, text, boolean, timestamp, real, integer, pgEnum } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";
import { usersTable } from "./users";

export const propertyTypeEnum = pgEnum("property_type", [
  "HOUSE", "APARTMENT", "PG_HOSTEL", "ROOM", "SHOP", "OFFICE", "WAREHOUSE", "LAND", "FARM",
]);

export const listingTypeEnum = pgEnum("listing_type", [
  "RENT", "SALE", "LEASE", "PG",
]);

export const furnishingTypeEnum = pgEnum("furnishing_type", [
  "FULLY_FURNISHED", "SEMI_FURNISHED", "UNFURNISHED",
]);

export const propertyStatusEnum = pgEnum("property_status", [
  "AVAILABLE", "RENTED", "SOLD", "UNAVAILABLE",
]);

export const propertiesTable = pgTable("properties", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  ownerId: text("owner_id").notNull().references(() => usersTable.id),
  title: text("title").notNull(),
  propertyType: propertyTypeEnum("property_type").notNull(),
  listingType: listingTypeEnum("listing_type").notNull(),
  description: text("description").notNull(),
  price: real("price").notNull(),
  isNegotiable: boolean("is_negotiable").notNull().default(false),
  areaSqft: real("area_sqft"),
  bedrooms: integer("bedrooms"),
  bathrooms: integer("bathrooms"),
  furnishing: furnishingTypeEnum("furnishing"),
  parking: boolean("parking").notNull().default(false),
  amenities: text("amenities").array().notNull().default([]),
  images: text("images").array().notNull().default([]),
  address: text("address").notNull(),
  district: text("district"),
  status: propertyStatusEnum("status").notNull().default("AVAILABLE"),
  availableFrom: timestamp("available_from"),
  viewsCount: integer("views_count").notNull().default(0),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const insertPropertySchema = createInsertSchema(propertiesTable).omit({ id: true, createdAt: true, updatedAt: true });
export type InsertProperty = z.infer<typeof insertPropertySchema>;
export type Property = typeof propertiesTable.$inferSelect;
