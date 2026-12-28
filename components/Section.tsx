import type { ReactNode } from "react";

export default function Section({
  number,
  title,
  action,
  children,
}: {
  number: string;
  title: string;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="py-8 sm:py-10" id={title.toLowerCase().replaceAll(" ", "-")}>
      <div className="mb-5 flex items-center justify-between gap-3 sm:mb-6">
        <h2 className="flex items-center gap-2 text-xl font-bold leading-tight tracking-[-0.035em] sm:text-2xl">
          <span className="font-medium text-muted">{number} - </span>
          {title}
        </h2>
        {action}
      </div>
      {children}
    </section>
  );
}
