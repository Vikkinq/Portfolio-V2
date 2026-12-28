import Image from "next/image";
import { CircleDot, CodeXml } from "lucide-react";
import { profile } from "@/data/profile";

type Props = (typeof profile.projects)[number] & {
  icon?: string; // optional: image path, e.g. "/icons/ubra.png"
  href?: string; // optional: live site or repo
  position: "left" | "center" | "right";
  onSelect: () => void;
};

const positions = {
  center: "z-20 translate-y-0 rotate-0 hover:-translate-y-2",
  left: "z-10 -translate-x-[14%] translate-y-10 -rotate-[14deg] grayscale hover:translate-y-6 sm:-translate-x-[46%]",
  right: "z-10 translate-x-[14%] translate-y-10 rotate-[14deg] grayscale hover:translate-y-6 sm:translate-x-[46%]",
};

export default function ProjectCard({ name, description, tech, status, icon, href, position, onSelect }: Props) {
  const selected = position === "center";

  return (
    <article
      className={`absolute inset-x-0 top-6 mx-auto min-h-[280px] w-[min(80%,330px)] rounded-2xl border border-line bg-white p-5 shadow-[0_12px_40px_rgba(0,0,0,0.09)] transition-all duration-500 ease-out motion-reduce:transition-none ${positions[position]}`}
    >
      {selected && href ? (
        <a
          href={href}
          target="_blank"
          rel="noreferrer"
          aria-label={`Open ${name}`}
          className="absolute inset-0 z-10 cursor-pointer rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        />
      ) : !selected ? (
        <button
          type="button"
          onClick={onSelect}
          aria-label={`Show ${name}`}
          className="absolute inset-0 z-10 cursor-pointer rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        />
      ) : null}

      <div
        className={`flex min-h-[238px] flex-col transition-opacity duration-500 ${selected ? "" : "opacity-55"}`}
        inert={!selected}
      >
        <div className="flex flex-wrap gap-1.5 font-mono text-[10px] uppercase">
          <span className="inline-flex items-center gap-1 rounded-full bg-neutral-900 px-2.5 py-0.5 text-white">
            <CircleDot className="size-3" aria-hidden="true" /> {status}
          </span>
          {tech.slice(0, 2).map((item) => (
            <span key={item} className="rounded-full border border-line px-2 py-0.5 text-muted">
              {item}
            </span>
          ))}
        </div>

        <div className="mt-4 flex items-center gap-3">
          {icon ? (
            <Image src={icon} alt="" width={48} height={48} className="size-12 rounded-xl object-cover" />
          ) : (
            <span
              aria-hidden="true"
              className="grid size-12 shrink-0 place-items-center rounded-xl bg-neutral-900 text-xl font-bold text-white"
            >
              <CodeXml className="size-6" aria-hidden="true" />
            </span>
          )}
          <h3 className="font-mono text-base leading-snug">{name}</h3>
        </div>

        <p className="mt-3 line-clamp-3 text-sm leading-6 text-muted">{description}</p>

      </div>
    </article>
  );
}
