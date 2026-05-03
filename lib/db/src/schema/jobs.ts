import { pgTable, text, boolean, timestamp, integer, real, pgEnum } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";
import { usersTable } from "./users";

export const payTypeEnum = pgEnum("pay_type", [
  "PER_HOUR", "PER_DAY", "PER_WEEK", "PER_MONTH", "PER_PROJECT", "NEGOTIABLE",
]);

export const jobCategoryEnum = pgEnum("job_category", [
  "CATERING_AND_EVENTS", "HOTEL_AND_RESTAURANT", "MEDICAL_AND_PHARMACY",
  "CONSTRUCTION_AND_LABOUR", "CLEANING_AND_HOUSEKEEPING", "DELIVERY_AND_LOGISTICS",
  "RETAIL_AND_SALES", "SECURITY_AND_GUARD", "DRIVING", "TEACHING_AND_TUTORING",
  "DATA_ENTRY_AND_COMPUTER", "AGRICULTURE_WORK", "FACTORY_WORK", "TAILORING",
  "BEAUTY_AND_PARLOUR", "ELECTRICIAN_AND_PLUMBER", "MECHANIC", "PHOTOGRAPHY",
  "PART_TIME_STUDENT_JOBS", "INTERNSHIP", "OTHER",
]);

export const jobStatusEnum = pgEnum("job_status", [
  "OPEN", "PAUSED", "CLOSED", "COMPLETED", "EXPIRED",
]);

export const workTypeEnum = pgEnum("work_type", [
  "ON_SITE", "REMOTE", "HYBRID", "FIELD_WORK",
]);

export const applicationStatusEnum = pgEnum("application_status", [
  "PENDING", "VIEWED", "SHORTLISTED", "ACCEPTED", "REJECTED", "WITHDRAWN",
]);

export const jobsTable = pgTable("jobs", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  employerId: text("employer_id").notNull().references(() => usersTable.id),
  title: text("title").notNull(),
  category: jobCategoryEnum("category").notNull(),
  description: text("description").notNull(),
  timings: text("timings").notNull(),
  payAmount: real("pay_amount").notNull(),
  payType: payTypeEnum("pay_type").notNull(),
  totalPositions: integer("total_positions").notNull().default(1),
  filledPositions: integer("filled_positions").notNull().default(0),
  skillsRequired: text("skills_required").array().notNull().default([]),
  isUrgent: boolean("is_urgent").notNull().default(false),
  status: jobStatusEnum("status").notNull().default("OPEN"),
  locationAddress: text("location_address").notNull(),
  workType: workTypeEnum("work_type").notNull(),
  postedAt: timestamp("posted_at").notNull().defaultNow(),
  expiresAt: timestamp("expires_at"),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const applicationsTable = pgTable("applications", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  jobId: text("job_id").notNull().references(() => jobsTable.id),
  workerId: text("worker_id").notNull().references(() => usersTable.id),
  coverNote: text("cover_note"),
  appliedAt: timestamp("applied_at").notNull().defaultNow(),
  status: applicationStatusEnum("status").notNull().default("PENDING"),
  respondedAt: timestamp("responded_at"),
});

export const insertJobSchema = createInsertSchema(jobsTable).omit({ id: true, postedAt: true, updatedAt: true });
export type InsertJob = z.infer<typeof insertJobSchema>;
export type Job = typeof jobsTable.$inferSelect;
export type Application = typeof applicationsTable.$inferSelect;
