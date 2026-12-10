import { existsSync, readFileSync } from "node:fs";

const source = readFileSync("src/data/images.ts", "utf8");
const paths = [...source.matchAll(/path: "([^"]+)"/g)].map((m) => m[1]);
const missing = paths.filter(
  (p) => !["png", "jpg", "jpeg", "webp"].some((ext) => existsSync(`public/images/${p}.${ext}`)),
);

console.log(`${paths.length - missing.length}/${paths.length} images in place`);
for (const p of missing) console.log(`  missing: public/images/${p}.png`);
