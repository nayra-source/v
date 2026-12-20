import { readFile } from "node:fs/promises";
import path from "node:path";
import type { Metadata } from "next";
import ReactMarkdown from "react-markdown";
import { APP } from "@/config/releases";
import { PageHeader } from "@/components/ui/page-header";

export const metadata: Metadata = {
  title: `License – ${APP.name}`,
  description: `Binary Freeware & Download License for ${APP.name}.`,
};

export default async function LicensePage() {
  const licensePath = path.join(process.cwd(), "LICENSE.md");
  const content = await readFile(licensePath, "utf-8");

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-24">
      <PageHeader title="License" />

      <article className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
        <ReactMarkdown
          components={{
            h1: ({ children }) => (
              <h2 className="font-display text-xl font-bold text-text">
                {children}
              </h2>
            ),
            h2: ({ children }) => (
              <h3 className="mt-6 font-display text-base font-semibold text-text">
                {children}
              </h3>
            ),
            p: ({ children }) => (
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {children}
              </p>
            ),
            ul: ({ children }) => (
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted">
                {children}
              </ul>
            ),
            strong: ({ children }) => (
              <strong className="font-semibold text-text">{children}</strong>
            ),
            a: ({ href, children }) => (
              <a
                href={href}
                className="text-brand-300 underline decoration-brand-400/50 underline-offset-4 transition-colors hover:text-brand-400"
              >
                {children}
              </a>
            ),
            code: ({ children }) => (
              <code className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-xs text-brand-300">
                {children}
              </code>
            ),
          }}
        >
          {content}
        </ReactMarkdown>
      </article>
    </div>
  );
}
