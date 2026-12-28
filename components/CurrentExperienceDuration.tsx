"use client";

import { startTransition, useEffect, useState } from "react";
import { formatExperienceDuration } from "@/data/experiences";

export default function CurrentExperienceDuration({ startDate }: { startDate: string }) {
  const [duration, setDuration] = useState<string | null>(null);

  useEffect(() => {
    function updateDuration() {
      const value = formatExperienceDuration(startDate, new Date());
      startTransition(() => setDuration(value));
    }

    updateDuration();
    const interval = window.setInterval(updateDuration, 60 * 60 * 1000);
    return () => window.clearInterval(interval);
  }, [startDate]);

  return duration ? <span>{duration}</span> : null;
}
