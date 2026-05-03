import { Router } from "express";
import { db } from "@workspace/db";
import { eventsTable, announcementsTable, usersTable } from "@workspace/db";
import { eq, and, desc } from "drizzle-orm";

const router = Router();

router.get("/events", async (req, res) => {
  try {
    const { type, district, status, limit = "20", offset = "0" } = req.query as Record<string, string>;
    const lim = Math.min(parseInt(limit) || 20, 100);
    const off = parseInt(offset) || 0;

    const conditions: ReturnType<typeof eq>[] = [];
    if (type) conditions.push(eq(eventsTable.type, type as never));
    if (district) conditions.push(eq(eventsTable.district, district));
    if (status) conditions.push(eq(eventsTable.status, status as never));

    const events = await db
      .select()
      .from(eventsTable)
      .leftJoin(usersTable, eq(usersTable.id, eventsTable.organizerId))
      .where(conditions.length > 0 ? and(...conditions) : undefined)
      .orderBy(desc(eventsTable.startDate))
      .limit(lim)
      .offset(off);

    const result = events.map((e) => ({
      id: e.events.id,
      organizerId: e.events.organizerId,
      organizerName: e.users?.fullName ?? "Unknown",
      title: e.events.title,
      type: e.events.type,
      description: e.events.description,
      startDate: e.events.startDate.toISOString(),
      endDate: e.events.endDate?.toISOString() ?? null,
      venue: e.events.venue,
      district: e.events.district ?? null,
      entryFee: e.events.entryFee ?? null,
      maxAttendees: e.events.maxAttendees ?? null,
      images: e.events.images,
      tags: e.events.tags,
      status: e.events.status,
      attendeesCount: e.events.attendeesCount,
      createdAt: e.events.createdAt.toISOString(),
    }));

    res.json({ events: result, total: result.length });
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/events", async (req, res) => {
  try {
    const organizerId = req.headers["x-user-id"] as string ?? "seed-employer-1";
    const { title, type, description, startDate, endDate, venue, entryFee, maxAttendees, tags } = req.body;

    const [event] = await db.insert(eventsTable).values({
      organizerId,
      title,
      type,
      description,
      startDate: new Date(startDate),
      endDate: endDate ? new Date(endDate) : null,
      venue,
      entryFee: entryFee ?? null,
      maxAttendees: maxAttendees ?? null,
      tags: tags ?? [],
    }).returning();

    const [organizer] = await db.select().from(usersTable).where(eq(usersTable.id, organizerId)).limit(1);

    res.status(201).json({
      id: event!.id,
      organizerId: event!.organizerId,
      organizerName: organizer?.fullName ?? "Unknown",
      title: event!.title,
      type: event!.type,
      description: event!.description,
      startDate: event!.startDate.toISOString(),
      endDate: event!.endDate?.toISOString() ?? null,
      venue: event!.venue,
      district: event!.district ?? null,
      entryFee: event!.entryFee ?? null,
      maxAttendees: event!.maxAttendees ?? null,
      images: event!.images,
      tags: event!.tags,
      status: event!.status,
      attendeesCount: event!.attendeesCount,
      createdAt: event!.createdAt.toISOString(),
    });
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/events/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const [e] = await db
      .select()
      .from(eventsTable)
      .leftJoin(usersTable, eq(usersTable.id, eventsTable.organizerId))
      .where(eq(eventsTable.id, id))
      .limit(1);

    if (!e) return res.status(404).json({ error: "Event not found" });

    return res.json({
      id: e.events.id,
      organizerId: e.events.organizerId,
      organizerName: e.users?.fullName ?? "Unknown",
      title: e.events.title,
      type: e.events.type,
      description: e.events.description,
      startDate: e.events.startDate.toISOString(),
      endDate: e.events.endDate?.toISOString() ?? null,
      venue: e.events.venue,
      district: e.events.district ?? null,
      entryFee: e.events.entryFee ?? null,
      maxAttendees: e.events.maxAttendees ?? null,
      images: e.events.images,
      tags: e.events.tags,
      status: e.events.status,
      attendeesCount: e.events.attendeesCount,
      createdAt: e.events.createdAt.toISOString(),
    });
  } catch (err) {
    req.log.error(err);
    return res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/announcements", async (req, res) => {
  try {
    const { category, district, limit = "20", offset = "0" } = req.query as Record<string, string>;
    const lim = Math.min(parseInt(limit) || 20, 100);
    const off = parseInt(offset) || 0;

    const conditions: ReturnType<typeof eq>[] = [];
    if (category) conditions.push(eq(announcementsTable.category, category as never));

    const announcements = await db
      .select()
      .from(announcementsTable)
      .leftJoin(usersTable, eq(usersTable.id, announcementsTable.authorId))
      .where(conditions.length > 0 ? and(...conditions) : undefined)
      .orderBy(desc(announcementsTable.isPinned), desc(announcementsTable.createdAt))
      .limit(lim)
      .offset(off);

    const result = announcements.map((a) => ({
      id: a.announcements.id,
      authorId: a.announcements.authorId,
      authorName: a.users?.fullName ?? "Unknown",
      title: a.announcements.title,
      content: a.announcements.content,
      category: a.announcements.category,
      targetArea: a.announcements.targetArea,
      isPinned: a.announcements.isPinned,
      expiresAt: a.announcements.expiresAt?.toISOString() ?? null,
      createdAt: a.announcements.createdAt.toISOString(),
    }));

    res.json({ announcements: result, total: result.length });
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/announcements", async (req, res) => {
  try {
    const authorId = req.headers["x-user-id"] as string ?? "seed-admin-1";
    const { title, content, category, targetArea, expiresAt } = req.body;

    const [ann] = await db.insert(announcementsTable).values({
      authorId,
      title,
      content,
      category,
      targetArea: targetArea ?? [],
      expiresAt: expiresAt ? new Date(expiresAt) : null,
    }).returning();

    const [author] = await db.select().from(usersTable).where(eq(usersTable.id, authorId)).limit(1);

    res.status(201).json({
      id: ann!.id,
      authorId: ann!.authorId,
      authorName: author?.fullName ?? "Unknown",
      title: ann!.title,
      content: ann!.content,
      category: ann!.category,
      targetArea: ann!.targetArea,
      isPinned: ann!.isPinned,
      expiresAt: ann!.expiresAt?.toISOString() ?? null,
      createdAt: ann!.createdAt.toISOString(),
    });
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
