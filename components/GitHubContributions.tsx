import { getGitHubContributions } from "@/data/github-contributions";

const dotStyles = [
  "scale-[0.4] bg-ink/20",
  "scale-[0.65] bg-ink/45",
  "scale-[0.8] bg-ink/65",
  "scale-100 bg-ink/85",
  "scale-100 bg-ink",
];

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const link = "text-sm font-semibold underline decoration-line underline-offset-4 hover:text-accent";

export default async function GitHubContributions() {
  const { calendar, profileUrl: githubUrl } = await getGitHubContributions();

  if (!calendar) {
    return (
      <a className={link} href={githubUrl} target="_blank" rel="noreferrer">
        View on GitHub
      </a>
    );
  }

  const days = calendar.weeks.flatMap((week) => week.days).sort((a, b) => a.date.localeCompare(b.date));

  let run = 0;
  let longestStreak = 0;
  for (const day of days) {
    run = day.count > 0 ? run + 1 : 0;
    longestStreak = Math.max(longestStreak, run);
  }

  const stats = [
    { label: "Contributions", value: calendar.total },
    { label: "Active days", value: days.filter((day) => day.count > 0).length },
    { label: "Longest streak", value: longestStreak },
  ];

  // Label the column where each new month starts, based on the real dates
  const weekMonths = calendar.weeks.map((week) => Number(week.days[0]?.date.slice(5, 7)) - 1);
  const starts = weekMonths.flatMap((month, i) => (i === 0 || month !== weekMonths[i - 1] ? [i] : []));
  const labels = starts.filter(
    (start, i) => start <= weekMonths.length - 3 && (starts[i + 1] ?? Infinity) - start >= 3,
  );
  const columns = { gridTemplateColumns: `repeat(${calendar.weeks.length}, minmax(0, 1fr))` };

  return (
    <div>
      <dl className="grid grid-cols-3 divide-x divide-line border-b border-line pb-4">
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col-reverse px-3 first:pl-0 sm:px-5">
            <dt className="text-[11px] text-muted">{stat.label}</dt>
            <dd className="text-2xl font-bold tabular-nums tracking-tight">{stat.value.toLocaleString("en-US")}</dd>
          </div>
        ))}
      </dl>

      <div
        className="mt-4 overflow-x-auto pb-2"
        tabIndex={0}
        role="region"
        aria-label="GitHub contribution calendar, scroll horizontally on small screens"
      >
        <div className="min-w-[530px]">
          <div className="mb-2 grid h-4 gap-x-1 text-[10px] font-medium text-muted" style={columns} aria-hidden="true">
            {labels.map((start) => (
              <span key={start} className="row-start-1 whitespace-nowrap" style={{ gridColumnStart: start + 1 }}>
                {months[weekMonths[start]]}
              </span>
            ))}
          </div>
          <div
            className="grid grid-flow-col grid-rows-7 gap-1"
            style={columns}
            role="img"
            aria-label={`${calendar.total.toLocaleString("en-US")} GitHub contributions in the last year`}
          >
            {calendar.weeks.flatMap((week, weekIndex) => {
              const dayMap = new Map(week.days.map((day) => [day.weekday, day]));
              return Array.from({ length: 7 }, (_, weekday) => {
                const day = dayMap.get(weekday);
                return day ? (
                  <span
                    key={`${weekIndex}-${weekday}`}
                    title={`${day.count} contributions on ${day.date}`}
                    className={`aspect-square w-full rounded-full motion-safe:transition-[scale] hover:scale-150 ${dotStyles[day.level]}`}
                    aria-hidden="true"
                  />
                ) : (
                  <span key={`${weekIndex}-${weekday}`} aria-hidden="true" />
                );
              });
            })}
          </div>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-[11px] text-muted">
        <a
          className="group inline-flex items-center gap-2 text-xs font-semibold text-ink hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          href={githubUrl}
          target="_blank"
          rel="noreferrer"
        >
          View on GitHub
          <span
            aria-hidden="true"
            className="grid size-6 place-items-center rounded-full border border-line transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-white"
          >
            <svg
              viewBox="0 0 24 24"
              className="size-3 fill-none stroke-current motion-safe:transition-transform group-hover:translate-x-px group-hover:-translate-y-px"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M7 17 17 7M8 7h9v9" />
            </svg>
          </span>
        </a>
        <div className="flex items-center gap-1" aria-label="Activity scale from less to more">
          <span>Less</span>
          {dotStyles.map((style, level) => (
            <span className={`size-2.5 rounded-full ${style}`} key={level} aria-hidden="true" />
          ))}
          <span>More</span>
        </div>
      </div>
    </div>
  );
}
