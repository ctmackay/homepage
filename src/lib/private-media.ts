import "server-only";

import fs from "node:fs/promises";
import path from "node:path";

const imageExtensions = new Set([".jpg", ".jpeg", ".png", ".webp", ".gif"]);

export function getPrivateMediaRoot() {
  return path.resolve(process.env.PRIVATE_MEDIA_ROOT || path.join(process.cwd(), "private/family"));
}

export function resolvePrivateMediaPath(parts: string[]) {
  const root = getPrivateMediaRoot();
  const resolved = path.resolve(root, ...parts);

  if (!resolved.startsWith(root + path.sep)) {
    return null;
  }

  return resolved;
}

export async function listZeakPhotos() {
  const directory = resolvePrivateMediaPath(["zeak"]);
  if (!directory) {
    return [];
  }

  try {
    const entries = await fs.readdir(directory, { withFileTypes: true });
    return entries
      .filter((entry) => entry.isFile() && imageExtensions.has(path.extname(entry.name).toLowerCase()))
      .map((entry) => ({
        name: entry.name,
        url: `/api/private/photos/zeak/${encodeURIComponent(entry.name)}`
      }))
      .sort((a, b) => a.name.localeCompare(b.name));
  } catch {
    return [];
  }
}
