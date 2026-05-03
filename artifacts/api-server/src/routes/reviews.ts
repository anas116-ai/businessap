import { Router } from "express";
import { db } from "@workspace/db";
import { reviewsTable, usersTable } from "@workspace/db";
import { eq, avg, count, desc } from "drizzle-orm";

const router = Router();

router.post("/reviews", async (req, res) => {
  try {
    const fromUserId = req.headers["x-user-id"] as string ?? "seed-customer-1";
    const { toUserId, referenceType, referenceId, rating, title, comment } = req.body;

    const [review] = await db.insert(reviewsTable).values({
      fromUserId,
      toUserId,
      referenceType,
      referenceId,
      rating,
      title: title ?? null,
      comment: comment ?? null,
    }).returning();

    const [from] = await db.select().from(usersTable).where(eq(usersTable.id, fromUserId)).limit(1);

    res.status(201).json({
      id: review!.id,
      fromUserId: review!.fromUserId,
      fromUserName: from?.fullName ?? "Unknown",
      fromUserImage: from?.profileImage ?? null,
      toUserId: review!.toUserId,
      referenceType: review!.referenceType,
      referenceId: review!.referenceId,
      rating: review!.rating,
      title: review!.title ?? null,
      comment: review!.comment ?? null,
      isVerified: review!.isVerified,
      createdAt: review!.createdAt.toISOString(),
    });
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/reviews/:userId", async (req, res) => {
  try {
    const { userId } = req.params;
    const reviews = await db
      .select()
      .from(reviewsTable)
      .leftJoin(usersTable, eq(usersTable.id, reviewsTable.fromUserId))
      .where(eq(reviewsTable.toUserId, userId))
      .orderBy(desc(reviewsTable.createdAt));

    const [avgResult] = await db
      .select({ avg: avg(reviewsTable.rating) })
      .from(reviewsTable)
      .where(eq(reviewsTable.toUserId, userId));

    const result = reviews.map((r) => ({
      id: r.reviews.id,
      fromUserId: r.reviews.fromUserId,
      fromUserName: r.users?.fullName ?? "Unknown",
      fromUserImage: r.users?.profileImage ?? null,
      toUserId: r.reviews.toUserId,
      referenceType: r.reviews.referenceType,
      referenceId: r.reviews.referenceId,
      rating: r.reviews.rating,
      title: r.reviews.title ?? null,
      comment: r.reviews.comment ?? null,
      isVerified: r.reviews.isVerified,
      createdAt: r.reviews.createdAt.toISOString(),
    }));

    res.json({
      reviews: result,
      total: result.length,
      averageRating: parseFloat(avgResult?.avg ?? "0") || 0,
    });
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
