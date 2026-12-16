// TEMPORARY: generates community hero images inside the running app (which holds the Gemini and bucket
// credentials). Protected by a token whose SHA-256 is below; removed once the images are generated.
import { createHash, timingSafeEqual } from "node:crypto";
import sharp from "sharp";
import { COMMUNITIES, buildPrompt } from "@/lib/community-heroes/prompts";
import { readAloudMediaRoot, writeStoredFile } from "@/lib/storage/public-media-store";

export const runtime = "nodejs";
export const maxDuration = 300;
export const dynamic = "force-dynamic";

const TOKEN_SHA256 = "49cf9d666d3f1d3d1a60e4fcef9bb87d9d4a7fc234fa011e27fbaeaf1af3f3e4";
const MODEL = "gemini-3-pro-image";
const notFound = () => new Response(null, { status: 404, headers: { "Cache-Control": "no-store" } });
const json = (body: unknown, status = 200) => Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

function authorized(request: Request) {
  const given = request.headers.get("x-hero-token");
  if (!given) return false;
  const a = createHash("sha256").update(given).digest();
  const b = Buffer.from(TOKEN_SHA256, "hex");
  return timingSafeEqual(a, b);
}

export async function POST(request: Request) {
  if (!authorized(request)) return notFound();
  const url = new URL(request.url);
  if (url.searchParams.get("action") === "models") {
    const listed = await fetch("https://generativelanguage.googleapis.com/v1beta/models?pageSize=200", { headers: { "x-goog-api-key": process.env.GEMINI_API_KEY ?? "" } }).catch(() => null);
    const body = listed ? await listed.json().catch(() => null) as { models?: { name: string; supportedGenerationMethods?: string[] }[] } | null : null;
    return json({ status: listed?.status, models: (body?.models ?? []).filter(m => /image|imagen/i.test(m.name)).map(m => [m.name, m.supportedGenerationMethods]) });
  }
  const requested = url.searchParams.get("model");
  const model = requested && /^gemini-[a-z0-9.-]+$/.test(requested) ? requested : MODEL;
  const slug = url.searchParams.get("slug") ?? "";
  const attempt = Number(url.searchParams.get("attempt") ?? "1");
  if (!COMMUNITIES.some(([s]) => s === slug)) return json({ error: "unknown slug" }, 400);
  const key = process.env.GEMINI_API_KEY;
  const root = readAloudMediaRoot();
  if (!key || !root) return json({ error: "generator not configured" }, 503);

  const upstream = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
    method: "POST",
    headers: { "content-type": "application/json", "x-goog-api-key": key },
    body: JSON.stringify({
      contents: [{ parts: [{ text: buildPrompt(slug) }] }],
      generationConfig: { responseModalities: ["IMAGE"], imageConfig: { aspectRatio: "16:9", imageSize: "4K" } },
    }),
    signal: AbortSignal.timeout(270_000),
  }).catch(() => null);
  if (!upstream) return json({ error: "upstream unreachable", slug, attempt }, 502);
  if (!upstream.ok) {
    const detail = (await upstream.text()).slice(0, 1500).split(key).join("[redacted]");
    return json({ error: "upstream error", status: upstream.status, detail, slug, attempt }, 502);
  }
  const data = await upstream.json() as { candidates?: { content?: { parts?: { inlineData?: { data?: string } }[] } }[] };
  const b64 = data.candidates?.[0]?.content?.parts?.find(p => p.inlineData?.data)?.inlineData?.data;
  if (!b64) return json({ error: "no image returned", slug, attempt }, 502);

  const source = Buffer.from(b64, "base64");
  const master = await sharp(source).png().toBuffer();
  const masterMeta = await sharp(master).metadata();
  const web = await sharp(source).resize({ width: 3840 }).webp({ quality: 82 }).toBuffer();
  const webMeta = await sharp(web).metadata();
  const okMaster = await writeStoredFile(root, ["communities", "heroes", `${slug}-master.png`], master, true);
  const okWeb = await writeStoredFile(root, ["communities", "heroes", `${slug}.webp`], web, true);
  if (!okMaster || !okWeb) return json({ error: "storage write failed", slug, attempt }, 500);
  return json({ slug, attempt, url: `/media/community-heroes/${slug}.webp`, width: webMeta.width, height: webMeta.height, masterWidth: masterMeta.width, masterHeight: masterMeta.height, webBytes: web.length });
}
