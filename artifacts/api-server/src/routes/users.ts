import { Router } from "express";
import { db } from "@workspace/db";
import { usersTable, postsTable, pageViewsTable, clickEventsTable, commentsTable } from "@workspace/db";
import { eq, count, desc, gte, and } from "drizzle-orm";
import { requireAuth, requireRole, AuthRequest } from "../lib/auth.js";
import { hashPassword, comparePassword } from "../lib/auth.js";

const router = Router();

function safeUser(user: typeof usersTable.$inferSelect) {
  const { passwordHash: _, ...safe } = user;
  return safe;
}

router.get("/", requireAuth, requireRole("admin"), async (_req, res) => {
  try {
    const users = await db.select().from(usersTable).orderBy(desc(usersTable.createdAt));
    res.json({ users: users.map(safeUser), total: users.length, page: 1, limit: 100 });
  } catch (err) {
    console.error("List users error:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const [user] = await db.select().from(usersTable).where(eq(usersTable.id, id));
    if (!user) {
      res.status(404).json({ error: "Not Found" });
      return;
    }
    const recentPosts = await db.select().from(postsTable)
      .where(and(eq(postsTable.authorId, id), eq(postsTable.status, "published")))
      .orderBy(desc(postsTable.publishedAt))
      .limit(5);
    const [postCountResult] = await db.select({ count: count() }).from(postsTable)
      .where(eq(postsTable.authorId, id));
    const [viewCountResult] = await db.select({ count: count() }).from(pageViewsTable)
      .where(eq(pageViewsTable.userId, id));
    const [clickCountResult] = await db.select({ count: count() }).from(clickEventsTable)
      .where(eq(clickEventsTable.userId, id));
    const [commentCountResult] = await db.select({ count: count() }).from(commentsTable)
      .where(eq(commentsTable.userId, id));
    const monthStart = new Date();
    monthStart.setDate(1);
    monthStart.setHours(0, 0, 0, 0);
    const [postsThisMonthResult] = await db.select({ count: count() }).from(postsTable)
      .where(and(eq(postsTable.authorId, id), gte(postsTable.createdAt, monthStart)));
    const [viewsThisMonthResult] = await db.select({ count: count() }).from(pageViewsTable)
      .where(and(eq(pageViewsTable.userId, id), gte(pageViewsTable.createdAt, monthStart)));
    const topPosts = await db.select().from(postsTable)
      .where(and(eq(postsTable.authorId, id), eq(postsTable.status, "published")))
      .orderBy(desc(postsTable.viewCount))
      .limit(3);
    res.json({
      user: safeUser(user),
      recentPosts: recentPosts.map(p => ({ ...p, author: safeUser(user) })),
      stats: {
        totalPosts: Number(postCountResult?.count ?? 0),
        totalViews: Number(viewCountResult?.count ?? 0),
        totalClicks: Number(clickCountResult?.count ?? 0),
        totalComments: Number(commentCountResult?.count ?? 0),
        postsThisMonth: Number(postsThisMonthResult?.count ?? 0),
        viewsThisMonth: Number(viewsThisMonthResult?.count ?? 0),
        topPosts: topPosts.map(p => ({ ...p, author: safeUser(user) })),
      },
    });
  } catch (err) {
    console.error("Get user error:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

router.put("/:id/profile", requireAuth, async (req: AuthRequest, res) => {
  try {
    const id = parseInt(req.params.id);
    if (req.user!.userId !== id && req.user!.role !== "admin") {
      res.status(403).json({ error: "Forbidden" });
      return;
    }
    const { displayName, firstName, lastName, bio, avatarUrl } = req.body;
    const [updated] = await db.update(usersTable).set({
      displayName,
      firstName,
      lastName,
      bio,
      avatarUrl,
      updatedAt: new Date(),
    }).where(eq(usersTable.id, id)).returning();
    res.json(safeUser(updated));
  } catch (err) {
    console.error("Update profile error:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

router.put("/:id/password", requireAuth, async (req: AuthRequest, res) => {
  try {
    const id = parseInt(req.params.id);
    if (req.user!.userId !== id && req.user!.role !== "admin") {
      res.status(403).json({ error: "Forbidden" });
      return;
    }
    const { currentPassword, newPassword } = req.body;
    const [user] = await db.select().from(usersTable).where(eq(usersTable.id, id));
    if (!user) {
      res.status(404).json({ error: "Not Found" });
      return;
    }
    const valid = await comparePassword(currentPassword, user.passwordHash);
    if (!valid) {
      res.status(400).json({ error: "Bad Request", message: "Current password is incorrect" });
      return;
    }
    const newHash = await hashPassword(newPassword);
    await db.update(usersTable).set({ passwordHash: newHash, updatedAt: new Date() }).where(eq(usersTable.id, id));
    res.json({ message: "Password updated successfully" });
  } catch (err) {
    console.error("Update password error:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

router.get("/:id/stats", requireAuth, async (req: AuthRequest, res) => {
  try {
    const id = parseInt(req.params.id);
    if (req.user!.userId !== id && req.user!.role !== "admin") {
      res.status(403).json({ error: "Forbidden" });
      return;
    }
    const [user] = await db.select().from(usersTable).where(eq(usersTable.id, id));
    const [postCountResult] = await db.select({ count: count() }).from(postsTable).where(eq(postsTable.authorId, id));
    const [viewCountResult] = await db.select({ count: count() }).from(pageViewsTable).where(eq(pageViewsTable.userId, id));
    const [clickCountResult] = await db.select({ count: count() }).from(clickEventsTable).where(eq(clickEventsTable.userId, id));
    const [commentCountResult] = await db.select({ count: count() }).from(commentsTable).where(eq(commentsTable.userId, id));
    const monthStart = new Date();
    monthStart.setDate(1);
    monthStart.setHours(0, 0, 0, 0);
    const [postsThisMonthResult] = await db.select({ count: count() }).from(postsTable)
      .where(and(eq(postsTable.authorId, id), gte(postsTable.createdAt, monthStart)));
    const [viewsThisMonthResult] = await db.select({ count: count() }).from(pageViewsTable)
      .where(and(eq(pageViewsTable.userId, id), gte(pageViewsTable.createdAt, monthStart)));
    const topPosts = await db.select().from(postsTable)
      .where(and(eq(postsTable.authorId, id), eq(postsTable.status, "published")))
      .orderBy(desc(postsTable.viewCount))
      .limit(3);
    res.json({
      totalPosts: Number(postCountResult?.count ?? 0),
      totalViews: Number(viewCountResult?.count ?? 0),
      totalClicks: Number(clickCountResult?.count ?? 0),
      totalComments: Number(commentCountResult?.count ?? 0),
      postsThisMonth: Number(postsThisMonthResult?.count ?? 0),
      viewsThisMonth: Number(viewsThisMonthResult?.count ?? 0),
      topPosts: topPosts.map(p => ({ ...p, author: user ? safeUser(user) : null })),
    });
  } catch (err) {
    console.error("Get stats error:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

export default router;
