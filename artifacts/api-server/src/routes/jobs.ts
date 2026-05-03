import { Router } from "express";
import { db } from "@workspace/db";
import { jobsTable, applicationsTable, usersTable } from "@workspace/db";
import { eq, and, desc, sql } from "drizzle-orm";

const router = Router();

router.get("/jobs", async (req, res) => {
  try {
    const { category, district, workType, payType, isUrgent, search, limit = "20", offset = "0" } = req.query as Record<string, string>;
    const lim = Math.min(parseInt(limit) || 20, 100);
    const off = parseInt(offset) || 0;

    const conditions = [eq(jobsTable.status, "OPEN")];
    if (category) conditions.push(eq(jobsTable.category, category as never));
    if (workType) conditions.push(eq(jobsTable.workType, workType as never));
    if (payType) conditions.push(eq(jobsTable.payType, payType as never));
    if (isUrgent === "true") conditions.push(eq(jobsTable.isUrgent, true));

    const jobs = await db
      .select()
      .from(jobsTable)
      .leftJoin(usersTable, eq(usersTable.id, jobsTable.employerId))
      .where(conditions.length > 1 ? and(...conditions) : conditions[0])
      .orderBy(desc(jobsTable.isUrgent), desc(jobsTable.postedAt))
      .limit(lim)
      .offset(off);

    const appCounts = await db
      .select({ jobId: applicationsTable.jobId, count: sql<number>`count(*)` })
      .from(applicationsTable)
      .groupBy(applicationsTable.jobId);

    const countMap = new Map(appCounts.map((a) => [a.jobId, Number(a.count)]));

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
      applicationsCount: countMap.get(j.jobs.id) ?? 0,
    }));

    res.json({ jobs: result, total: result.length });
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/jobs", async (req, res) => {
  try {
    const employerId = req.headers["x-user-id"] as string ?? "seed-employer-1";
    const { title, category, description, timings, payAmount, payType, totalPositions, locationAddress, workType, skillsRequired, isUrgent, expiresAt } = req.body;

    const [job] = await db.insert(jobsTable).values({
      employerId,
      title,
      category,
      description,
      timings,
      payAmount,
      payType,
      totalPositions: totalPositions ?? 1,
      skillsRequired: skillsRequired ?? [],
      isUrgent: isUrgent ?? false,
      locationAddress,
      workType,
      ...(expiresAt && { expiresAt: new Date(expiresAt) }),
    }).returning();

    const employer = await db.select().from(usersTable).where(eq(usersTable.id, employerId)).limit(1);

    res.status(201).json({
      id: job!.id,
      employerId: job!.employerId,
      employerName: employer[0]?.fullName ?? "Unknown",
      employerImage: employer[0]?.profileImage ?? null,
      title: job!.title,
      category: job!.category,
      description: job!.description,
      timings: job!.timings,
      payAmount: job!.payAmount,
      payType: job!.payType,
      totalPositions: job!.totalPositions,
      filledPositions: job!.filledPositions,
      isUrgent: job!.isUrgent,
      status: job!.status,
      locationAddress: job!.locationAddress,
      workType: job!.workType,
      skillsRequired: job!.skillsRequired,
      postedAt: job!.postedAt.toISOString(),
      expiresAt: job!.expiresAt?.toISOString() ?? null,
      applicationsCount: 0,
    });
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/jobs/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const [job] = await db
      .select()
      .from(jobsTable)
      .leftJoin(usersTable, eq(usersTable.id, jobsTable.employerId))
      .where(eq(jobsTable.id, id))
      .limit(1);

    if (!job) return res.status(404).json({ error: "Job not found" });

    const [appCount] = await db
      .select({ count: sql<number>`count(*)` })
      .from(applicationsTable)
      .where(eq(applicationsTable.jobId, id));

    return res.json({
      id: job.jobs.id,
      employerId: job.jobs.employerId,
      employerName: job.users?.fullName ?? "Unknown",
      employerImage: job.users?.profileImage ?? null,
      title: job.jobs.title,
      category: job.jobs.category,
      description: job.jobs.description,
      timings: job.jobs.timings,
      payAmount: job.jobs.payAmount,
      payType: job.jobs.payType,
      totalPositions: job.jobs.totalPositions,
      filledPositions: job.jobs.filledPositions,
      isUrgent: job.jobs.isUrgent,
      status: job.jobs.status,
      locationAddress: job.jobs.locationAddress,
      workType: job.jobs.workType,
      skillsRequired: job.jobs.skillsRequired,
      postedAt: job.jobs.postedAt.toISOString(),
      expiresAt: job.jobs.expiresAt?.toISOString() ?? null,
      applicationsCount: Number(appCount?.count ?? 0),
    });
  } catch (err) {
    req.log.error(err);
    return res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/jobs/:id/update", async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, status, payAmount, isUrgent } = req.body;

    await db.update(jobsTable).set({
      ...(title && { title }),
      ...(description && { description }),
      ...(status && { status }),
      ...(payAmount !== undefined && { payAmount }),
      ...(isUrgent !== undefined && { isUrgent }),
      updatedAt: new Date(),
    }).where(eq(jobsTable.id, id));

    const [job] = await db.select().from(jobsTable).leftJoin(usersTable, eq(usersTable.id, jobsTable.employerId)).where(eq(jobsTable.id, id)).limit(1);
    if (!job) return res.status(404).json({ error: "Not found" });

    const [appCount] = await db.select({ count: sql<number>`count(*)` }).from(applicationsTable).where(eq(applicationsTable.jobId, id));

    return res.json({
      id: job.jobs.id,
      employerId: job.jobs.employerId,
      employerName: job.users?.fullName ?? "Unknown",
      employerImage: job.users?.profileImage ?? null,
      title: job.jobs.title,
      category: job.jobs.category,
      description: job.jobs.description,
      timings: job.jobs.timings,
      payAmount: job.jobs.payAmount,
      payType: job.jobs.payType,
      totalPositions: job.jobs.totalPositions,
      filledPositions: job.jobs.filledPositions,
      isUrgent: job.jobs.isUrgent,
      status: job.jobs.status,
      locationAddress: job.jobs.locationAddress,
      workType: job.jobs.workType,
      skillsRequired: job.jobs.skillsRequired,
      postedAt: job.jobs.postedAt.toISOString(),
      expiresAt: job.jobs.expiresAt?.toISOString() ?? null,
      applicationsCount: Number(appCount?.count ?? 0),
    });
  } catch (err) {
    req.log.error(err);
    return res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/jobs/:id/apply", async (req, res) => {
  try {
    const { id } = req.params;
    const workerId = req.headers["x-user-id"] as string ?? "seed-worker-1";
    const { coverNote } = req.body;

    const [app] = await db.insert(applicationsTable).values({
      jobId: id,
      workerId,
      coverNote: coverNote ?? null,
    }).returning();

    const [job] = await db.select().from(jobsTable).where(eq(jobsTable.id, id)).limit(1);
    const [worker] = await db.select().from(usersTable).where(eq(usersTable.id, workerId)).limit(1);

    res.status(201).json({
      id: app!.id,
      jobId: app!.jobId,
      jobTitle: job?.title ?? "Unknown",
      workerId: app!.workerId,
      workerName: worker?.fullName ?? "Unknown",
      workerImage: worker?.profileImage ?? null,
      coverNote: app!.coverNote,
      status: app!.status,
      appliedAt: app!.appliedAt.toISOString(),
    });
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/jobs/:id/applications", async (req, res) => {
  try {
    const { id } = req.params;
    const apps = await db
      .select()
      .from(applicationsTable)
      .leftJoin(usersTable, eq(usersTable.id, applicationsTable.workerId))
      .where(eq(applicationsTable.jobId, id))
      .orderBy(desc(applicationsTable.appliedAt));

    const [job] = await db.select().from(jobsTable).where(eq(jobsTable.id, id)).limit(1);

    const result = apps.map((a) => ({
      id: a.applications.id,
      jobId: a.applications.jobId,
      jobTitle: job?.title ?? "Unknown",
      workerId: a.applications.workerId,
      workerName: a.users?.fullName ?? "Unknown",
      workerImage: a.users?.profileImage ?? null,
      coverNote: a.applications.coverNote,
      status: a.applications.status,
      appliedAt: a.applications.appliedAt.toISOString(),
    }));

    res.json({ applications: result, total: result.length });
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/applications/:id/status", async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    await db.update(applicationsTable).set({ status, respondedAt: new Date() }).where(eq(applicationsTable.id, id));

    const [app] = await db
      .select()
      .from(applicationsTable)
      .leftJoin(usersTable, eq(usersTable.id, applicationsTable.workerId))
      .where(eq(applicationsTable.id, id))
      .limit(1);

    if (!app) return res.status(404).json({ error: "Not found" });
    const [job] = await db.select().from(jobsTable).where(eq(jobsTable.id, app.applications.jobId)).limit(1);

    return res.json({
      id: app.applications.id,
      jobId: app.applications.jobId,
      jobTitle: job?.title ?? "Unknown",
      workerId: app.applications.workerId,
      workerName: app.users?.fullName ?? "Unknown",
      workerImage: app.users?.profileImage ?? null,
      coverNote: app.applications.coverNote,
      status: app.applications.status,
      appliedAt: app.applications.appliedAt.toISOString(),
    });
  } catch (err) {
    req.log.error(err);
    return res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/my/applications", async (req, res) => {
  try {
    const userId = req.headers["x-user-id"] as string ?? "seed-worker-1";
    const apps = await db
      .select()
      .from(applicationsTable)
      .leftJoin(jobsTable, eq(jobsTable.id, applicationsTable.jobId))
      .leftJoin(usersTable, eq(usersTable.id, applicationsTable.workerId))
      .where(eq(applicationsTable.workerId, userId))
      .orderBy(desc(applicationsTable.appliedAt));

    const result = apps.map((a) => ({
      id: a.applications.id,
      jobId: a.applications.jobId,
      jobTitle: a.jobs?.title ?? "Unknown",
      workerId: a.applications.workerId,
      workerName: a.users?.fullName ?? "Unknown",
      workerImage: a.users?.profileImage ?? null,
      coverNote: a.applications.coverNote,
      status: a.applications.status,
      appliedAt: a.applications.appliedAt.toISOString(),
    }));

    res.json({ applications: result, total: result.length });
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/my/jobs", async (req, res) => {
  try {
    const userId = req.headers["x-user-id"] as string ?? "seed-employer-1";
    const jobs = await db
      .select()
      .from(jobsTable)
      .leftJoin(usersTable, eq(usersTable.id, jobsTable.employerId))
      .where(eq(jobsTable.employerId, userId))
      .orderBy(desc(jobsTable.postedAt));

    const appCounts = await db
      .select({ jobId: applicationsTable.jobId, count: sql<number>`count(*)` })
      .from(applicationsTable)
      .groupBy(applicationsTable.jobId);
    const countMap = new Map(appCounts.map((a) => [a.jobId, Number(a.count)]));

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
      applicationsCount: countMap.get(j.jobs.id) ?? 0,
    }));

    res.json({ jobs: result, total: result.length });
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
