import { profile } from "@/data/profile";
import { faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { FileText, Link2 } from "lucide-react";
import { siGithub } from "simple-icons";
import PortfolioIcon from "@/components/PortfolioIcon";
import ThemeToggle from "@/components/ThemeToggle";
import { awesomeIcon, brandIcon, lucideIcon, type IconData } from "@/lib/icons";
import Image from "next/image";

const socialIcons: Record<string, IconData> = {
  GitHub: brandIcon(siGithub),
  LinkedIn: awesomeIcon(faLinkedin),
};

const focus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent";
const button = `inline-flex min-h-11 items-center gap-2 rounded-lg border border-ink bg-ink px-5 text-[13px] font-semibold text-white transition-colors hover:border-accent hover:bg-accent ${focus}`;
const social = `inline-flex h-9 items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium text-muted transition-colors hover:bg-soft hover:text-ink ${focus}`;

export default function Header() {
  return (
    <header className="relative mx-auto flex min-h-[100svh] w-full max-w-[720px] items-center py-16">
      <ThemeToggle />

      <div className="mx-auto grid w-full max-w-[640px] justify-items-center gap-6 text-center sm:grid-cols-[220px_minmax(0,1fr)] sm:items-center sm:justify-items-stretch sm:gap-10 sm:text-left">
        <div className="relative isolate size-28 after:pointer-events-none after:absolute after:inset-0 after:z-0 after:translate-x-[6px] after:translate-y-[6px] after:rounded-2xl after:border after:border-line after:content-[''] sm:aspect-[4/5] sm:size-auto sm:after:translate-x-[10px] sm:after:translate-y-[10px]">
          <div className="relative z-10 size-full overflow-hidden rounded-2xl bg-soft">
            <Image
              src={profile.photo}
              alt={`Portrait of ${profile.name}`}
              fill
              preload
              sizes="(min-width: 640px) 220px, 112px"
              className="object-cover object-top"
            />
          </div>
        </div>

        {/* Right column: introduction and CV actions */}
        <div>
          <p className="font-mono text-xs uppercase tracking-wide text-accent">{profile.headline}</p>
          <h1 className="mt-3 text-balance text-4xl font-bold leading-[1.1] tracking-[-0.04em] sm:text-5xl">
            {profile.name}
          </h1>
          <p className="mx-auto mt-4 max-w-prose text-[15px] leading-7 text-muted sm:mx-0">{profile.summary}</p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-4 sm:justify-start">
            <a className={button} href={profile.cv} target="_blank" rel="noreferrer">
              <FileText className="size-4" aria-hidden="true" /> View CV
            </a>

            <nav className="flex flex-wrap gap-1.5" aria-label="Contact and social links">
              {profile.links.map((item) => (
                <a key={item.label} className={social} href={item.href} target="_blank" rel="noreferrer">
                  <PortfolioIcon icon={socialIcons[item.label] ?? lucideIcon(Link2)} /> {item.label}
                </a>
              ))}
              {/* <a className={social} href={`mailto:${profile.email}`}>
                <Mail className="size-4" aria-hidden="true" /> Email
              </a> */}
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
