"use client";

import { useState } from "react";
import ProjectCard from "@/components/ProjectCard";
import { profile } from "@/data/profile";

export default function ProjectCarousel() {
  const projects = profile.projects.slice(0, 3);
  const [active, setActive] = useState(0);

  return (
    <div>
      <div className="relative h-[390px] overflow-x-clip">
        {projects.map((project, index) => {
          const offset = (index - active + projects.length) % projects.length;
          const position = offset === 0 ? "center" : offset === 1 ? "right" : "left";

          return <ProjectCard key={project.name} {...project} position={position} onSelect={() => setActive(index)} />;
        })}
      </div>
    </div>
  );
}
