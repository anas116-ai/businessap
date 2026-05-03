import { Router } from "express";
import { db } from "@workspace/db";
import { bookmarksTable } from "@workspace/db";
import { eq, and, desc } from "drizzle-orm";

const router = Router();

router.get("/bookmarks", async (req, res) => {
  try {
    const userId = req.headers["x-user-id"] as string ?? "seed-employer-1";
    const { type } = req.query as Record<string, string>;

    const conditions = [eq(bookmarksTable.userId, userId)];
    if (type) conditions.push(eq(bookmarksTable.type, type as never));

    const bookmarks = await db
      .select()
      .from(bookmarksTable)
      .where(and(...conditions))
      .orderBy(desc(bookmarksTable.createdAt));

    res.json({
      bookmarks: bookmarks.map((b) => ({
        id: b.id,
        userId: b.userId,
        type: b.type,
        referenceId: b.referenceId,
        title: b.title,
        description: b.description ?? null,
        createdAt: b.createdAt.toISOString(),
      })),
      total: bookmarks.length,
    });
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/bookmarks", async (req, res) => {
  try {
    const userId = req.headers["x-user-id"] as string ?? "seed-employer-1";
    const { type, referenceId, title, description } = req.body;

    const existing = await db
      .select()
      .from(bookmarksTable)
      .where(and(eq(bookmarksTable.userId, userId), eq(bookmarksTable.referenceId, referenceId)))
      .limit(1);

    if (existing.length > 0) {
      return res.json({
        id: existing[0]!.id,
        userId: existing[0]!.userId,
        type: existing[0]!.type,
        referenceId: existing[0]!.referenceId,
        title: existing[0]!.title,
        description: existing[0]!.description ?? null,
        createdAt: existing[0]!.createdAt.toISOString(),
      });
    }

    const [bm] = await db
      .insert(bookmarksTable)
      .values({ userId, type, referenceId, title, description: description ?? null })
      .returning();

    return res.status(201).json({
      id: bm!.id,
      userId: bm!.userId,
      type: bm!.type,
      referenceId: bm!.referenceId,
      title: bm!.title,
      description: bm!.description ?? null,
      createdAt: bm!.createdAt.toISOString(),
    });
  } catch (err) {
    req.log.error(err);
    return res.status(500).json({ error: "Internal server error" });
  }
});

router.delete("/bookmarks/:referenceId", async (req, res) => {
  try {
    const { referenceId } = req.params;
    const userId = req.headers["x-user-id"] as string ?? "seed-employer-1";
    await db
      .delete(bookmarksTable)
      .where(and(eq(bookmarksTable.userId, userId), eq(bookmarksTable.referenceId, referenceId)));
    res.json({ success: true });
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
