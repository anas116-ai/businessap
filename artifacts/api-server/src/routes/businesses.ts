import { Router } from "express";
import { db } from "@workspace/db";
import { businessProfilesTable, usersTable } from "@workspace/db";
import { eq, and, ilike } from "drizzle-orm";

const router = Router();

router.get("/businesses", async (req, res) => {
  try {
    const { category, district, search, isOpen, limit = "20", offset = "0" } = req.query as Record<string, string>;
    const lim = Math.min(parseInt(limit) || 20, 100);
    const off = parseInt(offset) || 0;

    const conditions: ReturnType<typeof eq>[] = [];
    if (category) conditions.push(eq(businessProfilesTable.category, category as never));
    if (district) conditions.push(eq(businessProfilesTable.district, district));
    if (isOpen === "true") conditions.push(eq(businessProfilesTable.isOpen, true));
    if (search) conditions.push(ilike(businessProfilesTable.businessName, `%${search}%`));

    const businesses = await db
      .select()
      .from(businessProfilesTable)
      .leftJoin(usersTable, eq(usersTable.id, businessProfilesTable.userId))
      .where(conditions.length > 0 ? and(...conditions) : undefined)
      .limit(lim)
      .offset(off);

    const result = businesses.map((b) => ({
      id: b.business_profiles.id,
      userId: b.business_profiles.userId,
      businessName: b.business_profiles.businessName,
      category: b.business_profiles.category,
      subCategory: b.business_profiles.subCategory ?? null,
      description: b.business_profiles.description ?? null,
      logoUrl: b.business_profiles.logoUrl ?? null,
      coverImageUrl: b.business_profiles.coverImageUrl ?? null,
      district: b.business_profiles.district ?? null,
      state: b.business_profiles.state ?? null,
      isVerified: b.business_profiles.isVerified,
      isOpen: b.business_profiles.isOpen,
      openTime: b.business_profiles.openTime ?? null,
      closeTime: b.business_profiles.closeTime ?? null,
      rating: b.business_profiles.rating,
      totalReviews: b.business_profiles.totalReviews,
      createdAt: b.business_profiles.createdAt.toISOString(),
    }));

    res.json({ businesses: result, total: result.length });
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/businesses", async (req, res) => {
  try {
    const userId = req.headers["x-user-id"] as string ?? "seed-employer-1";
    const { businessName, category, subCategory, description, logoUrl, openTime, closeTime } = req.body;

    const [biz] = await db.insert(businessProfilesTable).values({
      userId,
      businessName,
      category,
      subCategory,
      description,
      logoUrl,
      openTime,
      closeTime,
    }).returning();

    res.status(201).json({
      id: biz!.id,
      userId: biz!.userId,
      businessName: biz!.businessName,
      category: biz!.category,
      subCategory: biz!.subCategory ?? null,
      description: biz!.description ?? null,
      logoUrl: biz!.logoUrl ?? null,
      coverImageUrl: biz!.coverImageUrl ?? null,
      district: biz!.district ?? null,
      state: biz!.state ?? null,
      isVerified: biz!.isVerified,
      isOpen: biz!.isOpen,
      openTime: biz!.openTime ?? null,
      closeTime: biz!.closeTime ?? null,
      rating: biz!.rating,
      totalReviews: biz!.totalReviews,
      createdAt: biz!.createdAt.toISOString(),
    });
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/businesses/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const [biz] = await db
      .select()
      .from(businessProfilesTable)
      .where(eq(businessProfilesTable.id, id))
      .limit(1);

    if (!biz) return res.status(404).json({ error: "Business not found" });

    return res.json({
      id: biz.id,
      userId: biz.userId,
      businessName: biz.businessName,
      category: biz.category,
      subCategory: biz.subCategory ?? null,
      description: biz.description ?? null,
      logoUrl: biz.logoUrl ?? null,
      coverImageUrl: biz.coverImageUrl ?? null,
      district: biz.district ?? null,
      state: biz.state ?? null,
      isVerified: biz.isVerified,
      isOpen: biz.isOpen,
      openTime: biz.openTime ?? null,
      closeTime: biz.closeTime ?? null,
      rating: biz.rating,
      totalReviews: biz.totalReviews,
      createdAt: biz.createdAt.toISOString(),
    });
  } catch (err) {
    req.log.error(err);
    return res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
