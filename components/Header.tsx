import { profile } from "@/data/profile";
import { faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { Download, Eye, Link2, Mail } from "lucide-react";
import { siGithub } from "simple-icons";
import PortfolioIcon from "@/components/PortfolioIcon";
import { awesomeIcon, brandIcon, lucideIcon, type IconData } from "@/lib/icons";

const socialIcons: Record<string, IconData> = {
  GitHub: brandIcon(siGithub),
  LinkedIn: awesomeIcon(faLinkedin),
};

const focus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent";
const link = `inline-flex items-center gap-1.5 underline decoration-line underline-offset-[5px] transition-colors hover:text-accent hover:decoration-current ${focus}`;
const button = `inline-flex min-h-11 items-center justify-center gap-2 rounded-[7px] border px-5 text-[13px] font-semibold transition-colors ${focus}`;

export default function Header() {
  return (
    <header className="flex min-h-[70svh] items-center justify-center py-12 max-[560px]:min-h-0 max-[560px]:py-8">
      <div className="grid w-full max-w-[700px] grid-cols-[240px_minmax(0,1fr)] items-center gap-[clamp(28px,6vw,52px)] max-[560px]:grid-cols-1 max-[560px]:gap-6 max-[560px]:text-center">
        {/* Portrait with print-style crop marks. Swap the svg for next/image when ready. */}
        <div
          className="relative aspect-[4/5] w-full justify-self-center p-2.5 max-[560px]:w-[min(52vw,205px)]"
          role="img"
          aria-label={`Portrait placeholder for ${profile.name}`}
        >
          <span aria-hidden="true" className="absolute left-0 top-0 size-4 border-l border-t border-ink" />
          <span aria-hidden="true" className="absolute bottom-0 right-0 size-4 border-b border-r border-ink" />
          <svg className="h-full w-full bg-soft fill-[#d9dde1]" viewBox="0 0 180 220" aria-hidden="true">
            <circle cx="90" cy="82" r="36" />
            <path d="M24 220c4-52 30-80 66-80s62 28 66 80" />
          </svg>
        </div>

        <div>
          <h1 className="text-balance text-[clamp(2.1rem,6vw,3rem)] font-bold leading-[1.1] tracking-[-0.04em]">
            {profile.name}
          </h1>
          <p className="mt-2 font-semibold text-accent">{profile.headline}</p>
          <p className="mt-3 max-w-[430px] text-[15px] leading-7 text-muted max-[560px]:mx-auto">{profile.summary}</p>

          <div className="mt-6 flex flex-wrap gap-3 max-[560px]:justify-center">
            <a
              className={`${button} border-ink bg-ink text-white hover:border-accent hover:bg-accent`}
              href={profile.cv}
              download
            >
              <Download className="size-4" aria-hidden="true" /> Download CV
            </a>
            <a className={`${button} border-line hover:border-ink`} href={profile.cv} target="_blank" rel="noreferrer">
              <Eye className="size-4" aria-hidden="true" /> Preview CV
            </a>
          </div>

          <nav
            className="mt-6 flex flex-wrap gap-x-5 gap-y-2 border-t border-line pt-4 text-[13px] max-[560px]:justify-center"
            aria-label="Contact and social links"
          >
            {profile.links.map((item) => (
              <a key={item.label} className={link} href={item.href} target="_blank" rel="noreferrer">
                <PortfolioIcon icon={socialIcons[item.label] ?? lucideIcon(Link2)} /> {item.label}
              </a>
            ))}
            <a className={link} href={`mailto:${profile.email}`}>
              <Mail className="size-4" aria-hidden="true" /> Email
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
