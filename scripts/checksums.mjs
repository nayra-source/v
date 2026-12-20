import { createHash } from "node:crypto";
import { createReadStream, existsSync, statSync } from "node:fs";
import path from "node:path";

const VERSION = "1.3.1";
const FILES = [
  "vvc-1.3.1-macos-arm64.dmg",
  "vvc-1.3.1-windows-x64.exe",
];

function sha256File(filePath) {
  return new Promise((resolve, reject) => {
    const hash = createHash("sha256");
    const stream = createReadStream(filePath);
    stream.on("data", (chunk) => hash.update(chunk));
    stream.on("end", () => resolve(hash.digest("hex")));
    stream.on("error", reject);
  });
}

async function main() {
  const baseDir = path.join(process.cwd(), "releases", `v${VERSION}`);

  for (const file of FILES) {
    const fullPath = path.join(baseDir, file);
    if (!existsSync(fullPath)) {
      console.warn(`MISSING: ${fullPath}`);
      continue;
    }
    const { size } = statSync(fullPath);
    const digest = await sha256File(fullPath);
    const mb = (size / 1_000_000).toFixed(1);
    console.log(`${digest}  ${file} (${mb} MB)`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
