import directus from "@/lib/directus";
import { readItems } from "@directus/sdk";
import HeroSection from "./components/HeroSection";

export default async function Home() {
  const heroResponse = await directus.request(
    readItems("hero", {
      limit: 1,
      fields: ["id", "tagline", "headline", "description", "image"],
    })
  );

  const items = Array.isArray(heroResponse) ? heroResponse : heroResponse?.data ?? [];

  if (!items || items.length === 0) {
    return <main> No hero data</main>;
  }

  const hero = items[0];

  return (
    <main>
      <HeroSection data={hero} />
    </main>
  );
}