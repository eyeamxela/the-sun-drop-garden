"use client";

import { ConvexProvider, ConvexReactClient } from "convex/react";
import type { ReactNode } from "react";
import { VIEW_ONLY } from "@/lib/view-only";

const convex = VIEW_ONLY
  ? null
  : new ConvexReactClient(process.env.NEXT_PUBLIC_CONVEX_URL as string);

export function ConvexClientProvider({ children }: { children: ReactNode }) {
  if (!convex) {
    return children;
  }
  return <ConvexProvider client={convex}>{children}</ConvexProvider>;
}
