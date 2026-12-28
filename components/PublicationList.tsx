import { ArrowUpRight } from "lucide-react";
import { publications } from "@/data/publications";

export default function PublicationList() {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {publications.map((publication) => (
        <li className="grid gap-3 py-8 sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-8" key={publication.doi}>
          {/* Date and type: a row on mobile, a side column on larger screens */}
          <p className="flex gap-3 font-mono text-[11px] uppercase leading-5 tracking-wide text-muted sm:flex-col sm:gap-1">
            <span className="text-ink">{publication.date}</span>
            <span>{publication.type}</span>
          </p>

          <article>
            <h3 className="text-balance text-xl font-bold leading-snug tracking-[-0.025em]">
              <a
                className="decoration-line underline-offset-4 hover:underline"
                href={publication.paperUrl}
                target="_blank"
                rel="noreferrer"
              >
                {publication.title}
              </a>
            </h3>

            <p className="mt-2 text-sm leading-6 text-muted">{publication.authors.join(", ")}</p>
            <p className="text-sm italic leading-6 text-muted">{publication.venue}</p>

            <p className="mt-4 max-w-prose text-[15px] leading-7">{publication.summary}</p>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium">
              <a
                className="inline-flex h-8 items-center gap-1.5 rounded-md border border-line px-3 hover:bg-soft"
                href={publication.paperUrl}
                target="_blank"
                rel="noreferrer"
              >
                Read paper
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
              <a
                className="break-all font-mono text-[11px] text-muted hover:text-ink"
                href={`https://doi.org/${publication.doi}`}
                target="_blank"
                rel="noreferrer"
              >
                doi:{publication.doi}
              </a>
            </div>
          </article>
        </li>
      ))}
    </ul>
  );
}
