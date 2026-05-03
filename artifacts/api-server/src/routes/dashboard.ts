import { Router } from "express";
import { db } from "@workspace/db";
import {
  usersTable, jobsTable, businessProfilesTable, productsTable,
  servicesTable, propertiesTable, eventsTable, announcementsTable,
} from "@workspace/db";
import { eq, desc, sql, and } from "drizzle-orm";

const router = Router();

router.get("/dashboard/summary", async (req, res) => {
  try {
    const [totalJobs] = await db.select({ count: sql<number>`count(*)` }).from(jobsTable);
    const [openJobs] = await db.select({ count: sql<number>`count(*)` }).from(jobsTable).where(eq(jobsTable.status, "OPEN"));
    const [urgentJobs] = await db.select({ count: sql<number>`count(*)` }).from(jobsTable).where(and(eq(jobsTable.status, "OPEN"), eq(jobsTable.isUrgent, true)));
    const [totalBusinesses] = await db.select({ count: sql<number>`count(*)` }).from(businessProfilesTable);
    const [totalProducts] = await db.select({ count: sql<number>`count(*)` }).from(productsTable);
    const [totalServices] = await db.select({ count: sql<number>`count(*)` }).from(servicesTable);
    const [totalProperties] = await db.select({ count: sql<number>`count(*)` }).from(propertiesTable);
    const [totalEvents] = await db.select({ count: sql<number>`count(*)` }).from(eventsTable);
    const [totalUsers] = await db.select({ count: sql<number>`count(*)` }).from(usersTable);

    res.json({
      totalJobs: Number(totalJobs?.count ?? 0),
      totalBusinesses: Number(totalBusinesses?.count ?? 0),
      totalProducts: Number(totalProducts?.count ?? 0),
      totalServices: Number(totalServices?.count ?? 0),
      totalProperties: Number(totalProperties?.count ?? 0),
      totalEvents: Number(totalEvents?.count ?? 0),
      totalUsers: Number(totalUsers?.count ?? 0),
      urgentJobsCount: Number(urgentJobs?.count ?? 0),
      openJobsCount: Number(openJobs?.count ?? 0),
    });
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/dashboard/recent-activity", async (req, res) => {
  try {
    const { limit = "10" } = req.query as Record<string, string>;
    const lim = Math.min(parseInt(limit) || 10, 20);

    const recentJobs = await db
      .select()
      .from(jobsTable)
      .leftJoin(usersTable, eq(usersTable.id, jobsTable.employerId))
      .orderBy(desc(jobsTable.postedAt))
      .limit(3);

    const recentProducts = await db
      .select()
      .from(productsTable)
      .leftJoin(usersTable, eq(usersTable.id, productsTable.sellerId))
      .orderBy(desc(productsTable.createdAt))
      .limit(3);

    const recentBusinesses = await db
      .select()
      .from(businessProfilesTable)
      .leftJoin(usersTable, eq(usersTable.id, businessProfilesTable.userId))
      .orderBy(desc(businessProfilesTable.createdAt))
      .limit(2);

    const recentEvents = await db
      .select()
      .from(eventsTable)
      .leftJoin(usersTable, eq(usersTable.id, eventsTable.organizerId))
      .orderBy(desc(eventsTable.createdAt))
      .limit(2);

    const activities = [
      ...recentJobs.map((j) => ({
        id: j.jobs.id,
        type: "job",
        title: `New job posted: ${j.jobs.title}`,
        description: `${j.jobs.category.replace(/_/g, " ")} — ${j.jobs.locationAddress}`,
        createdAt: j.jobs.postedAt.toISOString(),
        actorName: j.users?.fullName ?? "Unknown",
      })),
      ...recentProducts.map((p) => ({
        id: p.products.id,
        type: "product",
        title: `Product listed: ${p.products.name}`,
        description: `${p.products.category.replace(/_/g, " ")} — ₹${p.products.price}`,
        createdAt: p.products.createdAt.toISOString(),
        actorName: p.users?.fullName ?? "Unknown",
      })),
      ...recentBusinesses.map((b) => ({
        id: b.business_profiles.id,
        type: "business",
        title: `Business registered: ${b.business_profiles.businessName}`,
        description: b.business_profiles.category.replace(/_/g, " "),
        createdAt: b.business_profiles.createdAt.toISOString(),
        actorName: b.users?.fullName ?? "Unknown",
      })),
      ...recentEvents.map((e) => ({
        id: e.events.id,
        type: "event",
        title: `Event created: ${e.events.title}`,
        description: `${e.events.type.replace(/_/g, " ")} at ${e.events.venue}`,
        createdAt: e.events.createdAt.toISOString(),
        actorName: e.users?.fullName ?? "Unknown",
      })),
    ]
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, lim);

    res.json({ activities });
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/dashboard/top-jobs", async (req, res) => {
  try {
    const { limit = "6" } = req.query as Record<string, string>;
    const lim = Math.min(parseInt(limit) || 6, 20);

    const jobs = await db
      .select()
      .from(jobsTable)
      .leftJoin(usersTable, eq(usersTable.id, jobsTable.employerId))
      .where(eq(jobsTable.status, "OPEN"))
      .orderBy(desc(jobsTable.isUrgent), desc(jobsTable.postedAt))
      .limit(lim);

    const result = jobs.map((j) => ({
      id: j.jobs.id,
      employerId: j.jobs.employerId,
      employerName: j.users?.fullName ?? "Unknown",
      employerImage: j.users?.profileImage ?? null,
      title: j.jobs.title,
      category: j.jobs.category,
      description: j.jobs.description,
      timings: j.jobs.timings,
      payAmount: j.jobs.payAmount,
      payType: j.jobs.payType,
      totalPositions: j.jobs.totalPositions,
      filledPositions: j.jobs.filledPositions,
      isUrgent: j.jobs.isUrgent,
      status: j.jobs.status,
      locationAddress: j.jobs.locationAddress,
      workType: j.jobs.workType,
      skillsRequired: j.jobs.skillsRequired,
      postedAt: j.jobs.postedAt.toISOString(),
      expiresAt: j.jobs.expiresAt?.toISOString() ?? null,
      applicationsCount: 0,
    }));

    res.json({ jobs: result, total: result.length });
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/dashboard/featured-businesses", async (req, res) => {
  try {
    const { limit = "6" } = req.query as Record<string, string>;
    const lim = Math.min(parseInt(limit) || 6, 20);

    const businesses = await db
      .select()
      .from(businessProfilesTable)
      .where(eq(businessProfilesTable.isOpen, true))
      .orderBy(desc(businessProfilesTable.rating), desc(businessProfilesTable.totalReviews))
      .limit(lim);

    const result = businesses.map((b) => ({
      id: b.id,
      userId: b.userId,
      businessName: b.businessName,
      category: b.category,
      subCategory: b.subCategory ?? null,
      description: b.description ?? null,
      logoUrl: b.logoUrl ?? null,
      coverImageUrl: b.coverImageUrl ?? null,
      district: b.district ?? null,
      state: b.state ?? null,
      isVerified: b.isVerified,
      isOpen: b.isOpen,
      openTime: b.openTime ?? null,
      closeTime: b.closeTime ?? null,
      rating: b.rating,
      totalReviews: b.totalReviews,
      createdAt: b.createdAt.toISOString(),
    }));

    res.json({ businesses: result, total: result.length });
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/dashboard/category-counts", async (req, res) => {
  try {
    const jobCats = await db
      .select({ category: jobsTable.category, count: sql<number>`count(*)` })
      .from(jobsTable)
      .where(eq(jobsTable.status, "OPEN"))
      .groupBy(jobsTable.category)
      .orderBy(desc(sql`count(*)`))
      .limit(10);

    const bizCats = await db
      .select({ category: businessProfilesTable.category, count: sql<number>`count(*)` })
      .from(businessProfilesTable)
      .groupBy(businessProfilesTable.category)
      .orderBy(desc(sql`count(*)`))
      .limit(10);

    const svcCats = await db
      .select({ category: servicesTable.category, count: sql<number>`count(*)` })
      .from(servicesTable)
      .groupBy(servicesTable.category)
      .orderBy(desc(sql`count(*)`))
      .limit(10);

    res.json({
      jobCategories: jobCats.map((j) => ({ category: j.category, count: Number(j.count), module: "jobs" })),
      businessCategories: bizCats.map((b) => ({ category: b.category, count: Number(b.count), module: "businesses" })),
      serviceCategories: svcCats.map((s) => ({ category: s.category, count: Number(s.count), module: "services" })),
    });
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
