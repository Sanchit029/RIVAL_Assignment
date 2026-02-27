-- DropIndex
DROP INDEX "Comment_blogId_idx";

-- DropIndex
DROP INDEX "Comment_createdAt_idx";

-- CreateIndex
CREATE INDEX "Comment_blogId_createdAt_idx" ON "Comment"("blogId", "createdAt");
