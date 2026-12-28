export type Experience = {
  company: string;
  role: string;
  note?: string;
  tech?: string[];
  employmentType: string;
  startDate: string;
  endDate: string | null;
};

// Dates use YYYY-MM. A null end date means the role is current.
export const experiences: Experience[] = [
  {
    company: "MECS Software Solutions Inc.",
    role: "Jr. Software Developer",
    employmentType: "Full-time",
    startDate: "2026-02",
    endDate: null,
  },
  {
    company: "Freelancing",
    role: "Fullstack Software Engineer",
    employmentType: "Part-time",
    startDate: "2025-07",
    endDate: "2026-01",
  },
  {
    company: "Experts Academy Inc.",
    role: "Network Technical Support",
    employmentType: "Internship",
    startDate: "2024-06",
    endDate: "2024-08",
  },
];

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function formatMonth(value: string) {
  const [year, month] = value.split("-").map(Number);
  return `${months[month - 1]} ${year}`;
}

export function formatExperiencePeriod(experience: Experience) {
  const { startDate, endDate } = experience;
  return `${formatMonth(startDate)} – ${endDate ? formatMonth(endDate) : "Present"}`;
}

export function formatExperienceDuration(startDate: string, asOf: Date) {
  const [year, month] = startDate.split("-").map(Number);
  const elapsedMonths = Math.max(0, (asOf.getUTCFullYear() - year) * 12 + asOf.getUTCMonth() + 1 - month);
  const years = Math.floor(elapsedMonths / 12);
  const remainingMonths = elapsedMonths % 12;
  const parts = [
    years ? `${years} ${years === 1 ? "yr" : "yrs"}` : null,
    remainingMonths ? `${remainingMonths} ${remainingMonths === 1 ? "mo" : "mos"}` : null,
  ].filter(Boolean);

  return parts.join(" ") || "Less than a month";
}
