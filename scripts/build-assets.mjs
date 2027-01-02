// Regenerates images and icons. Source screenshots are read from the two project
// repositories next to this folder and are never modified.
// Usage: npm run assets
import sharp from "sharp";
import { mkdir, readFile, writeFile, access } from "node:fs/promises";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const projects = path.resolve(root, "..");
const out = path.join(root, "public/images/projects");
await mkdir(out, { recursive: true });

// Screenshots: [source, name, crop?, widths]
const shots = [
  ["VANTAGE/dashboard/preview.png", "vantage-overview", { left: 0, top: 0, width: 1440, height: 900 }, [1440, 800]],
  ["VANTAGE/docs/screenshots/ev-18-web-server-shell-alert.png", "vantage-alert", { left: 1806, top: 222, width: 580, height: 1212 }, [580]],
  ["Overwatch/docs/images/theme-midnight.png", "overwatch-dashboard", null, [1600, 800]],
  ["Overwatch/docs/images/finding-details.png", "overwatch-finding", { left: 341, top: 57, width: 918, height: 812 }, [918]],
];
await Promise.all(shots.flatMap(([source, name, crop, widths]) => widths.map(async (width) => {
  let image = sharp(path.join(projects, source));
  if (crop) image = image.extract(crop);
  const info = await image.resize({ width, withoutEnlargement: true }).webp({ quality: 82 }).toFile(path.join(out, `${name}-${width}.webp`));
  console.log(name, info.width, info.height, `${Math.round(info.size / 1024)} KB`);
})));

// Certification badges (only when the downloaded originals are present).
const badges = path.join(root, "public/images/badges");
for (const [source, name] of [["network-plus.src", "network-plus"], ["tech-plus.src", "tech-plus"], ["itil.src", "itil"], ["python.png", "python"]]) {
  try { await access(path.join(badges, source)); } catch { continue; }
  await sharp(path.join(badges, source)).resize({ width: 224 }).webp({ quality: 88 }).toFile(path.join(badges, `${name}.webp`));
}

// Brand character, pixel art with a transparent background. Each file in scripts/brand is drawn
// for its own size, so it is only ever enlarged by whole numbers and never smoothed.
// "mascot" is the close crop for tab and app icons, "mark" the whole figure beside the name.
const art = (size, kind = "mascot") => path.join(root, `scripts/brand/${kind}-${size}.png`);
const enlarge = (size, times, kind) => sharp(art(size, kind)).resize(size * times, size * times, { kernel: "nearest" }).png().toBuffer();
await mkdir(path.join(root, "public/brand"), { recursive: true });
for (const [size, times] of [[43, 1], [64, 1], [86, 1], [64, 2], [43, 3], [64, 3]]) await writeFile(path.join(root, `public/brand/mark-${size * times}.png`), await enlarge(size, times, "mark"));
await writeFile(path.join(root, "public/icon-192.png"), await enlarge(64, 3));
await writeFile(path.join(root, "public/icon-512.png"), await enlarge(64, 8));

// iOS ignores transparency, so the touch icon sits on the site's canvas colour.
await sharp({ create: { width: 180, height: 180, channels: 4, background: "#080c14" } })
  .composite([{ input: await enlarge(64, 2), gravity: "center" }]).png().toFile(path.join(root, "public/apple-touch-icon.png"));

// favicon.ico with one drawing per size, so that no browser has to scale the 16 px one.
const sizes = [16, 32, 64];
const images = await Promise.all(sizes.map((size) => readFile(art(size))));
const header = Buffer.alloc(6 + 16 * sizes.length);
header.writeUInt16LE(1, 2); header.writeUInt16LE(sizes.length, 4);
let offset = header.length;
sizes.forEach((size, i) => {
  const at = 6 + i * 16;
  header.writeUInt8(size, at); header.writeUInt8(size, at + 1);
  header.writeUInt16LE(1, at + 4); header.writeUInt16LE(32, at + 6);
  header.writeUInt32LE(images[i].length, at + 8); header.writeUInt32LE(offset, at + 12);
  offset += images[i].length;
});
await writeFile(path.join(root, "public/favicon.ico"), Buffer.concat([header, ...images]));
console.log("icons done");
