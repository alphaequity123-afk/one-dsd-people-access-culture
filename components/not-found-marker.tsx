"use client";
import { useLayoutEffect } from "react";
import { usePathname } from "next/navigation";
import { markNotFoundPage } from "@/lib/client/not-found-page";

/** Shown by app/not-found.tsx. Renders nothing; see lib/client/not-found-page.ts. */
export function NotFoundMarker() {
  const path = usePathname() ?? "/";
  // A layout effect runs before the other controls' own effects, so none of them starts a request first.
  useLayoutEffect(() => markNotFoundPage(path), [path]);
  return null;
}
