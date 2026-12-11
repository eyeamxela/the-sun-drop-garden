/** An unconfigured backend is an archive, never a pretend live connection. */
export const VIEW_ONLY =
  process.env.NEXT_PUBLIC_VIEW_ONLY === "true" ||
  !process.env.NEXT_PUBLIC_CONVEX_URL;
