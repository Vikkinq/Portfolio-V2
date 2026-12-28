import { experiences, formatExperienceDuration, formatExperiencePeriod } from "@/data/experiences";
import CurrentExperienceDuration from "@/components/CurrentExperienceDuration";
import { CalendarDays } from "lucide-react";

export default function ExperienceTimeline() {
  // Current roles first, then newest start date
  const orderedExperiences = [...experiences].sort(
    (a, b) => Number(b.endDate === null) - Number(a.endDate === null) || b.startDate.localeCompare(a.startDate),
  );

  return (
    <ol>
      {orderedExperiences.map((experience) => {
        const current = experience.endDate === null;

        return (
          <li
            className="group relative border-l border-line pb-8 pl-6 last:pb-0 sm:grid sm:grid-cols-[10rem_1fr] sm:gap-x-6 sm:border-l-0 sm:pb-0 sm:pl-0"
            key={experience.company + experience.startDate}
          >
            <span
              aria-hidden="true"
              className={`absolute -left-[5px] top-1.5 size-[9px] rounded-full border sm:left-[calc(11.5rem-4px)] ${
              current ? "border-accent bg-accent ring-4 ring-accent/15" : "border-muted bg-surface"
              }`}
            />

            <p className="text-sm leading-6 tabular-nums text-muted sm:text-right">
              <span className="flex items-center gap-1.5 sm:justify-end">
                <CalendarDays className="size-3.5 shrink-0" aria-hidden="true" /> {formatExperiencePeriod(experience)}
              </span>
              <span className="block min-h-5 text-xs leading-5">
                {experience.endDate === null ? (
                  <CurrentExperienceDuration startDate={experience.startDate} />
                ) : (
                  formatExperienceDuration(experience.startDate, new Date(experience.endDate))
                )}
              </span>
            </p>

            <div className="mt-1 flex items-start justify-between gap-4 sm:mt-0 sm:border-l sm:border-line sm:pl-6 sm:pb-8 sm:group-last:pb-0">
              <div className="min-w-0">
                <h3 className="font-bold leading-6 tracking-[-0.015em]">{experience.role}</h3>
                <p className="mt-0.5 text-sm text-muted">{experience.company}</p>
                {experience.note && <p className="mt-2 text-sm leading-6">{experience.note}</p>}
              </div>
              <span className="shrink-0 rounded  px-2 py-0.5 text-xs text-muted">{experience.employmentType}</span>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
