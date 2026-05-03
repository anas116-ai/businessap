import { Router } from "express";
import { db } from "@workspace/db";
import {
  jobsTable, businessProfilesTable, productsTable,
  servicesTable, propertiesTable, eventsTable,
} from "@workspace/db";
import { ilike, or, eq } from "drizzle-orm";

const router = Router();

router.get("/search", async (req, res) => {
  try {
    const { q, limit = "5" } = req.query as Record<string, string>;
    if (!q || q.trim().length < 2) {
      return res.json({ results: [] });
    }

    const term = `%${q.trim()}%`;
    const lim = Math.min(parseInt(limit) || 5, 10);

    const [jobs, businesses, products, services, properties, events] = await Promise.all([
      db.select({ id: jobsTable.id, title: jobsTable.title, sub: jobsTable.locationAddress })
        .from(jobsTable)
        .where(or(ilike(jobsTable.title, term), ilike(jobsTable.description, term)))
        .limit(lim),
      db.select({ id: businessProfilesTable.id, title: businessProfilesTable.businessName, sub: businessProfilesTable.district })
        .from(businessProfilesTable)
        .where(ilike(businessProfilesTable.businessName, term))
        .limit(lim),
      db.select({ id: productsTable.id, title: productsTable.name, sub: productsTable.category })
        .from(productsTable)
        .where(or(ilike(productsTable.name, term), ilike(productsTable.description, term)))
        .limit(lim),
      db.select({ id: servicesTable.id, title: servicesTable.title, sub: servicesTable.category })
        .from(servicesTable)
        .where(or(ilike(servicesTable.title, term), ilike(servicesTable.description, term)))
        .limit(lim),
      db.select({ id: propertiesTable.id, title: propertiesTable.title, sub: propertiesTable.address })
        .from(propertiesTable)
        .where(or(ilike(propertiesTable.title, term), ilike(propertiesTable.description, term)))
        .limit(lim),
      db.select({ id: eventsTable.id, title: eventsTable.title, sub: eventsTable.venue })
        .from(eventsTable)
        .where(or(ilike(eventsTable.title, term), ilike(eventsTable.description, term)))
        .limit(lim),
    ]);

    const results = [
      ...jobs.map((r) => ({ id: r.id, type: "job" as const, title: r.title, subtitle: r.sub ?? "", link: `/jobs/${r.id}` })),
      ...businesses.map((r) => ({ id: r.id, type: "business" as const, title: r.title, subtitle: r.sub ?? "", link: `/businesses/${r.id}` })),
      ...products.map((r) => ({ id: r.id, type: "product" as const, title: r.title, subtitle: r.sub ?? "", link: `/products/${r.id}` })),
      ...services.map((r) => ({ id: r.id, type: "service" as const, title: r.title, subtitle: r.sub ?? "", link: `/services/${r.id}` })),
      ...properties.map((r) => ({ id: r.id, type: "property" as const, title: r.title, subtitle: r.sub ?? "", link: `/properties/${r.id}` })),
      ...events.map((r) => ({ id: r.id, type: "event" as const, title: r.title, subtitle: r.sub ?? "", link: `/events/${r.id}` })),
    ];

    return res.json({ results, total: results.length });
  } catch (err) {
    req.log.error(err);
    return res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
