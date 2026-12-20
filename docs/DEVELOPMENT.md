# Viral Video Clipper (VVC) — Download Site

Official single-product download website for **Viral Video Clipper (VVC)**, built with Next.js 15 (App Router), TypeScript, Tailwind CSS v4, Radix Dialog (`Sheet`), Lucide icons, and Framer Motion.

## Direct Downloads (v1.3.1)

| Platform | Architecture | Size | Download |
| :--- | :--- | :--- | :--- |
| **macOS** | Apple Silicon (`arm64`) | 547.6 MB | [vvc-1.3.1-macos-arm64.dmg](https://github.com/nayra-source/v/releases/download/v1.3.1/vvc-1.3.1-macos-arm64.dmg) |
| **Windows** | 64-bit (`x64`) | 574.6 MB | [vvc-1.3.1-windows-x64.exe](https://github.com/nayra-source/v/releases/download/v1.3.1/vvc-1.3.1-windows-x64.exe) |

### SHA-256 Checksums

- `vvc-1.3.1-macos-arm64.dmg`: `ae63072a798eb76a7fbee4b29696907eff8dad3f41383e284768a2631ca93377`
- `vvc-1.3.1-windows-x64.exe`: `3fe2ed66479148b06ae0b4867f115b256d6f72bd2b928a6dbf17d3c7902c567e`

## Local Development

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build & Production

```bash
pnpm lint
pnpm build
pnpm start
```

## Deploy to GitHub + Vercel (Large Binaries Workflow)

Because `vvc-1.3.1-macos-arm64.dmg` (547.6 MB) and `vvc-1.3.1-windows-x64.exe` (574.6 MB) exceed GitHub's 100 MB Git blob limit and Vercel's deployment bundle limits, `releases/` is excluded from Git via `.gitignore` and the installers are hosted on **GitHub Releases** (`externalUrl` in `src/config/releases.ts`).

### 1. Push website code to GitHub

```bash
git init
git add .
git commit -m "feat(release): publish v1.3.1 binaries"
git branch -M main
git remote add origin https://github.com/nayra-source/v.git
git push -u origin main
```

### 2. Upload the binaries to GitHub Releases

```bash
gh release create v1.3.1 \
  releases/v1.3.1/vvc-1.3.1-macos-arm64.dmg \
  releases/v1.3.1/vvc-1.3.1-windows-x64.exe \
  --repo nayra-source/v \
  --title "Viral Video Clipper v1.3.1" \
  --notes "Official v1.3.1 desktop installers for macOS (arm64) and Windows (x64)."
```

### 3. Deploy on Vercel

1. Import `nayra-source/v` at [vercel.com/new](https://vercel.com/new).
2. Keep the default Next.js settings (`pnpm build`) and click **Deploy**.
3. Optional: set `NEXT_PUBLIC_SITE_URL` to your production domain for `sitemap.xml` and `robots.txt`.

## Checksums Helper

To recompute SHA-256 checksums for local files in `releases/v1.3.1/`:

```bash
pnpm checksums
```
