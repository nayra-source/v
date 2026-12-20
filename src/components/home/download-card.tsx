"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Download, Laptop, Monitor } from "lucide-react";
import type { ResolvedRelease } from "@/lib/releases";
import { cn } from "@/lib/utils";
import { CopyButton } from "@/components/ui/copy-button";

interface DownloadCardProps {
  release: ResolvedRelease;
  isRecommended?: boolean;
}

export function DownloadCard({
  release,
  isRecommended = false,
}: DownloadCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const isMac = release.platform === "macos";
  const Icon = isMac ? Laptop : Monitor;

  return (
    <motion.article
      whileHover={prefersReducedMotion ? undefined : { y: -3 }}
      transition={{ duration: 0.15, ease: "easeOut" }}
      className={cn(
        "group relative flex h-full flex-col justify-between rounded-2xl border bg-surface p-6 transition-all duration-150 sm:p-7",
        isRecommended
          ? "border-brand-400/70 shadow-[0_0_32px_-12px_#ec6f4d44]"
          : "border-border hover:border-brand-400 hover:shadow-[0_0_32px_-12px_#ec6f4d44]"
      )}
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface-2 text-brand-400">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </div>
          {isRecommended ? (
            <span className="inline-flex items-center rounded-full border border-brand-400/40 bg-brand-400/10 px-2.5 py-0.5 text-xs font-medium text-brand-300">
              Recommended for your device
            </span>
          ) : null}
        </div>

        <h2 className="mt-5 font-display text-xl font-semibold text-text">
          Download for {release.label}
        </h2>
        <p className="mt-1.5 text-sm text-muted">
          {release.arch} &middot; {release.ext}
        </p>

        <div className="mt-5 space-y-2 rounded-xl border border-border bg-bg/60 p-3.5 text-xs">
          <div className="flex items-center justify-between gap-2">
            <span className="truncate font-mono text-text/90">
              {release.file}
            </span>
            <span className="shrink-0 font-medium text-muted">
              {release.sizeLabel}
            </span>
          </div>

          {release.sha256 ? (
            <div className="flex items-center justify-between gap-2 border-t border-border/80 pt-2">
              <div className="min-w-0">
                <span className="text-muted">SHA-256: </span>
                <code className="font-mono text-text/80">
                  {release.sha256.slice(0, 16)}&hellip;{release.sha256.slice(-8)}
                </code>
              </div>
              <CopyButton
                value={release.sha256}
                label="Copy SHA-256"
                ariaLabel={`Copy SHA-256 checksum for ${release.file}`}
                className="shrink-0 px-2 py-1 text-[11px]"
              />
            </div>
          ) : null}
        </div>
      </div>

      <div className="mt-6">
        <a
          href={release.downloadHref}
          download={release.file}
          className="btn-brand inline-flex w-full items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          <span>Download {release.ext}</span>
        </a>
      </div>
    </motion.article>
  );
}
