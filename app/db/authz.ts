import {eq} from "drizzle-orm";
import {usersSync} from "drizzle-orm/neon"
import db from "@/app/db/index";
import {articles} from "@/app/db/schema";

export async function authorizeUserToEditArticle(
  userId: string,
  articleId: number
) {

const response = await db.select({
    authorId: articles.authorId
})
.from(articles)
.where(eq(articles.id, articleId));

  if (!response.length) {
    return false; // Article not found
  }

  return response[0].authorId === userId;
}