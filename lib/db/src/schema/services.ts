import { pgTable, text, boolean, timestamp, real, integer, pgEnum } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";
import { usersTable } from "./users";

export const serviceCategoryEnum = pgEnum("service_category", [
  "PLUMBING", "ELECTRICAL", "CARPENTRY", "PAINTING", "CLEANING", "PEST_CONTROL",
  "AC_REPAIR", "APPLIANCE_REPAIR", "TUTORING", "PHOTOGRAPHY", "CATERING",
  "EVENT_DECORATION", "DRIVING", "VEHICLE_REPAIR", "BEAUTY_AND_SALON",
  "HEALTH_AND_WELLNESS", "PET_CARE", "AGRICULTURE_SERVICES", "COMPUTER_REPAIR",
  "LEGAL_SERVICES", "ACCOUNTING", "COURIER", "OTHER",
]);

export const locationTypeEnum = pgEnum("location_type", [
  "AT_HOME", "AT_SHOP", "BOTH", "ONLINE",
]);

export const bookingStatusEnum = pgEnum("booking_status", [
  "PENDING", "CONFIRMED", "IN_PROGRESS", "COMPLETED", "CANCELLED", "RESCHEDULED",
]);

export const paymentStatusEnum = pgEnum("payment_status", [
  "PENDING", "PROCESSING", "SUCCESS", "FAILED", "REFUNDED",
]);

export const servicesTable = pgTable("services", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  providerId: text("provider_id").notNull().references(() => usersTable.id),
  title: text("title").notNull(),
  category: serviceCategoryEnum("category").notNull(),
  description: text("description").notNull(),
  price: real("price"),
  priceType: text("price_type").notNull(),
  duration: text("duration"),
  includes: text("includes").array().notNull().default([]),
  images: text("images").array().notNull().default([]),
  isAvailable: boolean("is_available").notNull().default(true),
  locationType: locationTypeEnum("location_type").notNull(),
  serviceArea: text("service_area").array().notNull().default([]),
  rating: real("rating").notNull().default(0),
  totalBookings: integer("total_bookings").notNull().default(0),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const bookingsTable = pgTable("bookings", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  serviceId: text("service_id").notNull().references(() => servicesTable.id),
  customerId: text("customer_id").notNull().references(() => usersTable.id),
  bookingDate: timestamp("booking_date").notNull(),
  timeSlot: text("time_slot"),
  address: text("address"),
  notes: text("notes"),
  totalAmount: real("total_amount"),
  status: bookingStatusEnum("status").notNull().default("PENDING"),
  paymentStatus: paymentStatusEnum("payment_status").notNull().default("PENDING"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const insertServiceSchema = createInsertSchema(servicesTable).omit({ id: true, createdAt: true });
export const insertBookingSchema = createInsertSchema(bookingsTable).omit({ id: true, createdAt: true, updatedAt: true });
export type InsertService = z.infer<typeof insertServiceSchema>;
export type Service = typeof servicesTable.$inferSelect;
export type Booking = typeof bookingsTable.$inferSelect;
