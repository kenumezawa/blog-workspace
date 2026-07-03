"use server";

import { revalidatePath } from "next/cache";

import { sql, type ArticleStatus } from "@/lib/db";

const VALID_STATUSES: readonly ArticleStatus[] = [
  "idea",
  "draft",
  "active",
  "published",
];

export async function updateArticleStatus(id: number, status: ArticleStatus) {
  if (!VALID_STATUSES.includes(status)) {
    throw new Error(`invalid status: ${status}`);
  }

  await sql`
    UPDATE articles
    SET status = ${status}
    WHERE id = ${id}
  `;

  revalidatePath("/");
}
