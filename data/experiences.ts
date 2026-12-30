export type Experience = {
  company: string;
  role: string;
  details?: string[];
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
    details: [
      "Built the SaaS Central app: SSO, Super Admin Dashboard, tenants, users, plans, subscriptions, billing, payments, audit logs, and system settings.",
      "Added tenant oversight tools, including activity monitoring, administrative controls, and impersonation.",
      "Converted an existing Queuing Management System to multi-tenancy as my first project, handling R&D, system design, and the choice of Stancl Tenancy.",
      "Perform QA before each tenancy integration, track bugs in GitHub Issues, and document the architecture, using Laravel, Vue 3, and Inertia.js.",
      "Transformed MPOS, a point-of-sale system, into a multi-tenant SaaS platform that now serves 3 paying tenants on monthly subscriptions.",
    ],
  },
  {
    company: "Freelancing",
    role: "Fullstack Software Engineer",
    employmentType: "Part-time",
    startDate: "2025-07",
    endDate: "2026-01",
    details: [
      "Designed and built two record management systems for two clients' project defenses using React and Firebase.",
      "Developed one system for Ivisan National High School, which passed its defense with no revisions, and another aimed at helping a local government unit (LGU) in Panay organize and manage its records.",
      "Handled development end to end for both projects, from initial setup to defense-ready system.",
    ],
  },
  {
    company: "Experts Academy Inc.",
    role: "Network Technical Support",
    employmentType: "Internship",
    startDate: "2024-06",
    endDate: "2024-08",
    details: [
      "Assisted in configuring Cisco routers, switches, and VLANs using PuTTY.",
      "Performed basic configuration and troubleshooting of Cisco networking devices.",
      "Collaborated with Technical Support Engineers to deliver CCNA-aligned technical instruction to Armed Forces of the Philippines trainees.",
    ],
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
