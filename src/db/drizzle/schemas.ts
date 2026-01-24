import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";
import { Infer } from "next/dist/compiled/superstruct";

export const postsTable = sqliteTable("posts", {
  id: text("id").primaryKey(),
  title: text("title").notNull(),
  slug: text("slug").notNull().unique(),
  content: text("content").notNull(),
  excerpt: text("excerpt").notNull(),
  author: text("author").notNull(),
  coverImageUrl: text("cover_image_url").notNull(),
  published: integer("published", { mode: "boolean" }).notNull(),
  createdAt: text("created_at").notNull(),
  updatedAt: text("updated_at").notNull(),
});

export type PostsTableSelectMode = Infer<typeof postsTable>;
export type PostsTableInsertMode = Infer<typeof postsTable>;
