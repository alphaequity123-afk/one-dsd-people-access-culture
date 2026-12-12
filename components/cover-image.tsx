"use client";

import Image, { type ImageProps } from "next/image";
import { cover4k } from "@/lib/content/covers-4k";

// The current covers are about 1264 pixels wide. Wider requests use the 4K copy.
const CURRENT_WIDTH = 1264;

/**
 * A course cover. The browser keeps the current file for cards and small
 * screens, and uses the 4K copy only when the space needs more pixels.
 * Other images are shown exactly as before.
 */
export function CoverImage({ src, alt, ...props }: Omit<ImageProps, "loader" | "unoptimized"> & { src: string }) {
  const large = cover4k(src);
  if (!large) return <Image src={src} alt={alt} {...props} unoptimized />;
  return (
    <Image
      src={src}
      alt={alt}
      {...props}
      loader={({ width }) => (width > CURRENT_WIDTH ? large : src)}
    />
  );
}
