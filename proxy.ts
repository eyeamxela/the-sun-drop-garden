import { NextResponse } from "next/server";
import { VIEW_ONLY } from "@/lib/view-only";

export function proxy() {
  if (VIEW_ONLY) {
    return NextResponse.json(
      { error: "APIs are unavailable in this view-only archive." },
      { status: 404 }
    );
  }
  return NextResponse.next();
}

export const config = { matcher: "/api/:path*" };
