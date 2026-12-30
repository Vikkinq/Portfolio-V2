"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import { observeScrollReveal } from "@/lib/scroll-reveal";

export default function ScrollReveal({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!rootRef.current) return;
    return observeScrollReveal(rootRef.current);
  }, []);

  return <div ref={rootRef} className="contents">{children}</div>;
}
