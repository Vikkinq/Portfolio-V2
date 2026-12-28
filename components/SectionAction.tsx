import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function SectionAction({ label }: { label: string }) {
  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      className="uppercase tracking-wide"
      disabled
      aria-label={`${label} coming later`}
    >
      {label} <ArrowRight className="size-3" aria-hidden="true" />
    </Button>
  );
}
