import { faAws, faCss3Alt } from "@fortawesome/free-brands-svg-icons";
import { KeyRound, Workflow } from "lucide-react";
import {
  siBootstrap,
  siCloudflare,
  siExpress,
  siFirebase,
  siGit,
  siHtml5,
  siJavascript,
  siJsonwebtokens,
  siLaravel,
  siMariadb,
  siMongodb,
  siMui,
  siMysql,
  siNextdotjs,
  siNodedotjs,
  siPhp,
  siPostgresql,
  siReact,
  siShadcnui,
  siTailwindcss,
  siTypescript,
  siVuedotjs,
} from "simple-icons";
import { awesomeIcon, brandIcon, lucideIcon, type IconData } from "@/lib/icons";

export type StackCategory =
  | "frontend"
  | "backend"
  | "database"
  | "design"
  | "devops"
  | "storage"
  | "cloud"
  | "auth"
  | "api";

export type Stack = {
  name: string;
  icon: IconData;
  category: StackCategory;
  is_priority: boolean;
};

export const stacks: Stack[] = [
  { name: "HTML5", icon: brandIcon(siHtml5), category: "frontend", is_priority: false },
  { name: "CSS3", icon: awesomeIcon(faCss3Alt), category: "frontend", is_priority: false },
  { name: "JavaScript", icon: brandIcon(siJavascript), category: "frontend", is_priority: true },
  { name: "React.js", icon: brandIcon(siReact), category: "frontend", is_priority: true },
  { name: "Vue.js", icon: brandIcon(siVuedotjs), category: "frontend", is_priority: true },
  { name: "Next.js", icon: brandIcon(siNextdotjs), category: "frontend", is_priority: true },
  { name: "TypeScript", icon: brandIcon(siTypescript), category: "frontend", is_priority: true },
  { name: "Node.js", icon: brandIcon(siNodedotjs), category: "backend", is_priority: true },
  { name: "Express.js", icon: brandIcon(siExpress), category: "backend", is_priority: true },
  { name: "PHP", icon: brandIcon(siPhp), category: "backend", is_priority: false },
  { name: "Laravel", icon: brandIcon(siLaravel), category: "backend", is_priority: true },
  { name: "Material UI", icon: brandIcon(siMui), category: "design", is_priority: false },
  { name: "shadcn/ui", icon: brandIcon(siShadcnui), category: "design", is_priority: false },
  { name: "Tailwind CSS", icon: brandIcon(siTailwindcss), category: "design", is_priority: false },
  { name: "Bootstrap", icon: brandIcon(siBootstrap), category: "design", is_priority: false },
  { name: "MongoDB", icon: brandIcon(siMongodb), category: "database", is_priority: true },
  { name: "MySQL", icon: brandIcon(siMysql), category: "database", is_priority: true },
  { name: "MariaDB", icon: brandIcon(siMariadb), category: "database", is_priority: false },
  { name: "PostgreSQL", icon: brandIcon(siPostgresql), category: "database", is_priority: true },
  { name: "Git", icon: brandIcon(siGit), category: "devops", is_priority: false },
  { name: "Laravel Cloud", icon: brandIcon(siLaravel), category: "cloud", is_priority: false },
  { name: "Cloudflare R2", icon: brandIcon(siCloudflare), category: "storage", is_priority: false },
  { name: "AWS Lightsail", icon: awesomeIcon(faAws), category: "cloud", is_priority: false },
  { name: "Firebase", icon: brandIcon(siFirebase), category: "cloud", is_priority: false },
  { name: "JWT", icon: brandIcon(siJsonwebtokens), category: "auth", is_priority: false },
  { name: "OAuth", icon: lucideIcon(KeyRound), category: "auth", is_priority: false },
  { name: "REST", icon: lucideIcon(Workflow), category: "api", is_priority: false },
];
