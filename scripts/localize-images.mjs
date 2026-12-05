// Usage: node scripts/localize-images.mjs [--dry]
// Downloads every nextjs.org/_next/image?url=... picture used in the course
// and rewrites the Markdown to point at /course-assets/<course>/<file>.
// It also deletes the decorative nextjs.org logo images (they are not lesson content).
import fs from "node:fs/promises";
import path from "node:path";

const COURSE = "nextjs-app-router";
const DIR = path.join("content", "courses", COURSE);
const OUT = path.join("public", "course-assets", COURSE);
const DRY = process.argv.includes("--dry");
const PATTERN = /https:\/\/nextjs\.org\/_next\/image\?url=([^&)\s]+)[^)\s]*/g;

await fs.mkdir(OUT, { recursive: true });
const seen = new Map(); // original URL -> local file name
const LOGO = /^!\[\]\(https:\/\/nextjs\.org\/_next\/static\/[^)]*\)\r?\n+/gm;
let logos = 0;

for (const file of (await fs.readdir(DIR)).filter((f) => f.endsWith(".md"))) {
  const filePath = path.join(DIR, file);
  let text = await fs.readFile(filePath, "utf8");
  for (const [full, encoded] of [...text.matchAll(PATTERN)]) {
    const original = decodeURIComponent(encoded);
    if (!seen.has(original)) {
      // Name = path inside the blob store, e.g. learn/dark/dashboard.png -> learn-dark-dashboard.png
      const name = new URL(original).pathname.split("/").slice(-3).join("-");
      seen.set(original, name);
      if (!DRY) {
        const res = await fetch(original);
        if (!res.ok) throw new Error(`${res.status} ${original}`);
        await fs.writeFile(path.join(OUT, name), Buffer.from(await res.arrayBuffer()));
      }
    }
    text = text.replaceAll(full, `/course-assets/${COURSE}/${seen.get(original)}`);
  }
  text = text.replace(LOGO, () => (logos++, ""));
  if (!DRY) await fs.writeFile(filePath, text);
}
console.log(`${DRY ? "[dry] " : ""}${seen.size} unique images, ${logos} logo lines removed`);
for (const [url, name] of seen) console.log(`- ${name}  <=  ${url}`);
