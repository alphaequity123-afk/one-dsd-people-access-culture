// Patches the compiled One DSD welcome video player inside the built app:
// play at 2 s with the title card still fully visible, never fade the card to black,
// and remove the card only once the first video frame is drawn (existing onPlaying handler).
// The patched chunk gets a new file name so browsers holding the old cached copy load the new one.
import fs from "node:fs";
import path from "node:path";

const OLD = 't.current.push(window.setTimeout(()=>h(!0),2e3)),t.current.push(window.setTimeout(()=>{e.current?.play().catch(()=>{l(!1),h(!1)})},2400))';
const NEW = 'e.current&&(e.current.preload="auto"),t.current.push(window.setTimeout(()=>{e.current?.play().catch(()=>{l(!1),h(!1)})},2e3))';
// Backup for hidden or background tabs, where no frame callback fires: clear the card 500 ms after playback starts.
const OLD2 = '"function"==typeof n.requestVideoFrameCallback?n.requestVideoFrameCallback(o):window.requestAnimationFrame(o)';
const NEW2 = '(window.setTimeout(o,500),"function"==typeof n.requestVideoFrameCallback?n.requestVideoFrameCallback(o):window.requestAnimationFrame(o))';
const roots =["/app/.next", "/app/.next/standalone/.next"].filter(p => fs.existsSync(p));

const walk = dir => fs.readdirSync(dir, { withFileTypes: true }).flatMap(d => {
  const p = path.join(dir, d.name);
  if (d.isDirectory()) return d.name === "cache" ? [] : walk(p);
  return [p];
});
const files = [...new Set(roots.flatMap(walk))];

const renames = new Map();
for (const f of files.filter(f => f.endsWith(".js"))) {
  const src = fs.readFileSync(f, "utf8");
  if (!src.includes(OLD) || !src.includes(OLD2)) continue;
  const base = path.basename(f, ".js");
  const nb = base + "w2";
  fs.writeFileSync(path.join(path.dirname(f), nb + ".js"), src.split(OLD).join(NEW).split(OLD2).join(NEW2));
  renames.set(base + ".js", nb + ".js");
  console.log("patched", f, "->", nb + ".js");
}
if (renames.size === 0) { console.error("Player code not found; nothing patched."); process.exit(1); }

const TEXT = /\.(js|json|html|rsc|txt|css|map|meta|body)$/;
let refs = 0;
for (const f of files.filter(f => TEXT.test(f) && !f.endsWith("w2.js"))) {
  let s = fs.readFileSync(f, "utf8"); let changed = false;
  for (const [a, b] of renames) if (s.includes(a)) { s = s.split(a).join(b); changed = true; }
  if (changed) { fs.writeFileSync(f, s); refs++; }
}
console.log("files updated with the new chunk name:", refs);
if (refs === 0) { console.error("No references updated; stopping."); process.exit(1); }
