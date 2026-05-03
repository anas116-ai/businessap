import { Router } from "express";
import { db } from "@workspace/db";
import { usersTable, userRolesTable, userLocationsTable } from "@workspace/db";
import { eq } from "drizzle-orm";

const router = Router();

router.get("/users", async (req, res) => {
  try {
    const { role, district, limit = "20", offset = "0" } = req.query as Record<string, string>;
    const lim = Math.min(parseInt(limit) || 20, 100);
    const off = parseInt(offset) || 0;

    const allUsers = await db
      .select()
      .from(usersTable)
      .leftJoin(userLocationsTable, eq(userLocationsTable.userId, usersTable.id))
      .limit(lim)
      .offset(off);

    const userIds = allUsers.map((u) => u.users.id);
    const roles = userIds.length > 0
      ? await db.select().from(userRolesTable).where(
          userIds.length === 1
            ? eq(userRolesTable.userId, userIds[0]!)
            : undefined as never
        ).catch(() => [])
      : [];

    const allRoles = await db.select().from(userRolesTable);

    const users = allUsers
      .filter((u) => {
        if (district && u.user_locations?.district !== district) return false;
        if (role) {
          const userRoleList = allRoles.filter((r) => r.userId === u.users.id).map((r) => r.role);
          if (!userRoleList.includes(role as never)) return false;
        }
        return true;
      })
      .map((u) => {
        const userRoleList = allRoles.filter((r) => r.userId === u.users.id).map((r) => r.role);
        return {
          id: u.users.id,
          fullName: u.users.fullName,
          phone: u.users.phone,
          email: u.users.email ?? null,
          profileImage: u.users.profileImage ?? null,
          gender: u.users.gender ?? null,
          roles: userRoleList,
          district: u.user_locations?.district ?? null,
          state: u.user_locations?.state ?? null,
          isActive: u.users.isActive,
          createdAt: u.users.createdAt.toISOString(),
        };
      });

    res.json({ users, total: users.length });
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/users/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const [user] = await db
      .select()
      .from(usersTable)
      .leftJoin(userLocationsTable, eq(userLocationsTable.userId, usersTable.id))
      .where(eq(usersTable.id, id))
      .limit(1);

    if (!user) return res.status(404).json({ error: "User not found" });

    const userRoleList = await db
      .select()
      .from(userRolesTable)
      .where(eq(userRolesTable.userId, id));

    return res.json({
      id: user.users.id,
      fullName: user.users.fullName,
      phone: user.users.phone,
      email: user.users.email ?? null,
      profileImage: user.users.profileImage ?? null,
      gender: user.users.gender ?? null,
      roles: userRoleList.map((r) => r.role),
      district: user.user_locations?.district ?? null,
      state: user.user_locations?.state ?? null,
      isActive: user.users.isActive,
      createdAt: user.users.createdAt.toISOString(),
    });
  } catch (err) {
    req.log.error(err);
    return res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/users/:id/update", async (req, res) => {
  try {
    const { id } = req.params;
    const { fullName, email, profileImage, gender, district, state, pincode } = req.body;

    await db
      .update(usersTable)
      .set({
        ...(fullName && { fullName }),
        ...(email && { email }),
        ...(profileImage && { profileImage }),
        ...(gender && { gender }),
        updatedAt: new Date(),
      })
      .where(eq(usersTable.id, id));

    if (district || state) {
      const [existing] = await db
        .select()
        .from(userLocationsTable)
        .where(eq(userLocationsTable.userId, id))
        .limit(1);

      if (existing) {
        await db
          .update(userLocationsTable)
          .set({
            ...(district && { district }),
            ...(state && { state }),
            ...(pincode && { pincode }),
          })
          .where(eq(userLocationsTable.userId, id));
      } else {
        await db.insert(userLocationsTable).values({
          userId: id,
          district: district || "Unknown",
          state: state || "Unknown",
          ...(pincode && { pincode }),
        });
      }
    }

    const [updated] = await db
      .select()
      .from(usersTable)
      .leftJoin(userLocationsTable, eq(userLocationsTable.userId, usersTable.id))
      .where(eq(usersTable.id, id))
      .limit(1);

    const roleList = await db.select().from(userRolesTable).where(eq(userRolesTable.userId, id));

    if (!updated) return res.status(404).json({ error: "User not found" });

    return res.json({
      id: updated.users.id,
      fullName: updated.users.fullName,
      phone: updated.users.phone,
      email: updated.users.email ?? null,
      profileImage: updated.users.profileImage ?? null,
      gender: updated.users.gender ?? null,
      roles: roleList.map((r) => r.role),
      district: updated.user_locations?.district ?? null,
      state: updated.user_locations?.state ?? null,
      isActive: updated.users.isActive,
      createdAt: updated.users.createdAt.toISOString(),
    });
  } catch (err) {
    req.log.error(err);
    return res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/auth/me", async (req, res) => {
  const userId = req.headers["x-user-id"] as string;
  if (!userId) {
    return res.status(401).json({ error: "Not authenticated" });
  }

  try {
    const [user] = await db
      .select()
      .from(usersTable)
      .leftJoin(userLocationsTable, eq(userLocationsTable.userId, usersTable.id))
      .where(eq(usersTable.id, userId))
      .limit(1);

    if (!user) return res.status(404).json({ error: "User not found" });

    const roleList = await db.select().from(userRolesTable).where(eq(userRolesTable.userId, userId));

    return res.json({
      id: user.users.id,
      fullName: user.users.fullName,
      phone: user.users.phone,
      email: user.users.email ?? null,
      profileImage: user.users.profileImage ?? null,
      gender: user.users.gender ?? null,
      roles: roleList.map((r) => r.role),
      district: user.user_locations?.district ?? null,
      state: user.user_locations?.state ?? null,
      isActive: user.users.isActive,
      createdAt: user.users.createdAt.toISOString(),
    });
  } catch (err) {
    req.log.error(err);
    return res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
