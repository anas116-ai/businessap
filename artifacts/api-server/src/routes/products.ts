import { Router } from "express";
import { db } from "@workspace/db";
import { productsTable, usersTable } from "@workspace/db";
import { eq, and, gte, lte, ilike, desc } from "drizzle-orm";

const router = Router();

router.get("/products", async (req, res) => {
  try {
    const { category, condition, minPrice, maxPrice, search, district, limit = "20", offset = "0" } = req.query as Record<string, string>;
    const lim = Math.min(parseInt(limit) || 20, 100);
    const off = parseInt(offset) || 0;

    const conditions: ReturnType<typeof eq>[] = [eq(productsTable.isAvailable, true)];
    if (category) conditions.push(eq(productsTable.category, category as never));
    if (condition) conditions.push(eq(productsTable.condition, condition as never));
    if (district) conditions.push(eq(productsTable.district, district));
    if (minPrice) conditions.push(gte(productsTable.price, parseFloat(minPrice)));
    if (maxPrice) conditions.push(lte(productsTable.price, parseFloat(maxPrice)));
    if (search) conditions.push(ilike(productsTable.name, `%${search}%`));

    const products = await db
      .select()
      .from(productsTable)
      .leftJoin(usersTable, eq(usersTable.id, productsTable.sellerId))
      .where(and(...conditions))
      .orderBy(desc(productsTable.createdAt))
      .limit(lim)
      .offset(off);

    const result = products.map((p) => ({
      id: p.products.id,
      sellerId: p.products.sellerId,
      sellerName: p.users?.fullName ?? "Unknown",
      name: p.products.name,
      description: p.products.description,
      category: p.products.category,
      price: p.products.price,
      discountPrice: p.products.discountPrice ?? null,
      quantityAvailable: p.products.quantityAvailable,
      unit: p.products.unit ?? null,
      images: p.products.images,
      isAvailable: p.products.isAvailable,
      isNegotiable: p.products.isNegotiable,
      condition: p.products.condition,
      brand: p.products.brand ?? null,
      district: p.products.district ?? null,
      viewsCount: p.products.viewsCount,
      createdAt: p.products.createdAt.toISOString(),
    }));

    res.json({ products: result, total: result.length });
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/products", async (req, res) => {
  try {
    const sellerId = req.headers["x-user-id"] as string ?? "seed-seller-1";
    const { name, description, category, price, discountPrice, quantityAvailable, unit, images, condition, brand, isNegotiable } = req.body;

    const [product] = await db.insert(productsTable).values({
      sellerId,
      name,
      description,
      category,
      price,
      discountPrice: discountPrice ?? null,
      quantityAvailable: quantityAvailable ?? 1,
      unit: unit ?? null,
      images: images ?? [],
      condition: condition ?? "NEW",
      brand: brand ?? null,
      isNegotiable: isNegotiable ?? false,
    }).returning();

    const [seller] = await db.select().from(usersTable).where(eq(usersTable.id, sellerId)).limit(1);

    res.status(201).json({
      id: product!.id,
      sellerId: product!.sellerId,
      sellerName: seller?.fullName ?? "Unknown",
      name: product!.name,
      description: product!.description,
      category: product!.category,
      price: product!.price,
      discountPrice: product!.discountPrice ?? null,
      quantityAvailable: product!.quantityAvailable,
      unit: product!.unit ?? null,
      images: product!.images,
      isAvailable: product!.isAvailable,
      isNegotiable: product!.isNegotiable,
      condition: product!.condition,
      brand: product!.brand ?? null,
      district: product!.district ?? null,
      viewsCount: product!.viewsCount,
      createdAt: product!.createdAt.toISOString(),
    });
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/products/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const [p] = await db
      .select()
      .from(productsTable)
      .leftJoin(usersTable, eq(usersTable.id, productsTable.sellerId))
      .where(eq(productsTable.id, id))
      .limit(1);

    if (!p) return res.status(404).json({ error: "Product not found" });

    await db.update(productsTable).set({ viewsCount: p.products.viewsCount + 1 }).where(eq(productsTable.id, id));

    return res.json({
      id: p.products.id,
      sellerId: p.products.sellerId,
      sellerName: p.users?.fullName ?? "Unknown",
      name: p.products.name,
      description: p.products.description,
      category: p.products.category,
      price: p.products.price,
      discountPrice: p.products.discountPrice ?? null,
      quantityAvailable: p.products.quantityAvailable,
      unit: p.products.unit ?? null,
      images: p.products.images,
      isAvailable: p.products.isAvailable,
      isNegotiable: p.products.isNegotiable,
      condition: p.products.condition,
      brand: p.products.brand ?? null,
      district: p.products.district ?? null,
      viewsCount: p.products.viewsCount + 1,
      createdAt: p.products.createdAt.toISOString(),
    });
  } catch (err) {
    req.log.error(err);
    return res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
