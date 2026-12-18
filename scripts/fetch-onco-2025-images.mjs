/**
 * Downloads the ONCO 2025 Media gallery images from the reference site
 * (events.psco.com.pk/onco-2025-media) into public/images/onco-2025 and
 * generates src/data/onco2025Media.ts with src/width/height/alt entries.
 *
 * Run with: node scripts/fetch-onco-2025-images.mjs
 */
import fs from "node:fs/promises";
import path from "node:path";

const PAGE_URL = "https://events.psco.com.pk/onco-2025-media/";
const API_URL = "https://events.psco.com.pk/wp-json/wp/v2/media";
const OUT_DIR = path.join(process.cwd(), "public", "images", "onco-2025");
const DATA_FILE = path.join(process.cwd(), "src", "data", "onco2025Media.ts");
const CONCURRENCY = 6;

async function fetchWithRetry(url, attempts = 4) {
  let lastError;
  for (let i = 0; i < attempts; i += 1) {
    try {
      const response = await fetch(url, {
        headers: { "user-agent": "PSCO-Website/1.0 (image-migration)" },
      });
      if (!response.ok) throw new Error(`${response.status} ${response.statusText}`);
      return response;
    } catch (error) {
      lastError = error;
      await new Promise((resolve) => setTimeout(resolve, 800 * (i + 1)));
    }
  }
  throw lastError;
}

function basenameNoSize(url) {
  const file = url.split("/").pop();
  // Strip WP size suffixes like -1024x683 or the elementor thumb hash suffix.
  return file.replace(/-\d+x\d+(?=\.\w+$)/, "").replace(/-r[a-z0-9]{20,}(?=\.\w+$)/i, "");
}

/** Normalizes slide names: strips "-150x150"-style size suffixes and "(1)" copy markers. */
function normalizeName(raw) {
  return raw
    .replace(/-\d+x\d+/g, "")
    .replace(/\s*\(\d+\)/g, "")
    .trim();
}

async function extractSlideNames() {
  const html = await (await fetchWithRetry(PAGE_URL)).text();
  const slideRe = /swiper-slide-image" src="([^"]+)" alt="([^"]*)"/g;
  const names = [];
  const seen = new Set();
  for (const match of html.matchAll(slideRe)) {
    const name = normalizeName(match[2] || "") || normalizeName(basenameNoSize(match[1]).replace(/\.\w+$/, ""));
    if (!name || seen.has(name)) continue;
    seen.add(name);
    names.push(name);
  }
  return names;
}

function pickMediaItem(items, name) {
  const wanted = `${name}.jpg`.toLowerCase();
  const candidates = items.filter(
    (item) =>
      item.source_url.split("/").pop().toLowerCase() === wanted ||
      basenameNoSize(item.source_url).toLowerCase() === wanted ||
      basenameNoSize(item.source_url).toLowerCase().startsWith(name.toLowerCase())
  );
  // Prefer attachments that have a real large rendition over thumbnail-only copies.
  const withLarge = candidates.filter((item) => (item.media_details?.sizes?.large?.width ?? 0) >= 700);
  return withLarge[0] ?? candidates.find((item) => (item.media_details?.width ?? 0) >= 700) ?? candidates[0];
}

async function resolveMedia(name) {
  const response = await fetchWithRetry(`${API_URL}?search=${encodeURIComponent(name)}&per_page=10`);
  const items = await response.json();
  const item = pickMediaItem(items, name);
  if (!item) return null;
  const sizes = item.media_details?.sizes ?? {};
  const chosen = sizes.large ?? sizes.medium_large ?? { source_url: item.source_url, ...item.media_details };
  return {
    url: chosen.source_url,
    width: chosen.width ?? item.media_details?.width,
    height: chosen.height ?? item.media_details?.height,
  };
}

async function mapWithConcurrency(items, limit, worker) {
  const results = new Array(items.length);
  let cursor = 0;
  const runners = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (cursor < items.length) {
      const index = cursor;
      cursor += 1;
      results[index] = await worker(items[index], index);
    }
  });
  await Promise.all(runners);
  return results;
}

async function main() {
  await fs.rm(OUT_DIR, { recursive: true, force: true });
  await fs.mkdir(OUT_DIR, { recursive: true });
  const names = await extractSlideNames();
  console.log(`Found ${names.length} gallery images on the reference page.`);

  const resolved = await mapWithConcurrency(names, CONCURRENCY, async (name, index) => {
    try {
      const media = await resolveMedia(name);
      if (!media) {
        console.warn(`[${index + 1}/${names.length}] unresolved: ${name}`);
        return null;
      }
      const fileName = `onco-2025-${String(index + 1).padStart(3, "0")}.jpg`;
      const filePath = path.join(OUT_DIR, fileName);
      const image = await fetchWithRetry(media.url);
      await fs.writeFile(filePath, Buffer.from(await image.arrayBuffer()));
      console.log(`[${index + 1}/${names.length}] saved ${fileName} (${media.width}x${media.height})`);
      return {
        src: `/images/onco-2025/${fileName}`,
        width: media.width,
        height: media.height,
        alt: `ONCO 2025 – ${name}`,
      };
    } catch (error) {
      console.warn(`[${index + 1}/${names.length}] failed: ${name} -> ${error.message}`);
      return null;
    }
  });

  const entries = resolved.filter(Boolean);
  const ts = `// Auto-generated by scripts/fetch-onco-2025-images.mjs
// Photos from ONCO 2025 (26th Annual Cancer Congress) hosted by PSCO.

export type Onco2025MediaImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

export const onco2025MediaImages: Onco2025MediaImage[] = ${JSON.stringify(entries, null, 2)};
`;
  await fs.writeFile(DATA_FILE, ts, "utf8");
  console.log(`Saved ${entries.length}/${names.length} images and wrote ${DATA_FILE}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
