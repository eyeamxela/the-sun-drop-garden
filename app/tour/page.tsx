import { Navigation } from "@/components/navigation";
import { getTourData } from "@/lib/tour-data";
import { VIEW_ONLY } from "@/lib/view-only";
import { TourContent } from "./tour-content";

export default async function TourPage() {
  const { dates, attractions } = await getTourData();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <main className="mx-auto flex min-h-[calc(100vh-2rem)] w-full animate-fade-in flex-col px-6 pt-24 md:px-12">
        {VIEW_ONLY && (
          <p className="mb-4 text-foreground/60 text-sm">
            Tour archive · February 2026 · View only. Locations are from the
            original site; availability is not verified.
          </p>
        )}
        <TourContent attractions={attractions} dates={dates} />
        <h2 className="mt-6 border-primary/20 border-b font-serif text-2xl text-foreground md:text-3xl lg:text-4xl">
          2026 North American Tour
        </h2>
      </main>
    </div>
  );
}
