// Builds the group pictures of the demo 2 slider: several catalogue photos, their white background removed, arranged in one image.
// Run from the project folder:  node tools/make-slide-groups.mjs
import fs from "node:fs";
import sharp from "sharp";

const photo = (id, n) => "public" + decodeURIComponent(JSON.parse(fs.readFileSync(`src/data/pview/${id}.json`, "utf8")).images[n].src);

// Makes the white that is connected to the border transparent. White parts inside a product stay, because the fill cannot reach them.
async function cutOut(file, white) {
  const { data, info } = await sharp(file).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  const light = (i) => Math.min(data[i * 4], data[i * 4 + 1], data[i * 4 + 2]) >= white;
  const gone = new Uint8Array(w * h);
  const queue = [];
  const take = (i) => {
    if (!gone[i] && light(i)) {
      gone[i] = 1;
      queue.push(i);
    }
  };
  for (let x = 0; x < w; x++) [x, (h - 1) * w + x].forEach(take);
  for (let y = 0; y < h; y++) [y * w, y * w + w - 1].forEach(take);
  while (queue.length) {
    const i = queue.pop();
    const x = i % w;
    if (x > 0) take(i - 1);
    if (x < w - 1) take(i + 1);
    if (i >= w) take(i - w);
    if (i < w * (h - 1)) take(i + w);
  }
  for (let i = 0; i < w * h; i++) {
    if (gone[i]) data[i * 4 + 3] = 0;
    else {
      // the outline pixels are half transparent, so that no white fringe shows on a dark background
      const x = i % w;
      const edge = (x > 0 && gone[i - 1]) || (x < w - 1 && gone[i + 1]) || (i >= w && gone[i - w]) || (i < w * (h - 1) && gone[i + w]);
      if (edge) data[i * 4 + 3] = 150;
    }
  }
  return sharp(data, { raw: info }).trim({ threshold: 1 }).png().toBuffer();
}

// Each part: the photo, the width it gets, its horizontal centre and the line it stands on. Parts listed first are further back.
// Widths stay at or below the size of the cut out photo, so nothing is enlarged and blurred.
async function group(name, canvas, parts) {
  const layers = [];
  for (const p of parts) {
    const cut = await cutOut(p.file, p.white ?? 247);
    const { data, info } = await sharp(cut).resize({ width: p.width, withoutEnlargement: true }).png().toBuffer({ resolveWithObject: true });
    const left = Math.round(p.x - info.width / 2);
    const top = Math.round(p.bottom - info.height);
    if (left < 0 || top < 0 || left + info.width > canvas.width || p.bottom + 30 > canvas.height) throw new Error(`${name}: ${p.file} leaves the canvas`);
    const sw = info.width;
    const shadow = Buffer.from(
      `<svg xmlns="http://www.w3.org/2000/svg" width="${sw}" height="60"><defs><radialGradient id="g"><stop offset="0" stop-color="#001a2e" stop-opacity="0.42"/><stop offset="1" stop-color="#001a2e" stop-opacity="0"/></radialGradient></defs><ellipse cx="${sw / 2}" cy="30" rx="${sw / 2}" ry="26" fill="url(#g)"/></svg>`,
    );
    layers.push({ input: shadow, left, top: p.bottom - 34 }, { input: data, left, top });
    console.log(`${name}: ${info.width}x${info.height}`);
  }
  const out = `public/image/slider-dcore/${name}.webp`;
  await sharp({ create: { ...canvas, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
    .composite(layers)
    .webp({ quality: 92, alphaQuality: 100 })
    .toFile(out);
  console.log("saved", out);
}

// Cisco switches: three rows, from the back to the front
await group("group-switches", { width: 760, height: 560 }, [
  { file: photo(478, 0), width: 480, x: 380, bottom: 255 },
  { file: photo(772, 0), width: 440, x: 268, bottom: 395, white: 252 },
  { file: photo(459, 0), width: 440, x: 492, bottom: 525, white: 252 },
]);

// fibre tools: OTDR at the back, splicing machine and power meter in front
await group("group-fiber", { width: 760, height: 600 }, [
  { file: photo(432, 0), width: 440, x: 420, bottom: 330 },
  { file: photo(109, 0), width: 360, x: 225, bottom: 565 },
  { file: photo(166, 2), width: 200, x: 565, bottom: 550 },
]);

// power stations: the largest at the back
await group("group-power", { width: 760, height: 560 }, [
  { file: photo(550, 1), width: 400, x: 390, bottom: 345 },
  { file: photo(761, 0), width: 270, x: 190, bottom: 525 },
  { file: photo(548, 1), width: 330, x: 545, bottom: 520 },
]);
