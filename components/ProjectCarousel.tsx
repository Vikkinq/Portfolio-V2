"use client";

import { useState } from "react";
import ProjectCard from "@/components/ProjectCard";
import type { Project } from "@/data/projects";

const motion =
  "motion-safe:transition-[translate,rotate,scale,box-shadow] motion-safe:duration-500 motion-safe:ease-[cubic-bezier(0.34,1.56,0.64,1)]";

const positions = {
  front: "z-10 hover:-translate-y-2 hover:scale-[1.03] hover:shadow-[0_22px_45px_rgba(0,0,0,0.14)]",
  right:
    "translate-x-[42%] translate-y-4 rotate-4 hover:translate-x-[48%] hover:translate-y-1 hover:rotate-6 hover:shadow-xl focus-within:translate-x-[48%] focus-within:translate-y-1",
  left: "-translate-x-[42%] translate-y-4 -rotate-4 hover:-translate-x-[48%] hover:translate-y-1 hover:-rotate-6 hover:shadow-xl focus-within:-translate-x-[48%] focus-within:translate-y-1",
};

export default function ProjectCarousel({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState(0);
  const count = projects.length;
  if (!count) return null;
  if (count === 1) return <ProjectCard project={projects[0]} />;

  return (
    <>
      <div data-theme-motion className="grid min-w-0 grid-cols-1 gap-4 md:hidden">
        {projects.map((project) => (
          <div key={project.name} className="motion-safe:transition-[scale] motion-safe:active:scale-[0.98]">
            <ProjectCard project={project} />
          </div>
        ))}
      </div>
      <div data-theme-motion className="hidden md:block" role="group" aria-label="Featured projects">
        <div className="isolate grid grid-cols-1 justify-items-center py-5">
          {projects.map((project, index) => {
            const offset = (index - active + count) % count;
            const position = offset === 0 ? positions.front : offset === 1 ? positions.right : positions.left;
            return (
              <div
                key={project.name}
                tabIndex={-1}
                role="group"
                aria-label={project.name}
                className={`group relative col-start-1 row-start-1 w-1/2 rounded-2xl focus-visible:outline-2 focus-visible:outline-accent ${motion} ${position}`}
              >
                <div
                  inert={offset !== 0}
                  className={`h-full transition-opacity duration-300 ${
                    offset ? "opacity-60 group-hover:opacity-90 group-focus-within:opacity-90" : ""
                  }`}
                >
                  <ProjectCard project={project} />
                </div>
                {offset !== 0 && (
                  <button
                    type="button"
                    aria-label={`Show ${project.name}`}
                    className="absolute inset-0 cursor-pointer rounded-2xl focus-visible:outline-2 focus-visible:outline-accent"
                    onClick={(event) => {
                      event.currentTarget.parentElement?.focus({ preventScroll: true });
                      setActive(index);
                    }}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
