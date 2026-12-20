import type { Metadata } from "next";
import { APP } from "@/config/releases";
import { PageHeader } from "@/components/ui/page-header";

export const metadata: Metadata = {
  title: `About – ${APP.name}`,
  description: `Learn about ${APP.name} (${APP.short}), a local-first desktop video clipping tool built by Nayra Source.`,
};

const VALUE_POINTS = [
  {
    title: "100% Local & Private",
    description:
      "Every clip, reframe, and caption is processed directly on your computer. Your footage never leaves your drive.",
  },
  {
    title: "Built for Speed",
    description:
      "Go from raw multi-minute recordings to ready-to-post vertical clips in a fraction of the usual editing time.",
  },
  {
    title: "Zero Friction",
    description:
      "No account creation, no cloud queues, and no paywalled exports. Open the app and start clipping.",
  },
] as const;

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-24">
      <PageHeader
        title={`About ${APP.name}`}
        subtitle="A local-first desktop app by Nayra Source for turning long-form video into short-form clips."
      />

      <div className="space-y-6">
        <section className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
          <h2 className="font-display text-lg font-semibold text-text">
            What is {APP.short}?
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            {APP.name} ({APP.short}) is a standalone desktop application for
            macOS and Windows designed to help creators, editors, and educators
            extract high-impact short clips from longer videos without relying
            on cloud editors.
          </p>
        </section>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {VALUE_POINTS.map((point) => (
            <div
              key={point.title}
              className="rounded-2xl border border-border bg-surface p-5"
            >
              <h3 className="font-display text-sm font-semibold text-text">
                {point.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                {point.description}
              </p>
            </div>
          ))}
        </div>

        <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-surface p-6 text-sm">
          <div>
            <span className="text-muted">Publisher: </span>
            <span className="font-medium text-text">Nayra Source</span>
          </div>
          <div>
            <span className="text-muted">Current Release: </span>
            <span className="font-mono font-medium text-brand-300">
              v{APP.version}
            </span>
          </div>
        </section>
      </div>
    </div>
  );
}
