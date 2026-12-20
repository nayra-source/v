export const APP = {
  name: "Viral Video Clipper",
  short: "VVC",
  version: "1.3.1",
  updated: "2026-12-20",
  email: "nayrasource@gmail.com",
} as const;

export type PlatformKey = "macos" | "windows";

export interface ReleaseEntry {
  readonly label: string;
  readonly arch: string;
  readonly ext: string;
  readonly file: string;
  readonly contentType: string;
  readonly sha256: string;
  readonly sizeLabel: string;
  readonly externalUrl?: string;
}

export const RELEASES: Record<PlatformKey, ReleaseEntry> = {
  macos: {
    label: "macOS",
    arch: "Apple Silicon (arm64)",
    ext: ".dmg",
    file: "vvc-1.3.1-macos-arm64.dmg",
    contentType: "application/x-apple-diskimage",
    sha256: "ae63072a798eb76a7fbee4b29696907eff8dad3f41383e284768a2631ca93377",
    sizeLabel: "547.6 MB",
    externalUrl:
      "https://github.com/nayra-source/v/releases/download/v1.3.1/vvc-1.3.1-macos-arm64.dmg",
  },
  windows: {
    label: "Windows",
    arch: "64-bit (x64)",
    ext: ".exe",
    file: "vvc-1.3.1-windows-x64.exe",
    contentType: "application/vnd.microsoft.portable-executable",
    sha256: "3fe2ed66479148b06ae0b4867f115b256d6f72bd2b928a6dbf17d3c7902c567e",
    sizeLabel: "574.6 MB",
    externalUrl:
      "https://github.com/nayra-source/v/releases/download/v1.3.1/vvc-1.3.1-windows-x64.exe",
  },
};
