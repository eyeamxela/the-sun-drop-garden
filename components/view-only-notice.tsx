import Link from "next/link";
import { Navigation } from "@/components/navigation";

export function ViewOnlyNotice({ title }: { title: string }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <main className="mx-auto max-w-xl px-6 pt-32 pb-16">
        <h1 className="mb-6 font-serif text-3xl">{title}</h1>
        <p className="mb-6 text-foreground/70">
          This is a view-only archive of The Sundrop Garden. Forms, live posts
          and account tools are not connected in this version.
        </p>
        <Link
          className="text-primary underline underline-offset-4"
          href="/tour"
        >
          Explore the tour map
        </Link>
      </main>
    </div>
  );
}
