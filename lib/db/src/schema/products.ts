import { pgTable, text, boolean, timestamp, real, integer, pgEnum } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";
import { usersTable } from "./users";

export const productCategoryEnum = pgEnum("product_category", [
  "GROCERY_AND_VEGETABLES", "FRUITS", "DAIRY_AND_EGGS", "MEAT_AND_FISH",
  "CLOTHING_AND_APPAREL", "ELECTRONICS_AND_GADGETS", "FURNITURE",
  "BOOKS_AND_STATIONERY", "MEDICINES", "AGRICULTURAL_PRODUCTS",
  "SEEDS_AND_FERTILIZERS", "TOOLS_AND_HARDWARE", "BEAUTY_PRODUCTS",
  "TOYS_AND_KIDS", "SPORTS", "VEHICLES_PARTS", "SECOND_HAND_GOODS", "OTHER",
]);

export const productConditionEnum = pgEnum("product_condition", [
  "NEW", "LIKE_NEW", "GOOD", "USED", "REFURBISHED",
]);

export const productsTable = pgTable("products", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  sellerId: text("seller_id").notNull().references(() => usersTable.id),
  name: text("name").notNull(),
  description: text("description").notNull(),
  category: productCategoryEnum("category").notNull(),
  price: real("price").notNull(),
  discountPrice: real("discount_price"),
  quantityAvailable: integer("quantity_available").notNull().default(0),
  unit: text("unit"),
  images: text("images").array().notNull().default([]),
  isAvailable: boolean("is_available").notNull().default(true),
  isNegotiable: boolean("is_negotiable").notNull().default(false),
  condition: productConditionEnum("condition").notNull().default("NEW"),
  brand: text("brand"),
  district: text("district"),
  viewsCount: integer("views_count").notNull().default(0),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const insertProductSchema = createInsertSchema(productsTable).omit({ id: true, createdAt: true, updatedAt: true });
export type InsertProduct = z.infer<typeof insertProductSchema>;
export type Product = typeof productsTable.$inferSelect;
