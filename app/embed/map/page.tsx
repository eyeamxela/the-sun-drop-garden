import { getTourData } from "@/lib/tour-data";
import { EmbedMapContent } from "./embed-map-content";

export const metadata = {
  title: "The Sundrop Garden - Tour Map",
  description:
    "Interactive tour map for The Sundrop Garden 2026 North American Tour.",
};

export default async function EmbedMapPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const cityParam = typeof params.city === "string" ? params.city : undefined;

  const { dates, attractions } = await getTourData();

  return (
    <EmbedMapContent
      attractions={attractions}
      dates={dates}
      initialCity={cityParam}
    />
  );
}
