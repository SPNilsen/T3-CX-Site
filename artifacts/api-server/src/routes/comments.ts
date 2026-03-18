import { Router } from "express";
import { db } from "@workspace/db";
import { commentsTable, usersTable, postsTable } from "@workspace/db";
import { eq, desc } from "drizzle-orm";
import { requireAuth, AuthRequest } from "../lib/auth.js";

const router = Router();

router.get("/", async (req, res) => {
  try {
    const postId = parseInt(String(req.query.postId));
    if (!postId) {
      res.status(400).json({ error: "Bad Request", message: "postId required" });
      return;
    }
    const comments = await db.select().from(commentsTable)
      .where(eq(commentsTable.postId, postId))
      .orderBy(desc(commentsTable.createdAt));

    const enriched = await Promise.all(comments.map(async (comment) => {
      const [author] = await db.select().from(usersTable).where(eq(usersTable.id, comment.userId));
      const { passwordHash: _, ...safeAuthor } = author || { passwordHash: "" };
      return { ...comment, author: author ? safeAuthor : null };
    }));

    res.json(enriched);
  } catch (err) {
    console.error("List comments error:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

router.post("/", requireAuth, async (req: AuthRequest, res) => {
  try {
    const { postId, content } = req.body;
    if (!postId || !content) {
      res.status(400).json({ error: "Bad Request", message: "postId and content required" });
      return;
    }
    const [post] = await db.select().from(postsTable).where(eq(postsTable.id, postId));
    if (!post) {
      res.status(404).json({ error: "Not Found", message: "Post not found" });
      return;
    }
    const [comment] = await db.insert(commentsTable).values({
      postId,
      userId: req.user!.userId,
      content,
    }).returning();
    await db.update(postsTable).set({ commentCount: post.commentCount + 1 }).where(eq(postsTable.id, postId));
    const [author] = await db.select().from(usersTable).where(eq(usersTable.id, req.user!.userId));
    const { passwordHash: _, ...safeAuthor } = author;
    res.status(201).json({ ...comment, author: safeAuthor });
  } catch (err) {
    console.error("Create comment error:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

export default router;
