import PortfolioIcon from "@/components/PortfolioIcon";
import { stacks } from "@/data/stacks";

export default function StackSummary() {
  return (
    <section className="mt-7 border-t border-line pt-6" aria-labelledby="stack-title">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h3 id="stack-title" className="text-lg font-bold tracking-[-0.025em]">
          Stack
        </h3>
      </div>
      <ul className="flex flex-wrap gap-x-2 gap-y-2" aria-label="Priority technologies">
        {stacks
          .filter((stack) => stack.is_priority)
          .map((stack) => (
            <li
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border border-line px-2 py-1 text-sm font-semibold"
              key={stack.name}
            >
              <PortfolioIcon icon={stack.icon} className="size-4 shrink-0 text-muted" />
              {stack.name}
            </li>
          ))}
      </ul>
    </section>
  );
}
