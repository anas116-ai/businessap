import { Router } from "express";
import { db } from "@workspace/db";
import { propertiesTable, usersTable } from "@workspace/db";
import { eq, and, gte, lte, desc } from "drizzle-orm";

const router = Router();

router.get("/properties", async (req, res) => {
  try {
    const { propertyType, listingType, district, minPrice, maxPrice, limit = "20", offset = "0" } = req.query as Record<string, string>;
    const lim = Math.min(parseInt(limit) || 20, 100);
    const off = parseInt(offset) || 0;

    const conditions: ReturnType<typeof eq>[] = [eq(propertiesTable.status, "AVAILABLE")];
    if (propertyType) conditions.push(eq(propertiesTable.propertyType, propertyType as never));
    if (listingType) conditions.push(eq(propertiesTable.listingType, listingType as never));
    if (district) conditions.push(eq(propertiesTable.district, district));
    if (minPrice) conditions.push(gte(propertiesTable.price, parseFloat(minPrice)));
    if (maxPrice) conditions.push(lte(propertiesTable.price, parseFloat(maxPrice)));

    const properties = await db
      .select()
      .from(propertiesTable)
      .leftJoin(usersTable, eq(usersTable.id, propertiesTable.ownerId))
      .where(and(...conditions))
      .orderBy(desc(propertiesTable.createdAt))
      .limit(lim)
      .offset(off);

    const result = properties.map((p) => ({
      id: p.properties.id,
      ownerId: p.properties.ownerId,
      ownerName: p.users?.fullName ?? "Unknown",
      title: p.properties.title,
      propertyType: p.properties.propertyType,
      listingType: p.properties.listingType,
      description: p.properties.description,
      price: p.properties.price,
      isNegotiable: p.properties.isNegotiable,
      areaSqft: p.properties.areaSqft ?? null,
      bedrooms: p.properties.bedrooms ?? null,
      bathrooms: p.properties.bathrooms ?? null,
      furnishing: p.properties.furnishing ?? null,
      parking: p.properties.parking,
      amenities: p.properties.amenities,
      images: p.properties.images,
      address: p.properties.address,
      district: p.properties.district ?? null,
      status: p.properties.status,
      availableFrom: p.properties.availableFrom?.toISOString() ?? null,
      viewsCount: p.properties.viewsCount,
      createdAt: p.properties.createdAt.toISOString(),
    }));

    res.json({ properties: result, total: result.length });
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/properties", async (req, res) => {
  try {
    const ownerId = req.headers["x-user-id"] as string ?? "seed-employer-1";
    const { title, propertyType, listingType, description, price, areaSqft, bedrooms, bathrooms, furnishing, address, amenities } = req.body;

    const [prop] = await db.insert(propertiesTable).values({
      ownerId,
      title,
      propertyType,
      listingType,
      description,
      price,
      areaSqft: areaSqft ?? null,
      bedrooms: bedrooms ?? null,
      bathrooms: bathrooms ?? null,
      furnishing: furnishing ?? null,
      address,
      amenities: amenities ?? [],
    }).returning();

    const [owner] = await db.select().from(usersTable).where(eq(usersTable.id, ownerId)).limit(1);

    res.status(201).json({
      id: prop!.id,
      ownerId: prop!.ownerId,
      ownerName: owner?.fullName ?? "Unknown",
      title: prop!.title,
      propertyType: prop!.propertyType,
      listingType: prop!.listingType,
      description: prop!.description,
      price: prop!.price,
      isNegotiable: prop!.isNegotiable,
      areaSqft: prop!.areaSqft ?? null,
      bedrooms: prop!.bedrooms ?? null,
      bathrooms: prop!.bathrooms ?? null,
      furnishing: prop!.furnishing ?? null,
      parking: prop!.parking,
      amenities: prop!.amenities,
      images: prop!.images,
      address: prop!.address,
      district: prop!.district ?? null,
      status: prop!.status,
      availableFrom: prop!.availableFrom?.toISOString() ?? null,
      viewsCount: prop!.viewsCount,
      createdAt: prop!.createdAt.toISOString(),
    });
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/properties/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const [p] = await db
      .select()
      .from(propertiesTable)
      .leftJoin(usersTable, eq(usersTable.id, propertiesTable.ownerId))
      .where(eq(propertiesTable.id, id))
      .limit(1);

    if (!p) return res.status(404).json({ error: "Property not found" });
    await db.update(propertiesTable).set({ viewsCount: p.properties.viewsCount + 1 }).where(eq(propertiesTable.id, id));

    return res.json({
      id: p.properties.id,
      ownerId: p.properties.ownerId,
      ownerName: p.users?.fullName ?? "Unknown",
      title: p.properties.title,
      propertyType: p.properties.propertyType,
      listingType: p.properties.listingType,
      description: p.properties.description,
      price: p.properties.price,
      isNegotiable: p.properties.isNegotiable,
      areaSqft: p.properties.areaSqft ?? null,
      bedrooms: p.properties.bedrooms ?? null,
      bathrooms: p.properties.bathrooms ?? null,
      furnishing: p.properties.furnishing ?? null,
      parking: p.properties.parking,
      amenities: p.properties.amenities,
      images: p.properties.images,
      address: p.properties.address,
      district: p.properties.district ?? null,
      status: p.properties.status,
      availableFrom: p.properties.availableFrom?.toISOString() ?? null,
      viewsCount: p.properties.viewsCount + 1,
      createdAt: p.properties.createdAt.toISOString(),
    });
  } catch (err) {
    req.log.error(err);
    return res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
