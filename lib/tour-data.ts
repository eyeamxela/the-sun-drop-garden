import { fetchQuery } from "convex/nextjs";
import { api } from "@/convex/_generated/api";
import archive from "@/data/view-only-map.json";
import type { Attraction, AttractionCategory, TourDate } from "@/lib/types";
import { VIEW_ONLY } from "@/lib/view-only";

export async function getTourData(): Promise<{
  dates: TourDate[];
  attractions: Attraction[];
}> {
  if (VIEW_ONLY) {
    return {
      dates: archive.dates,
      attractions: archive.attractions.map((place) => ({
        ...place,
        category: place.category as AttractionCategory,
      })),
    };
  }
  const [dates, places] = await Promise.all([
    fetchQuery(api.tourDates.list),
    fetchQuery(api.attractions.list),
  ]);
  return {
    dates,
    attractions: places.map((place) => ({
      ...place,
      category: place.category as AttractionCategory,
    })),
  };
}
