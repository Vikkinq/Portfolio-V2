import Image from "next/image";
import { getProjectScreenshots, type Project } from "@/data/projects";

export default function ProjectCard({ project }: { project: Project }) {
  const hidden = project.tech.length - 4;
  const cover = getProjectScreenshots(project)[0];

  return (
    <article className="flex h-full min-w-0 flex-col rounded-2xl border border-line bg-surface p-5 shadow-[0_6px_24px_var(--theme-shadow)] [overflow-wrap:anywhere] sm:p-6">
      {cover && (
        <div className="relative mb-4 aspect-[16/10] max-h-52 w-full overflow-hidden rounded-lg bg-soft">
          <Image
            src={cover.src}
            alt={cover.alt}
            fill
            sizes="(max-width: 767px) 90vw, (max-width: 1200px) 40vw, 360px"
            className="object-contain"
          />
        </div>
      )}
      <h3 className="text-xl font-bold tracking-tight">{project.name}</h3>
      <p className="mt-2 line-clamp-3 text-sm leading-6 text-muted">{project.description}</p>

      <ul
        className="mt-4 flex flex-wrap gap-1.5 font-mono text-[11px] uppercase tracking-wide text-muted"
        aria-label="Main technologies"
      >
        {project.tech.slice(0, 4).map((tag) => (
          <li key={tag} className="rounded border border-line px-2 py-0.5">
            {tag}
          </li>
        ))}
        {hidden > 0 && <li className="px-1 py-0.5">+{hidden}</li>}
      </ul>

      <div className="mt-auto flex flex-wrap gap-x-5 gap-y-3 pt-5">
        {project.links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            target={link.external ? "_blank" : undefined}
            rel={link.external ? "noreferrer" : undefined}
            className="min-w-0 text-sm font-semibold underline decoration-line underline-offset-4 hover:text-accent"
          >
            {link.label}
          </a>
        ))}
      </div>
    </article>
  );
}
