import type { LucideIcon } from "lucide-react";

export type IconData =
  | { kind: "path"; viewBox: string; paths: string[] }
  | { kind: "lucide"; component: LucideIcon };

export function brandIcon(icon: { path: string }): IconData {
  return { kind: "path", viewBox: "0 0 24 24", paths: [icon.path] };
}

export function awesomeIcon(icon: { icon: readonly [number, number, unknown, unknown, string | string[]] }): IconData {
  const [width, height, , , paths] = icon.icon;
  return { kind: "path", viewBox: `0 0 ${width} ${height}`, paths: Array.isArray(paths) ? paths : [paths] };
}

export function lucideIcon(component: LucideIcon): IconData {
  return { kind: "lucide", component };
}
