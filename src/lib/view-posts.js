import { promises as fs } from "fs";
import path from "path";

const CONTENTS_DIR = path.join(process.cwd(), "src/contents");
const PUBLIC_DIR = path.join(process.cwd(), "public");

/**
 * Reads raw MDX source for a view slug.
 * @param {string} viewSlug
 * @returns {Promise<string>}
 */
export async function readViewPostSource(viewSlug) {
  const filePath = path.join(CONTENTS_DIR, `${viewSlug}.mdx`);
  return fs.readFile(filePath, "utf-8");
}

/**
 * Parses simple key-value YAML frontmatter without invoking the full MDX compiler.
 * @param {string} source
 * @returns {{ title?: string, description?: string, date?: string, publishedAt?: string, image?: string, cover?: string }}
 */
export function parseViewFrontmatter(source) {
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return {};

  const data = {};
  for (const line of match[1].split(/\r?\n/)) {
    const kv = line.match(/^([a-zA-Z0-9_]+):\s*(.+)$/);
    if (!kv) continue;
    const key = kv[1];
    let value = kv[2].trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    data[key] = value;
  }
  return data;
}

/**
 * Resolves the cover image path for a view post from frontmatter or the first MDX <Image />.
 * @param {string} source
 * @param {Record<string, any>} frontmatter
 * @returns {string | null}
 */
export function resolveViewCoverImage(source, frontmatter = {}) {
  if (frontmatter.image) return frontmatter.image;
  if (frontmatter.cover) return frontmatter.cover;

  const imgMatch = source.match(/<Image[\s\S]*?src=["']([^"']+)["']/);
  return imgMatch ? imgMatch[1] : null;
}

/**
 * Loads a local public image as a base64 data URI for ImageResponse.
 * @param {string | null} imagePath
 * @returns {Promise<string | null>}
 */
export async function loadPublicImageAsDataUri(imagePath) {
  if (!imagePath || !imagePath.startsWith("/")) return null;

  try {
    const fullPath = path.join(PUBLIC_DIR, imagePath.replace(/^\/+/, ""));
    const buffer = await fs.readFile(fullPath);
    const ext = path.extname(fullPath).toLowerCase();
    const mime =
      ext === ".jpg" || ext === ".jpeg"
        ? "image/jpeg"
        : ext === ".webp"
          ? "image/webp"
          : "image/png";
    return `data:${mime};base64,${buffer.toString("base64")}`;
  } catch {
    return null;
  }
}
