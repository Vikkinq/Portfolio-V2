import { ArrowRight } from "lucide-react";
import { publications } from "@/data/publications";

export default function PublicationList() {
  return (
    <ul className="space-y-4">
      {publications.map((publication) => (
        <li className="rounded-xl border border-line p-4 sm:p-5" key={publication.doi}>
          <p className="font-mono text-[11px] uppercase tracking-wide text-muted">
            {publication.type} · {publication.date}
          </p>
          <h3 className="mt-2 text-lg font-bold leading-snug tracking-[-0.025em]">{publication.title}</h3>
          <p className="mt-2 text-sm leading-6 text-muted">{publication.venue}</p>
          <p className="mt-2 text-xs leading-5 text-muted">{publication.authors.join(", ")}</p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <a
              className="inline-flex h-8 items-center gap-1.5 rounded-md border border-line px-3 text-xs font-medium uppercase hover:bg-soft"
              href={publication.paperUrl}
              target="_blank"
              rel="noreferrer"
            >
              Read paper <ArrowRight className="size-3" aria-hidden="true" />
            </a>
            <a
              className="text-xs font-medium text-muted underline decoration-line underline-offset-4 hover:text-ink"
              href={`https://doi.org/${publication.doi}`}
              target="_blank"
              rel="noreferrer"
            >
              DOI
            </a>
          </div>
        </li>
      ))}
    </ul>
  );
}
