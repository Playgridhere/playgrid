// Build transparent brand assets from the white-on-black PlayGrid logo.
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const ROOT = "/Users/dissu/Documents/PP/PlayGrid/playgrid-landing";
const SRC = "/Users/dissu/Downloads/Play Grid White Logo.png"; // white logo, black bg, 5500²
const BRAND = path.join(ROOT, "public/brand");
await mkdir(BRAND, { recursive: true });

// luminance -> alpha, paint RGB white => white logo on transparent
const lum = await sharp(SRC).greyscale().toColourspace("b-w").raw().toBuffer({ resolveWithObject: true });
const { width: W, height: H } = lum.info;
const rgba = Buffer.alloc(W * H * 4);
for (let i = 0; i < W * H; i++) {
  rgba[i * 4] = 255;
  rgba[i * 4 + 1] = 255;
  rgba[i * 4 + 2] = 255;
  rgba[i * 4 + 3] = lum.data[i];
}

// full lockup (mark + PLAY GRID)
const lockup = await sharp(rgba, { raw: { width: W, height: H, channels: 4 } })
  .trim({ threshold: 12 })
  .png()
  .toBuffer();
const lm = await sharp(lockup).metadata();
console.log(`lockup: ${lm.width}x${lm.height} (ratio ${(lm.width / lm.height).toFixed(3)})`);
await sharp(lockup).resize({ width: 1600 }).png({ compressionLevel: 9 }).toFile(path.join(BRAND, "playgrid-lockup.png"));

// mark only — crop the left ~46% (hexagon), then trim
const mark = await sharp(lockup)
  .extract({ left: 0, top: 0, width: Math.round(lm.width * 0.53), height: lm.height })
  .trim({ threshold: 12 })
  .png()
  .toBuffer();
const mm = await sharp(mark).metadata();
console.log(`mark:   ${mm.width}x${mm.height} (ratio ${(mm.width / mm.height).toFixed(3)})`);
await sharp(mark).resize({ width: 512 }).png().toFile(path.join(BRAND, "playgrid-mark.png"));

// favicon — white mark on a dark rounded square (visible on any tab color)
const FAV = 512;
const inner = await sharp(mark).resize({ width: 340, height: 340, fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
const roundMask = Buffer.from(`<svg width="${FAV}" height="${FAV}"><rect width="${FAV}" height="${FAV}" rx="112" ry="112"/></svg>`);
const bg = await sharp({ create: { width: FAV, height: FAV, channels: 4, background: { r: 0x12, g: 0x12, b: 0x14, alpha: 1 } } })
  .composite([{ input: roundMask, blend: "dest-in" }])
  .png()
  .toBuffer();
await sharp(bg).composite([{ input: inner, gravity: "center" }]).png().toFile(path.join(ROOT, "app/icon.png"));

console.log("done");
