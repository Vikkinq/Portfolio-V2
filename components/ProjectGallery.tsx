"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import type { ProjectScreenshot } from "@/data/projects";

function galleryTileClass(index: number, count: number) {
  if (count === 3 && index === 0) return "col-span-2";
  return "";
}

export default function ProjectGallery({ name, screenshots }: { name: string; screenshots: ProjectScreenshot[] }) {
  const [active, setActive] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const openerRef = useRef<HTMLButtonElement>(null);
  const closeViewer = useCallback(() => {
    setActive(null);
    window.requestAnimationFrame(() => openerRef.current?.focus());
  }, []);

  useEffect(() => {
    if (active === null) return;
    dialogRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeViewer();
      if (event.key === "ArrowRight") setActive((index) => (index === null ? null : (index + 1) % screenshots.length));
      if (event.key === "ArrowLeft") setActive((index) => (index === null ? null : (index - 1 + screenshots.length) % screenshots.length));
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [active, closeViewer, screenshots.length]);

  if (screenshots.length === 0) return null;
  const previewCount = Math.min(screenshots.length, 4);
  const columns = screenshots.length === 1 ? "grid-cols-1" : "grid-cols-2";

  return (
    <>
      <div className={`grid ${columns} gap-2 sm:gap-3`}>
        {screenshots.slice(0, previewCount).map((screenshot, index) => {
          const covered = screenshots.length > 4 && index === 3;
          return (
            <button
              key={`${screenshot.src}-${index}`}
              type="button"
              onClick={(event) => {
                openerRef.current = event.currentTarget;
                setActive(index);
              }}
              aria-label={`View screenshot ${index + 1} of ${screenshots.length}: ${screenshot.alt}`}
              className={`group relative aspect-[16/10] min-w-0 overflow-hidden rounded-lg border border-line bg-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${galleryTileClass(index, screenshots.length)}`}
            >
              <Image
                src={screenshot.src}
                alt={screenshot.alt}
                fill
                sizes="(max-width: 640px) 90vw, (max-width: 900px) 45vw, 360px"
                className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
              {covered && (
                <span className="absolute inset-0 grid place-items-center bg-black/65 text-2xl font-bold text-white">
                  +{screenshots.length - 4}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {active !== null && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/80 p-3 sm:p-6" onMouseDown={(event) => {
          if (event.target === event.currentTarget) closeViewer();
        }}>
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={`${name} screenshot viewer`}
            tabIndex={-1}
            className="w-full max-w-6xl rounded-xl border border-line bg-surface p-3 text-ink shadow-2xl outline-none sm:p-4"
          >
            <div className="mb-3 flex items-center justify-between gap-4">
              <p className="min-w-0 truncate text-sm font-semibold" aria-live="polite">
                {name} · {active + 1} of {screenshots.length}
              </p>
              <button
                type="button"
                onClick={closeViewer}
                aria-label="Close screenshot viewer"
                className="grid size-9 shrink-0 place-items-center rounded-md border border-line bg-soft hover:bg-line focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>

            <div className="relative grid h-[min(72vh,800px)] min-h-0 place-items-center overflow-hidden rounded-lg bg-black/20">
              <Image
                src={screenshots[active].src}
                alt={screenshots[active].alt}
                fill
                sizes="(max-width: 1280px) 96vw, 1152px"
                className="object-contain"
                priority
              />
            </div>

            {screenshots.length > 1 && (
              <div className="mt-3 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setActive((index) => (index === null ? null : (index - 1 + screenshots.length) % screenshots.length))}
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-md border border-line bg-surface px-3 text-xs font-semibold hover:bg-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <ArrowLeft className="size-3.5" aria-hidden="true" /> Previous
                </button>
                <span className="text-xs text-muted">Use ← and → to browse</span>
                <button
                  type="button"
                  onClick={() => setActive((index) => (index === null ? null : (index + 1) % screenshots.length))}
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-md border border-line bg-surface px-3 text-xs font-semibold hover:bg-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  Next <ArrowRight className="size-3.5" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
