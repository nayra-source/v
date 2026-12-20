"use client";

import * as React from "react";
import type { PlatformKey } from "@/config/releases";
import type { ResolvedRelease } from "@/lib/releases";
import { DownloadCard } from "@/components/home/download-card";

interface DownloadSectionProps {
  releases: ResolvedRelease[];
}

function detectPlatform(): PlatformKey | null {
  if (typeof navigator === "undefined") return null;
  const ua = navigator.userAgent.toLowerCase();
  if (ua.includes("mac")) return "macos";
  if (ua.includes("win")) return "windows";
  return null;
}

export function DownloadSection({ releases }: DownloadSectionProps) {
  const [detected, setDetected] = React.useState<PlatformKey | null>(null);

  React.useEffect(() => {
    setDetected(detectPlatform());
  }, []);

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
      {releases.map((release) => (
        <DownloadCard
          key={release.platform}
          release={release}
          isRecommended={detected === release.platform}
        />
      ))}
    </div>
  );
}
