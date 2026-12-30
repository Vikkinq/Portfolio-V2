"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";

export default function ExperienceDetails({ details }: { details: string[] }) {
  const [expanded, setExpanded] = useState(false);
  const panelId = useId();

  return (
    <div className="mt-1">
      <button
        type="button"
        aria-expanded={expanded}
        aria-controls={panelId}
        onClick={() => setExpanded((open) => !open)}
        className="group inline-flex min-h-7 items-center gap-1 rounded text-xs font-semibold text-muted transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        {expanded ? "Hide details" : "Show details"}
        <ChevronDown
          className={`size-3.5 transition-transform duration-[220ms] ease-out motion-reduce:transition-none ${expanded ? "rotate-180" : "rotate-0"}`}
          aria-hidden="true"
        />
      </button>

      <div
        id={panelId}
        aria-hidden={!expanded}
        className={`grid transition-[grid-template-rows,opacity] duration-[220ms] ease-out motion-reduce:transition-none ${
          expanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <ul className="max-w-prose space-y-2.5 pt-2 text-sm leading-6 text-muted">
            {details.map((detail) => (
              <li
                className="relative pl-5 before:absolute before:left-0 before:top-[11.5px] before:h-px before:w-2.5 before:bg-accent"
                key={detail}
              >
                {detail}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
