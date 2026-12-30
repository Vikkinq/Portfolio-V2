import { irriGaia } from "./publications";

export type ProjectLink = {
  label: string;
  href: string;
  external?: boolean;
};

export type Project = {
  slug?: string;
  name: string;
  description: string;
  tech: string[];
  screenshots?: ProjectScreenshot[];
  image?: string;
  imageAlt?: string;
  contribution?: string;
  outcome?: string;
  links: [ProjectLink, ...ProjectLink[]];
};

export type ProjectScreenshot = {
  src: string;
  alt: string;
};

export function getProjectScreenshots(project: Project): ProjectScreenshot[] {
  if (project.screenshots?.length) return project.screenshots;
  if (project.image) return [{ src: project.image, alt: project.imageAlt ?? `${project.name} screenshot` }];
  return [];
}

// Only include selected projects here. Add screenshots and contribution notes when verified.
export const featuredProjects: Project[] = [
  {
    name: "MPOS",
    slug: "mpos",
    screenshots: [{ src: "/images/projects/mpos-salesfront.png", alt: "MPOS point-of-sale checkout screen." }],
    description:
      "A multi-tenant SaaS point-of-sale platform for MECS Software Solutions Inc., with a separate database per tenant, subscription plans and add-ons, plan-based permissions, and multi-branch support.",
    contribution:
      "Moved onto MPOS and independently learned how to structure the multi-tenant SaaS platform with a separate database for each tenant.",
    tech: ["Laravel", "Vue.js", "Inertia.js", "MySQL", "PrimeVue", "ShadCN", "Stancl Tenancy"],
    links: [
      {
        label: "Visit MPOS",
        href: "https://mpos.mecsapp.com/",
        external: true,
      },
    ],
  },
  {
    name: "IrriGaia",
    slug: "irrigia",
    description:
      "A research-based IoT system that uses a connected robot to compare mist and drip irrigation, backed by a full-stack web application deployed on AWS Lightsail.",
    tech: ["HTML5", "JavaScript", "PHP", "AWS Lightsail", "CSS3", "IoT", "Robotics", "Arduino IDE"],
    links: [
      { label: "Explore the research", href: "/#publications" },
      {
        label: "Read conference paper",
        href: irriGaia.paperUrl,
        external: true,
      },
    ],
  },
  {
    name: "UBRA — Job Application Tracker",
    description:
      "A platform for tracking job applications, interview schedules, application status, and career information in one place.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "Laravel", "PostgreSQL", "Sanctum"],
    links: [
      {
        label: "Read conference paper",
        href: irriGaia.paperUrl,
        external: true,
      },
    ],
  },
  {
    name: "IrriGaia #4",
    description: "IrriGaia uses a connected robot to compare two ways of watering plants: mist and drip irrigation.",
    tech: ["IoT", "Robotics", "Irrigation"],
    links: [
      { label: "Explore the research", href: "#research" },
      {
        label: "Read conference paper",
        href: irriGaia.paperUrl,
        external: true,
      },
    ],
  },
];
