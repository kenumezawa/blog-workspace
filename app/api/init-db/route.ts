import { neon } from "@neondatabase/serverless";

export const dynamic = "force-dynamic";

const seed: { title: string; status: string; pv: number }[] = [
  { title: "神武天皇は実在したのか", status: "active", pv: 1240 },
  { title: "我輩は日本人である", status: "published", pv: 3580 },
  { title: "欠史八代という名の沈黙", status: "draft", pv: 0 },
  { title: "出雲はなぜ国を譲ったか", status: "idea", pv: 0 },
];

export async function GET() {
  const sql = neon(process.env.DATABASE_URL!);

  await sql`
    CREATE TABLE IF NOT EXISTS articles (
      id SERIAL PRIMARY KEY,
      title TEXT NOT NULL,
      pv INTEGER NOT NULL DEFAULT 0,
      status TEXT NOT NULL
    )
  `;

  const [{ count }] = await sql`SELECT COUNT(*)::int AS count FROM articles`;

  let seeded = false;
  if (count === 0) {
    for (const a of seed) {
      await sql`
        INSERT INTO articles (title, status, pv)
        VALUES (${a.title}, ${a.status}, ${a.pv})
      `;
    }
    seeded = true;
  }

  return Response.json({
    ok: true,
    seeded,
    rowsBefore: count,
  });
}
