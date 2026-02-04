
import {pgTable, serial, varchar, text, timestamp, boolean, integer} from "drizzle-orm/pg-core";
import {usersSync} from "drizzle-orm/neon"
import test from "node:test";


export const articles = pgTable("articles", {
  id: serial("id").primaryKey(),
  title: varchar("title", {length: 255}).notNull(),
  slug: text("slug").notNull().unique(),
  imageUrl: text("image_url"),
  count: integer("count").default(0).notNull(),
  authorId: text("author_id")
    .notNull()
    .references(() => usersSync.id),
  content: text("content").notNull(),
  createdAt: timestamp("created_at", {mode: "string"}).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", {mode: "string"}).defaultNow().notNull(),
});

const schema= {
  articles
}

export default schema

export type Article = typeof articles.$inferSelect;
export type NewArticle = typeof articles.$inferInsert;