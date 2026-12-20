import { stat } from "node:fs/promises";
import path from "node:path";
import {
  APP,
  RELEASES,
  type PlatformKey,
  type ReleaseEntry,
} from "@/config/releases";

export interface ResolvedRelease extends ReleaseEntry {
  platform: PlatformKey;
  downloadHref: string;
  available: boolean;
}

function formatBytes(bytes: number): string {
  if (bytes <= 0) return "0 B";
  const units = ["B", "KB", "MB", "GB"];
  const idx = Math.min(
    Math.floor(Math.log(bytes) / Math.log(1000)),
    units.length - 1
  );
  const value = bytes / Math.pow(1000, idx);
  return `${idx === 0 ? value : value.toFixed(1)} ${units[idx]}`;
}

export function getReleaseFilePath(platform: PlatformKey): string {
  const entry = RELEASES[platform];
  const safeFile = path.basename(entry.file);
  return path.join(process.cwd(), "releases", `v${APP.version}`, safeFile);
}

export async function getResolvedReleases(): Promise<ResolvedRelease[]> {
  const platforms: PlatformKey[] = ["macos", "windows"];

  return Promise.all(
    platforms.map(async (platform) => {
      const entry = RELEASES[platform];
      let sizeLabel = entry.sizeLabel;
      let available = Boolean(entry.externalUrl);

      const filePath = getReleaseFilePath(platform);
      try {
        const info = await stat(filePath);
        if (info.isFile()) {
          available = true;
          if (!sizeLabel) {
            sizeLabel = formatBytes(info.size);
          }
        }
      } catch {
        // File not present on local disk
      }

      return {
        ...entry,
        platform,
        sizeLabel: sizeLabel || "—",
        downloadHref: entry.externalUrl || `/api/download/${platform}`,
        available,
      };
    })
  );
}
