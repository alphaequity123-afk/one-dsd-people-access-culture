import { COMMUNITIES } from "@/lib/community-heroes/prompts";
import { openStoredFile, readAloudMediaRoot } from "@/lib/storage/public-media-store";

export const runtime = "nodejs";
type Context = { params: Promise<{ file: string }> };

/** Serves a community hero WebP from the public media store (volume or bucket). Masters are never served. */
export async function GET(_request: Request, { params }: Context) {
  const { file } = await params;
  const slug = file.endsWith(".webp") ? file.slice(0, -5) : "";
  const missing = () => new Response(null, { status: 404, headers: { "Cache-Control": "no-store" } });
  if (!COMMUNITIES.some(([s]) => s === slug)) return missing();
  const stored = await openStoredFile(readAloudMediaRoot(), ["communities", "heroes", `${slug}.webp`]);
  if (!stored) return missing();
  try {
    const bytes = await stored.bytes();
    return new Response(new Uint8Array(bytes), { headers: { "Content-Type": "image/webp", "Content-Length": String(bytes.length), "Cache-Control": "public, max-age=3600", "X-Content-Type-Options": "nosniff" } });
  } finally { await stored.close(); }
}
