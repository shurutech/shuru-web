import type { CSSProperties } from "react";
import { cn } from "@/views/lib/cn";

/** Shared enter transition. Reduced motion drops the movement and the fade timing. */
const base =
  "transition-[opacity,transform] duration-500 ease-out motion-reduce:transform-none motion-reduce:transition-none";

/** Fade and rise 16px. Each element reveals once: `revealed` never goes back to false. */
export function riseClass(revealed: boolean, className?: string) {
  return cn(
    base,
    revealed ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
    className
  );
}

/** Fade and slide in from 24px right on desktop; a plain fade-up below 1024px. */
export function slideClass(revealed: boolean, className?: string) {
  return cn(
    base,
    revealed
      ? "translate-x-0 translate-y-0 opacity-100"
      : "translate-y-4 opacity-0 lg:translate-x-6 lg:translate-y-0",
    className
  );
}

export function delay(ms: number): CSSProperties {
  return { transitionDelay: `${ms}ms` };
}
