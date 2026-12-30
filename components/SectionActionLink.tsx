import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function SectionActionLink({ label, href }: { label: string; href: string }) {
  return (
    <Link
      href={href}
      className="inline-flex h-8 shrink-0 items-center justify-center gap-1.5 rounded-md border border-line bg-surface px-3 text-xs font-medium uppercase tracking-wide text-ink transition-colors hover:bg-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      {label} <ArrowRight className="size-3" aria-hidden="true" />
    </Link>
  );
}
