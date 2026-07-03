import { getArticles } from "@/lib/db";
import { HomeClient } from "./home-client";

export const dynamic = "force-dynamic";

export default async function Home() {
  const articles = await getArticles();

  return <HomeClient articles={articles} />;
}
