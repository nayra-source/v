import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { APP } from "@/config/releases";
import { PageHeader } from "@/components/ui/page-header";
import { CopyButton } from "@/components/ui/copy-button";

export const metadata: Metadata = {
  title: `Contact – ${APP.name}`,
  description: `Contact ${APP.name} via email.`,
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-xl px-4 py-16 sm:px-6 sm:py-24">
      <PageHeader title="Contact" />

      <div className="flex flex-col items-center rounded-2xl border border-border bg-surface p-8 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-surface-2 text-brand-400">
          <Mail className="h-5 w-5" aria-hidden="true" />
        </div>

        <p className="mt-5 text-sm text-muted">Reach us at</p>

        <a
          href={`mailto:${APP.email}`}
          className="mt-1.5 font-display text-lg font-semibold text-text transition-colors hover:text-brand-300 sm:text-xl"
        >
          {APP.email}
        </a>

        <div className="mt-6">
          <CopyButton
            value={APP.email}
            label="Copy email"
            copiedLabel="Copied ✓"
            ariaLabel="Copy email address"
            className="px-4 py-2 text-sm"
          />
        </div>
      </div>
    </div>
  );
}
