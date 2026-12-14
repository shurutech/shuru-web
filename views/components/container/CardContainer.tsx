import { cn } from "@/views/lib/cn";
import type { ElementType, ReactNode } from "react";

type Variant = "filled" | "outlined" | "bordered";
type Padding = "none" | "md" | "lg";

const variantClass: Record<Variant, string> = {
  filled: "bg-white text-navy",
  outlined: "bg-transparent border border-white/20",
  bordered:
    "border border-border-grey bg-white text-navy transition-colors duration-[250ms] hover:border-navy",
};

const paddingClass: Record<Padding, string> = {
  none: "p-0",
  md: "p-6", // 24px — case-study body
  lg: "p-8", // 32px — service / consulting cards
};

// Bordered cards default to no padding (image flush to edges)
const defaultPadding: Record<Variant, Padding> = {
  filled: "lg",
  outlined: "lg",
  bordered: "none",
};

type CardContainerProps = {
  children: ReactNode;
  as?: ElementType;
  variant?: Variant;
  padding?: Padding;
  /** Lift on hover (translateY -4px + shadow) */
  interactive?: boolean;
  href?: string;
  className?: string;
};

export function CardContainer({
  children,
  as,
  variant = "filled",
  padding,
  interactive = false,
  href,
  className = "",
}: CardContainerProps) {
  const Tag: ElementType = as ?? (href ? "a" : "div");

  return (
    <Tag
      href={href}
      className={cn(
        "relative box-border flex min-w-0 flex-col gap-[22px] overflow-hidden rounded-none no-underline",
        variantClass[variant],
        paddingClass[padding ?? defaultPadding[variant]],
        interactive &&
          "transition-[transform,box-shadow] duration-[350ms] ease-in-out hover:-translate-y-1 hover:shadow-card",
        className,
      )}
    >
      {children}
    </Tag>
  );
}

/*
Usage:

// Services: two white cards side by side, 24px gap
<div className="flex flex-wrap gap-6">
  <CardContainer className="flex-[1_1_340px]">...</CardContainer>
  <CardContainer className="flex-[1_1_340px]">...</CardContainer>
</div>

// Consulting strip
<CardContainer variant="outlined" className="flex-row flex-wrap items-center justify-between gap-x-10 gap-y-5">
  ...
</CardContainer>

// Case study card
<CardContainer variant="bordered" href="/work/gfp" className="gap-0">
  <div className="h-[180px] bg-cover" />
  <div className="flex flex-1 flex-col gap-2.5 p-6">...</div>
</CardContainer>
*/
