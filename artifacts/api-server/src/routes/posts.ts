import { Router } from "express";
import { db } from "@workspace/db";
import { postsTable, usersTable } from "@workspace/db";
import { eq, desc, and, ilike, sql, count } from "drizzle-orm";
import { requireAuth, requireRole, optionalAuth, AuthRequest } from "../lib/auth.js";
import { generateSlug, estimateReadTime } from "../lib/slug.js";

const router = Router();

async function getPostWithAuthor(post: typeof postsTable.$inferSelect) {
  const [author] = await db.select().from(usersTable).where(eq(usersTable.id, post.authorId));
  if (!author) return null;
  const { passwordHash: _, ...safeAuthor } = author;
  return { ...post, author: safeAuthor };
}

router.get("/slug/:slug", optionalAuth, async (req, res) => {
  try {
    const [post] = await db.select().from(postsTable).where(eq(postsTable.slug, req.params.slug));
    if (!post) {
      res.status(404).json({ error: "Not Found" });
      return;
    }
    const enriched = await getPostWithAuthor(post);
    if (!enriched) {
      res.status(404).json({ error: "Not Found" });
      return;
    }
    await db.update(postsTable).set({ viewCount: post.viewCount + 1 }).where(eq(postsTable.id, post.id));
    enriched.viewCount = post.viewCount + 1;
    res.json(enriched);
  } catch (err) {
    console.error("Get post by slug error:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

router.get("/", optionalAuth, async (req, res) => {
  try {
    const page = Math.max(1, parseInt(String(req.query.page)) || 1);
    const limit = Math.min(50, parseInt(String(req.query.limit)) || 10);
    const offset = (page - 1) * limit;
    const { category, search, authorId } = req.query;

    const conditions: ReturnType<typeof eq>[] = [eq(postsTable.status, "published")];

    if (category && typeof category === "string") {
      conditions.push(eq(postsTable.category, category as "cx" | "intelligent-enterprise"));
    }
    if (authorId) {
      conditions.push(eq(postsTable.authorId, parseInt(String(authorId))));
    }

    let baseQuery = db.select().from(postsTable)
      .where(search ? and(...conditions, ilike(postsTable.title, `%${search}%`)) : and(...conditions))
      .orderBy(desc(postsTable.publishedAt))
      .limit(limit)
      .offset(offset);

    const posts = await baseQuery;

    const [totalResult] = await db.select({ count: count() }).from(postsTable)
      .where(and(...conditions));
    const total = Number(totalResult?.count ?? 0);

    const enriched = await Promise.all(posts.map(async (post) => {
      const [author] = await db.select().from(usersTable).where(eq(usersTable.id, post.authorId));
      const { passwordHash: _, ...safeAuthor } = author || { passwordHash: "" };
      return { ...post, author: author ? safeAuthor : null };
    }));

    res.json({ posts: enriched, total, page, limit, totalPages: Math.ceil(total / limit) });
  } catch (err) {
    console.error("List posts error:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

router.post("/", requireAuth, requireRole("admin", "author"), async (req: AuthRequest, res) => {
  try {
    const { title, excerpt, content, coverImageUrl, category, tags, status } = req.body;
    if (!title || !content || !category) {
      res.status(400).json({ error: "Bad Request", message: "title, content, and category required" });
      return;
    }
    let slug = generateSlug(title);
    const [existing] = await db.select().from(postsTable).where(eq(postsTable.slug, slug));
    if (existing) {
      slug = `${slug}-${Date.now()}`;
    }
    const readTimeMinutes = estimateReadTime(content);
    const publishedAt = status === "published" ? new Date() : null;
    const [post] = await db.insert(postsTable).values({
      title,
      slug,
      excerpt: excerpt || null,
      content,
      coverImageUrl: coverImageUrl || null,
      category,
      tags: tags || [],
      status: status || "draft",
      authorId: req.user!.userId,
      readTimeMinutes,
      publishedAt,
    }).returning();
    const enriched = await getPostWithAuthor(post);
    res.status(201).json(enriched);
  } catch (err) {
    console.error("Create post error:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

router.get("/:id", optionalAuth, async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const [post] = await db.select().from(postsTable).where(eq(postsTable.id, id));
    if (!post) {
      res.status(404).json({ error: "Not Found" });
      return;
    }
    const enriched = await getPostWithAuthor(post);
    if (!enriched) {
      res.status(404).json({ error: "Not Found" });
      return;
    }
    res.json(enriched);
  } catch (err) {
    console.error("Get post error:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

router.put("/:id", requireAuth, async (req: AuthRequest, res) => {
  try {
    const id = parseInt(req.params.id);
    const [post] = await db.select().from(postsTable).where(eq(postsTable.id, id));
    if (!post) {
      res.status(404).json({ error: "Not Found" });
      return;
    }
    if (post.authorId !== req.user!.userId && req.user!.role !== "admin") {
      res.status(403).json({ error: "Forbidden" });
      return;
    }
    const { title, excerpt, content, coverImageUrl, category, tags, status } = req.body;
    const updates: Partial<typeof postsTable.$inferInsert> = { updatedAt: new Date() };
    if (title) updates.title = title;
    if (excerpt !== undefined) updates.excerpt = excerpt;
    if (content) {
      updates.content = content;
      updates.readTimeMinutes = estimateReadTime(content);
    }
    if (coverImageUrl !== undefined) updates.coverImageUrl = coverImageUrl;
    if (category) updates.category = category;
    if (tags !== undefined) updates.tags = tags;
    if (status) {
      updates.status = status;
      if (status === "published" && !post.publishedAt) {
        updates.publishedAt = new Date();
      }
    }
    const [updated] = await db.update(postsTable).set(updates).where(eq(postsTable.id, id)).returning();
    const enriched = await getPostWithAuthor(updated);
    res.json(enriched);
  } catch (err) {
    console.error("Update post error:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

router.delete("/:id", requireAuth, async (req: AuthRequest, res) => {
  try {
    const id = parseInt(req.params.id);
    const [post] = await db.select().from(postsTable).where(eq(postsTable.id, id));
    if (!post) {
      res.status(404).json({ error: "Not Found" });
      return;
    }
    if (post.authorId !== req.user!.userId && req.user!.role !== "admin") {
      res.status(403).json({ error: "Forbidden" });
      return;
    }
    await db.delete(postsTable).where(eq(postsTable.id, id));
    res.json({ message: "Post deleted successfully" });
  } catch (err) {
    console.error("Delete post error:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

export default router;
