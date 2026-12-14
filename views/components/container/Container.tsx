import { cn } from "@/views/lib/cn";
import { createElement, type ElementType, type ReactNode } from "react";

type Spacing = "none" | "sm" | "md" | "lg";

const spacingY: Record<Spacing, string> = {
  none: "",
  sm: "py-[88px]",
  md: "py-[104px]",
  lg: "py-[120px]",
};

type ContainerProps = {
  children: ReactNode;
  /** Render as a different element (div, header, footer, nav...) */
  as?: ElementType;
  /** Vertical section padding. Defaults to none, so it also works inside the header. */
  spacing?: Spacing;
  className?: string;
};

export function Container({
  children,
  as = "div",
  spacing = "none",
  className,
}: ContainerProps) {
  return createElement(
    as,
    {
      className: cn(
        "mx-auto box-border w-full max-w-[1240px] px-[clamp(20px,4vw,40px)]",
        spacingY[spacing],
        className
      ),
    },
    children
  );
}
