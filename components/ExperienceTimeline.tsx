import { experiences, formatExperiencePeriod } from "@/data/experiences";
import ExperienceDetails from "@/components/ExperienceDetails";

// Current roles first, then newest start date
const orderedExperiences = [...experiences].sort(
  (a, b) => Number(b.endDate === null) - Number(a.endDate === null) || b.startDate.localeCompare(a.startDate),
);

export default function ExperienceTimeline() {
  return (
    <ol>
      {orderedExperiences.map((experience) => {
        const current = experience.endDate === null;

        return (
          <li
            className="group relative border-l border-line pb-10 pl-6 last:pb-0 sm:grid sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-x-6 sm:border-l-0 sm:pb-0 sm:pl-0"
            key={experience.company + experience.startDate}
          >
            <span
              aria-hidden="true"
              className={`absolute -left-[5px] top-[7px] size-[9px] rounded-full border sm:left-[calc(11.5rem-4px)] ${
                current ? "border-accent bg-accent ring-4 ring-accent/15" : "border-muted bg-surface"
              }`}
            />

            <p
              className={`font-mono text-[11px] uppercase leading-6 tracking-wide tabular-nums sm:text-right ${
                current ? "text-ink" : "text-muted"
              }`}
            >
              {formatExperiencePeriod(experience)}
            </p>

            <div className="mt-1 min-w-0 sm:mt-0 sm:border-l sm:border-line sm:pb-10 sm:pl-6 sm:group-last:pb-0">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <h3 className="font-bold leading-6 tracking-[-0.015em]">{experience.role}</h3>
                  <p className="mt-0.5 text-sm text-muted">{experience.company}</p>
                </div>
                <span className="shrink-0 rounded px-2 py-0.5 text-xs text-muted">{experience.employmentType}</span>
              </div>
              {experience.details && experience.details.length > 0 && <ExperienceDetails details={experience.details} />}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
