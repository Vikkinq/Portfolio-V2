import type { IconData } from "@/lib/icons";

export default function PortfolioIcon({ icon, className = "size-4" }: { icon: IconData; className?: string }) {
  if (icon.kind === "lucide") {
    const Component = icon.component;
    return <Component className={className} aria-hidden="true" />;
  }

  return (
    <svg className={`fill-current ${className}`} viewBox={icon.viewBox} aria-hidden="true">
      {icon.paths.map((path) => <path key={path} d={path} />)}
    </svg>
  );
}
