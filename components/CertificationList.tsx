import Image from "next/image";
import { ArrowUpRight, FileBadge } from "lucide-react";
import { certifications } from "@/data/certifications";

// Repeats across the cards so the tilt looks casual but stays predictable
const tilts = ["-rotate-3", "rotate-2", "-rotate-1", "rotate-3", "-rotate-2"];

const card =
  "group relative flex h-full flex-col rounded-xl bg-surface p-1.5 shadow-[0_6px_20px_var(--theme-shadow)] transition duration-200 ease-out motion-reduce:transition-none";
const pop =
  "hover:z-10 hover:-translate-y-1.5 hover:rotate-0 hover:scale-105 hover:shadow-[0_18px_34px_rgba(0,0,0,0.16)]";
const focus =
  "focus-visible:z-10 focus-visible:-translate-y-1.5 focus-visible:rotate-0 focus-visible:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

export default function CertificationList() {
  return (
    <ul className="grid gap-3 py-3 sm:grid-cols-2 lg:grid-cols-3">
      {certifications.map((certification, index) => {
        const url = certification.credentialUrl;
        const classes = `${card} ${tilts[index % tilts.length]} ${pop} ${url ? focus : ""}`;

        const content = (
          <span className="flex flex-1 flex-col items-center rounded-lg border border-line bg-surface px-3 py-4 text-center">
            <span className="grid size-11 place-items-center rounded-lg border border-line bg-surface">
              {certification.logo ? (
                <Image src={certification.logo} alt="" width={24} height={24} className="size-6 object-contain" />
              ) : (
                <FileBadge className="size-5 text-muted" aria-hidden="true" />
              )}
            </span>
            <span className="mt-3 text-balance text-sm font-bold leading-5">{certification.name}</span>
            <span className="mt-1.5 font-mono text-[11px] uppercase text-muted">{certification.issuer}</span>
            {certification.sample && <span className="mt-2 text-xs text-muted">Sample certification</span>}
            {url && (
              <span className="mt-auto pt-5 font-mono text-[11px] uppercase tracking-widest text-muted group-hover:text-ink group-focus-visible:text-ink">
                <span className="inline-flex items-center gap-1">
                  Verify <ArrowUpRight className="size-3" aria-hidden="true" />
                </span>
              </span>
            )}
          </span>
        );

        return (
          <li key={certification.name + certification.issuer}>
            {url ? (
              <a className={classes} href={url} target="_blank" rel="noreferrer">
                {content}
              </a>
            ) : (
              <div className={classes}>{content}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
