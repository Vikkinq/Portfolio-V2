import { sampleContributionTotal, sampleContributionWeeks, type ContributionLevel } from "@/data/github-contributions";

const dotStyles: Record<ContributionLevel, string> = {
  0: "scale-[0.4] bg-ink/20",
  1: "scale-[0.65] bg-ink/45",
  2: "scale-[0.8] bg-ink/65",
  3: "scale-100 bg-ink/85",
  4: "scale-100 bg-ink",
};

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export default function GitHubContributions() {
  return (
    <div>
      <div
        className="overflow-x-auto pb-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        tabIndex={0}
        role="region"
        aria-label="Sample GitHub contribution calendar, scroll horizontally on small screens"
      >
        <div className="min-w-[530px]">
          <div className="mb-2 flex justify-between text-[10px] font-medium text-muted" aria-hidden="true">
            {months.map((month) => <span key={month}>{month}</span>)}
          </div>
          <div
            className="grid auto-cols-fr grid-flow-col grid-rows-7 gap-x-1 gap-y-1"
            role="img"
            aria-label={`Sample calendar showing ${sampleContributionTotal.toLocaleString("en-US")} contributions`}
          >
            {sampleContributionWeeks.flatMap((week, weekIndex) =>
              week.map((level, dayIndex) => (
                <span
                  key={`${weekIndex}-${dayIndex}`}
                  className={`aspect-square w-full rounded-full ${dotStyles[level]}`}
                  aria-hidden="true"
                />
              )),
            )}
          </div>
        </div>
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-[11px] text-muted">
        <p>{sampleContributionTotal.toLocaleString("en-US")} sample contributions in the last year</p>
        <div className="flex items-center gap-1" aria-label="Activity scale from less to more">
          <span>Less</span>
          {([0, 1, 2, 3, 4] as const).map((level) => (
            <span className={`size-2.5 rounded-full ${dotStyles[level]}`} key={level} aria-hidden="true" />
          ))}
          <span>More</span>
        </div>
      </div>
    </div>
  );
}
