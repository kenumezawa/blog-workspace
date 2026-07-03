import { neon } from "@neondatabase/serverless";

export type ArticleStatus = "idea" | "draft" | "active" | "published";

export type Article = {
  id: number;
  title: string;
  status: ArticleStatus;
  pv: number;
};

export const sql = neon(process.env.DATABASE_URL!);

export async function getArticles(): Promise<Article[]> {
  const rows = await sql`
    SELECT id, title, status, pv
    FROM articles
    ORDER BY id
  `;

  return rows.map((row) => ({
    id: Number(row.id),
    title: String(row.title),
    status: row.status as ArticleStatus,
    pv: Number(row.pv),
  }));
}
