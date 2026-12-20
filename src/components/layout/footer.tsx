import Link from "next/link";
import { APP } from "@/config/releases";
import { Logo } from "@/components/ui/logo";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-bg">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-muted sm:flex-row sm:px-6">
        <div className="flex items-center gap-2.5">
          <Logo size={20} />
          <span>
            &copy; {year} {APP.name}
          </span>
        </div>
        <Link
          href="/license"
          className="rounded-md px-2 py-1 text-muted transition-colors hover:text-text"
        >
          License
        </Link>
      </div>
    </footer>
  );
}
