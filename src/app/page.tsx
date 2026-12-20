import { Captions, Crop, Scissors, ShieldCheck } from "lucide-react";
import { APP } from "@/config/releases";
import { getResolvedReleases } from "@/lib/releases";
import { Logo } from "@/components/ui/logo";
import { DownloadSection } from "@/components/home/download-section";
import { FeatureItem } from "@/components/home/feature-item";

function formatUpdatedDate(isoDate: string): string {
  const date = new Date(`${isoDate}T00:00:00Z`);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

const FEATURES = [
  {
    icon: Scissors,
    title: "Offline Clipping",
    description:
      "Detect highlights and cut long-form footage into short clips right on your machine.",
  },
  {
    icon: Crop,
    title: "Smart Reframing",
    description:
      "Convert horizontal video into crisp 9:16 vertical framing without manual keyframing.",
  },
  {
    icon: Captions,
    title: "Instant Captions",
    description:
      "Generate clean, readable on-screen subtitles locally with zero cloud uploads.",
  },
  {
    icon: ShieldCheck,
    title: "No Account Required",
    description:
      "Local-first desktop app with no login, no telemetry, and no subscription.",
  },
] as const;

export default async function HomePage() {
  const releases = await getResolvedReleases();
  const formattedDate = formatUpdatedDate(APP.updated);

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6">
      {/* Hero */}
      <section className="flex flex-col items-center pt-16 pb-20 text-center sm:pt-24 sm:pb-28">
        <div className="relative flex items-center justify-center">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-12 rounded-full opacity-60 blur-3xl"
            style={{
              background:
                "radial-gradient(circle, rgba(236, 111, 77, 0.22) 0%, rgba(201, 72, 48, 0.08) 45%, transparent 72%)",
            }}
          />
          <div className="relative flex h-[200px] w-[200px] items-center justify-center rounded-[48px] border border-border bg-surface shadow-[0_24px_60px_-15px_rgba(0,0,0,0.85)]">
            <Logo size={116} priority />
          </div>
        </div>

        <h1 className="mt-10 font-display text-4xl font-bold tracking-tight text-text sm:text-5xl">
          {APP.name}
        </h1>
        <p className="mt-3 max-w-lg text-base text-muted sm:text-lg">
          Turn long videos into viral clips in seconds.
        </p>

        <div className="mt-8">
          <a
            href="#download"
            className="btn-brand inline-flex items-center justify-center rounded-lg px-8 py-3.5 text-sm font-semibold sm:text-base"
          >
            Download
          </a>
        </div>

        <p className="mt-4 text-xs text-muted sm:text-sm">
          Version {APP.version} &middot; Last updated {formattedDate}
        </p>
      </section>

      {/* Download Cards */}
      <section
        id="download"
        aria-labelledby="download-heading"
        className="scroll-mt-24 pb-20"
      >
        <h2 id="download-heading" className="sr-only">
          Download {APP.name}
        </h2>
        <DownloadSection releases={releases} />
      </section>

      {/* What's Inside */}
      <section
        aria-labelledby="features-heading"
        className="border-t border-border py-16 sm:py-20"
      >
        <h2
          id="features-heading"
          className="mb-8 text-center font-display text-lg font-semibold text-text"
        >
          What&apos;s inside
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature) => (
            <FeatureItem
              key={feature.title}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
