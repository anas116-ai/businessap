import { Router } from "express";
import { db } from "@workspace/db";
import { servicesTable, bookingsTable, usersTable } from "@workspace/db";
import { eq, and, ilike, desc } from "drizzle-orm";

const router = Router();

router.get("/services", async (req, res) => {
  try {
    const { category, district, search, limit = "20", offset = "0" } = req.query as Record<string, string>;
    const lim = Math.min(parseInt(limit) || 20, 100);
    const off = parseInt(offset) || 0;

    const conditions: ReturnType<typeof eq>[] = [eq(servicesTable.isAvailable, true)];
    if (category) conditions.push(eq(servicesTable.category, category as never));
    if (search) conditions.push(ilike(servicesTable.title, `%${search}%`));

    const services = await db
      .select()
      .from(servicesTable)
      .leftJoin(usersTable, eq(usersTable.id, servicesTable.providerId))
      .where(and(...conditions))
      .orderBy(desc(servicesTable.rating))
      .limit(lim)
      .offset(off);

    const result = services.map((s) => ({
      id: s.services.id,
      providerId: s.services.providerId,
      providerName: s.users?.fullName ?? "Unknown",
      providerImage: s.users?.profileImage ?? null,
      title: s.services.title,
      category: s.services.category,
      description: s.services.description,
      price: s.services.price ?? null,
      priceType: s.services.priceType,
      duration: s.services.duration ?? null,
      includes: s.services.includes,
      images: s.services.images,
      isAvailable: s.services.isAvailable,
      locationType: s.services.locationType,
      serviceArea: s.services.serviceArea,
      rating: s.services.rating,
      totalBookings: s.services.totalBookings,
      createdAt: s.services.createdAt.toISOString(),
    }));

    res.json({ services: result, total: result.length });
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/services", async (req, res) => {
  try {
    const providerId = req.headers["x-user-id"] as string ?? "seed-provider-1";
    const { title, category, description, price, priceType, duration, includes, locationType, serviceArea } = req.body;

    const [service] = await db.insert(servicesTable).values({
      providerId,
      title,
      category,
      description,
      price: price ?? null,
      priceType,
      duration: duration ?? null,
      includes: includes ?? [],
      locationType,
      serviceArea: serviceArea ?? [],
    }).returning();

    const [provider] = await db.select().from(usersTable).where(eq(usersTable.id, providerId)).limit(1);

    res.status(201).json({
      id: service!.id,
      providerId: service!.providerId,
      providerName: provider?.fullName ?? "Unknown",
      providerImage: provider?.profileImage ?? null,
      title: service!.title,
      category: service!.category,
      description: service!.description,
      price: service!.price ?? null,
      priceType: service!.priceType,
      duration: service!.duration ?? null,
      includes: service!.includes,
      images: service!.images,
      isAvailable: service!.isAvailable,
      locationType: service!.locationType,
      serviceArea: service!.serviceArea,
      rating: service!.rating,
      totalBookings: service!.totalBookings,
      createdAt: service!.createdAt.toISOString(),
    });
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/services/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const [s] = await db
      .select()
      .from(servicesTable)
      .leftJoin(usersTable, eq(usersTable.id, servicesTable.providerId))
      .where(eq(servicesTable.id, id))
      .limit(1);

    if (!s) return res.status(404).json({ error: "Service not found" });

    return res.json({
      id: s.services.id,
      providerId: s.services.providerId,
      providerName: s.users?.fullName ?? "Unknown",
      providerImage: s.users?.profileImage ?? null,
      title: s.services.title,
      category: s.services.category,
      description: s.services.description,
      price: s.services.price ?? null,
      priceType: s.services.priceType,
      duration: s.services.duration ?? null,
      includes: s.services.includes,
      images: s.services.images,
      isAvailable: s.services.isAvailable,
      locationType: s.services.locationType,
      serviceArea: s.services.serviceArea,
      rating: s.services.rating,
      totalBookings: s.services.totalBookings,
      createdAt: s.services.createdAt.toISOString(),
    });
  } catch (err) {
    req.log.error(err);
    return res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/services/:id/book", async (req, res) => {
  try {
    const { id } = req.params;
    const customerId = req.headers["x-user-id"] as string ?? "seed-customer-1";
    const { bookingDate, timeSlot, address, notes } = req.body;

    const [s] = await db.select().from(servicesTable).where(eq(servicesTable.id, id)).limit(1);
    if (!s) return res.status(404).json({ error: "Service not found" });

    const [booking] = await db.insert(bookingsTable).values({
      serviceId: id,
      customerId,
      bookingDate: new Date(bookingDate),
      timeSlot: timeSlot ?? null,
      address: address ?? null,
      notes: notes ?? null,
      totalAmount: s.price ?? null,
    }).returning();

    await db.update(servicesTable).set({ totalBookings: s.totalBookings + 1 }).where(eq(servicesTable.id, id));

    const [customer] = await db.select().from(usersTable).where(eq(usersTable.id, customerId)).limit(1);

    return res.status(201).json({
      id: booking!.id,
      serviceId: booking!.serviceId,
      serviceTitle: s.title,
      customerId: booking!.customerId,
      customerName: customer?.fullName ?? "Unknown",
      bookingDate: booking!.bookingDate.toISOString(),
      timeSlot: booking!.timeSlot ?? null,
      address: booking!.address ?? null,
      notes: booking!.notes ?? null,
      totalAmount: booking!.totalAmount ?? null,
      status: booking!.status,
      paymentStatus: booking!.paymentStatus,
      createdAt: booking!.createdAt.toISOString(),
    });
  } catch (err) {
    req.log.error(err);
    return res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/my/bookings", async (req, res) => {
  try {
    const userId = req.headers["x-user-id"] as string ?? "seed-customer-1";
    const bookings = await db
      .select()
      .from(bookingsTable)
      .leftJoin(servicesTable, eq(servicesTable.id, bookingsTable.serviceId))
      .leftJoin(usersTable, eq(usersTable.id, bookingsTable.customerId))
      .where(eq(bookingsTable.customerId, userId))
      .orderBy(desc(bookingsTable.createdAt));

    const result = bookings.map((b) => ({
      id: b.bookings.id,
      serviceId: b.bookings.serviceId,
      serviceTitle: b.services?.title ?? "Unknown",
      customerId: b.bookings.customerId,
      customerName: b.users?.fullName ?? "Unknown",
      bookingDate: b.bookings.bookingDate.toISOString(),
      timeSlot: b.bookings.timeSlot ?? null,
      address: b.bookings.address ?? null,
      notes: b.bookings.notes ?? null,
      totalAmount: b.bookings.totalAmount ?? null,
      status: b.bookings.status,
      paymentStatus: b.bookings.paymentStatus,
      createdAt: b.bookings.createdAt.toISOString(),
    }));

    res.json({ bookings: result, total: result.length });
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
