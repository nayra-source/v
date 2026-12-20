import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { Readable } from "node:stream";
import path from "node:path";
import { NextResponse } from "next/server";
import { z } from "zod";
import { RELEASES } from "@/config/releases";
import { getReleaseFilePath } from "@/lib/releases";

export const runtime = "nodejs";

const PlatformSchema = z.enum(["macos", "windows"]);

export async function GET(
  _request: Request,
  context: { params: Promise<{ platform: string }> }
) {
  const { platform: rawPlatform } = await context.params;
  const parsed = PlatformSchema.safeParse(rawPlatform);

  if (!parsed.success) {
    return NextResponse.json({ error: "Release not found" }, { status: 404 });
  }

  const platform = parsed.data;
  const entry = RELEASES[platform];

  if (entry.externalUrl) {
    return NextResponse.redirect(entry.externalUrl, 302);
  }

  const filePath = getReleaseFilePath(platform);
  const safeFilename = path.basename(entry.file);

  let fileSize: number;
  try {
    const info = await stat(filePath);
    if (!info.isFile()) {
      return NextResponse.json({ error: "Release not found" }, { status: 404 });
    }
    fileSize = info.size;
  } catch {
    return NextResponse.json(
      { error: "Release binary is not available on disk" },
      { status: 404 }
    );
  }

  const nodeStream = createReadStream(filePath);
  const webStream = Readable.toWeb(nodeStream) as ReadableStream<Uint8Array>;

  return new NextResponse(webStream, {
    status: 200,
    headers: {
      "Content-Type": entry.contentType,
      "Content-Disposition": `attachment; filename="${safeFilename}"`,
      "Content-Length": String(fileSize),
      "Cache-Control": "public, max-age=3600",
    },
  });
}
