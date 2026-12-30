import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import ProjectGallery from "@/components/ProjectGallery";
import { featuredProjects, getProjectScreenshots } from "@/data/projects";
import PageEntrance from "@/components/PageEntrance";

const projects = featuredProjects.filter((project) => project.slug);

export default function ProjectsPage() {
  return (
    <PageEntrance>
    <main className="mx-auto w-[calc(100%-48px)] max-w-[760px] pt-10 pb-12 max-[560px]:w-[calc(100%-36px)] max-[560px]:pt-8">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-5">
        <h1 className="text-3xl font-bold leading-tight tracking-[-0.04em] sm:text-4xl">Projects</h1>
        <Link
          href="/"
          className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-md border border-line bg-surface px-3 text-xs font-medium text-ink transition-colors hover:bg-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <ArrowLeft className="size-3" aria-hidden="true" /> Back to home
        </Link>
      </div>

      <div className="divide-y divide-line">
        {projects.map((project) => {
          const screenshots = getProjectScreenshots(project);
          return (
            <article id={project.slug} key={project.slug} className="scroll-mt-8 py-8 first:pt-7 sm:py-10">
              <h2 className="text-2xl font-bold leading-tight tracking-[-0.035em] sm:text-3xl">{project.name}</h2>
              <p className="mt-3 max-w-prose text-sm leading-6 text-muted sm:text-[15px] sm:leading-7">{project.description}</p>
              {project.contribution && (
                <p className="mt-3 max-w-prose text-sm leading-6 sm:text-[15px] sm:leading-7">
                  <span className="font-semibold">My contribution: </span>{project.contribution}
                </p>
              )}
              {screenshots.length > 0 && (
                <div className="mt-5">
                  <ProjectGallery name={project.name} screenshots={screenshots} />
                </div>
              )}
              <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3">
                {project.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noreferrer" : undefined}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold underline decoration-line underline-offset-4 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                  >
                    {link.label}
                    {link.external ? <ArrowUpRight className="size-3.5" aria-hidden="true" /> : null}
                  </a>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </main>
    </PageEntrance>
  );
}
