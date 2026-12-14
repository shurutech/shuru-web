import { cva } from "class-variance-authority";
import {
  createElement,
  forwardRef,
  type ComponentPropsWithRef,
  type ComponentPropsWithoutRef,
  type CSSProperties,
  type ElementType,
  type MouseEvent,
  type ReactElement,
  type ReactNode,
  type Ref,
} from "react";
import { cn } from "@/views/lib/cn";

export const VARIANT_TAG_MAP = {
  display: "h1",
  h1: "h2",
  h2: "h2",
  h3: "h3",
  h4: "h3",
  h5: "h4",
  stat: "p",
  subtitle: "p",
  lead: "p",
  quote: "blockquote",
  body: "p",
  "body-sm": "p",
  caption: "span",
  eyebrow: "span",
  index: "span",
} as const;

export type TextVariant = keyof typeof VARIANT_TAG_MAP;

export type TextColor =
  | "navy"
  | "slate"
  | "muted"
  | "teal"
  | "teal-light"
  | "yellow"
  | "white"
  | "footer"
  | "inherit";

type TextWeight = "regular" | "medium" | "semibold" | "bold";

const HEADING_VARIANTS = new Set<TextVariant>([
  "display",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
]);

const COLOR_CLASS: Record<TextColor, string> = {
  navy: "text-navy", // #0B1A3F
  slate: "text-slate", // #5B6478
  muted: "text-muted", // #8A92A3
  teal: "text-teal", // #1A9AAE
  "teal-light": "text-teal-light", // #4FC3D6
  yellow: "text-yellow", // #FFC94D
  white: "text-white", // #FFFFFF
  footer: "text-footer", // #C5CAD6
  inherit: "text-inherit",
};

const WEIGHT_CLASS: Record<TextWeight, string> = {
  regular: "font-normal",
  medium: "font-medium",
  semibold: "font-semibold",
  bold: "font-bold",
};

const ALIGN_CLASS = {
  left: "text-left",
  center: "text-center",
  right: "text-right",
} as const;

const CLAMP_CLASS = {
  1: "line-clamp-1",
  2: "line-clamp-2",
  3: "line-clamp-3",
  4: "line-clamp-4",
} as const;

export type TextSize = 12 | 13 | 14 | 15 | 16 | 18 | 20 | 22 | 24;

const SIZE_CLASS: Record<TextSize, string> = {
  12: "text-[12px] leading-[1.4] md:text-[12px] lg:text-[12px]",
  13: "text-[13px] leading-[1.4] md:text-[13px] lg:text-[13px]",
  14: "text-[14px] leading-[1.5] md:text-[14px] lg:text-[14px]",
  15: "text-[15px] leading-[1.5] md:text-[15px] lg:text-[15px]",
  16: "text-[16px] leading-[1.6] md:text-[16px] lg:text-[16px]",
  18: "text-[18px] leading-[1.5] md:text-[18px] lg:text-[18px]",
  20: "text-[20px] leading-[1.4] md:text-[20px] lg:text-[20px]",
  22: "text-[22px] leading-[1.35] md:text-[22px] lg:text-[22px]",
  24: "text-[24px] leading-[1.3] md:text-[24px] lg:text-[24px]",
};

const textVariants = cva("m-0 min-w-0", {
  variants: {
    variant: {
      display: cn(
        "font-heading font-bold leading-[1.02] tracking-[-0.03em] text-navy",
        "text-[40px] md:text-[48px] lg:text-[60px]"
      ),
      h1: cn(
        "font-heading font-bold leading-[1.05] tracking-[-0.025em] text-navy",
        "text-[34px] md:text-[40px] lg:text-[48px]"
      ),
      h2: cn(
        "font-heading font-bold leading-[1.1] tracking-[-0.02em] text-navy",
        "text-[28px] md:text-[32px] lg:text-[36px]"
      ),
      h3: cn(
        "font-heading font-bold leading-[1.2] tracking-[-0.015em] text-navy",
        "text-[22px] md:text-[26px] lg:text-[28px]"
      ),
      h4: cn(
        "font-heading font-bold leading-[1.25] tracking-[-0.01em] text-navy",
        "text-[20px] md:text-[22px] lg:text-[24px]"
      ),
      h5: cn(
        "font-heading font-bold leading-[1.3] tracking-[-0.01em] text-navy",
        "text-[18px] md:text-[19px] lg:text-[20px]"
      ),
      stat: cn(
        "font-heading font-bold leading-none tracking-[-0.02em] text-white",
        "text-[36px] md:text-[40px] lg:text-[44px]"
      ),
      subtitle: cn(
        "font-heading font-semibold leading-[1.3] tracking-[-0.01em] text-navy",
        "text-[18px] md:text-[20px] lg:text-[22px]"
      ),
      lead: cn(
        "font-body font-normal leading-[1.6] tracking-normal text-slate",
        "text-[17px] md:text-[18px] lg:text-[18px]"
      ),
      quote: cn(
        "font-body font-normal leading-[1.5] tracking-normal text-white",
        "text-[18px] md:text-[19px] lg:text-[20px]"
      ),
      body: cn(
        "font-body font-normal leading-[1.6] tracking-normal text-slate",
        "text-[15px] md:text-[16px] lg:text-[16px]"
      ),
      "body-sm": cn(
        "font-body font-normal leading-[1.5] tracking-normal text-slate",
        "text-[14px] md:text-[14px] lg:text-[15px]"
      ),
      caption: cn(
        "font-body font-normal leading-[1.4] tracking-normal text-muted",
        "text-[12px] md:text-[13px] lg:text-[13px]"
      ),
      eyebrow: cn(
        "font-body font-semibold uppercase leading-[1.3] tracking-[0.14em] text-teal",
        "text-[11px] md:text-[12px] lg:text-[13px]"
      ),
      index: cn(
        "font-body font-semibold leading-none tracking-[0.04em] text-teal",
        "text-[12px] md:text-[13px] lg:text-[13px]"
      ),
    },
  },
  defaultVariants: {
    variant: "body",
  },
});

type TextOwnProps<T extends ElementType> = {
  as?: T;
  variant?: TextVariant;
  /** Token name, or any CSS color such as `#fff`, `rgb()`, or `var(--x)`. */
  color?: TextColor | (string & {});
  weight?: TextWeight;
  align?: "left" | "center" | "right";
  uppercase?: boolean;
  truncate?: boolean;
  lineClamp?: 1 | 2 | 3 | 4;
  /** Defaults to true for display and h1–h5. */
  balance?: boolean;
  /** Per-letter teal → yellow → white sweep. String children only. */
  gradient?: boolean;
  /** Fixed size at every breakpoint. Overrides the variant's responsive size. */
  size?: TextSize;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  onClick?: (event: MouseEvent<HTMLElement>) => void;
  className?: string;
  children: ReactNode;
};

export type TextProps<T extends ElementType = "p"> = TextOwnProps<T> &
  Omit<ComponentPropsWithoutRef<T>, "color" | keyof TextOwnProps<T>>;

function isTextColor(value: string): value is TextColor {
  return value in COLOR_CLASS;
}

function GradientLetters({ text }: { text: string }) {
  return (
    <span aria-hidden="true">
      {Array.from(text).map((char, index) =>
        char === " " ? (
          <span key={index} className="inline-block w-[0.33em]">
            {"\u00A0"}
          </span>
        ) : (
          <span
            key={index}
            className="shuru-text-sweep inline-block"
            style={{ animationDelay: `${index * 45}ms` }}
          >
            {char}
          </span>
        )
      )}
    </span>
  );
}

type TextComponent = <T extends ElementType = "p">(
  props: TextProps<T> & { ref?: ComponentPropsWithRef<T>["ref"] }
) => ReactElement | null;

export const Text = forwardRef(function Text(
  {
    as,
    variant = "body",
    color,
    weight,
    align,
    uppercase,
    truncate = false,
    lineClamp,
    balance,
    gradient = false,
    size,
    leftIcon,
    rightIcon,
    onClick,
    className,
    style,
    children,
    ...rest
  }: TextOwnProps<ElementType> & {
    style?: CSSProperties;
  } & Record<string, unknown>,
  ref: Ref<HTMLElement>
) {
  const tag = (as ?? VARIANT_TAG_MAP[variant]) as ElementType;
  const shouldBalance = balance ?? HEADING_VARIANTS.has(variant);
  const colorOverride =
    color && isTextColor(color) ? COLOR_CLASS[color] : undefined;
  const customColor = color && !isTextColor(color) ? { color } : undefined;
  const hasIcon = leftIcon != null || rightIcon != null;

  const classes = cn(
    textVariants({ variant }),
    colorOverride,
    weight && WEIGHT_CLASS[weight],
    align && ALIGN_CLASS[align],
    size && SIZE_CLASS[size],
    uppercase && "uppercase",
    lineClamp ? CLAMP_CLASS[lineClamp] : truncate && "truncate",
    shouldBalance && "text-balance",
    hasIcon && "inline-flex items-center gap-1",
    className
  );

  const label =
    gradient && typeof children === "string" ? (
      <GradientLetters text={children} />
    ) : (
      children
    );

  const content = (
    <>
      {leftIcon != null ? (
        <span aria-hidden="true" className="inline-flex shrink-0">
          {leftIcon}
        </span>
      ) : null}
      {label}
      {rightIcon != null ? (
        <span aria-hidden="true" className="inline-flex shrink-0">
          {rightIcon}
        </span>
      ) : null}
    </>
  );

  return createElement(
    tag,
    {
      ...rest,
      ...(tag === "button" && rest.type == null ? { type: "button" } : null),
      ref,
      className: classes,
      style: { ...style, ...customColor } as CSSProperties,
      onClick,
      ...(gradient && typeof children === "string"
        ? { "aria-label": children }
        : null),
    },
    content
  );
} as never) as unknown as TextComponent;

const HEADING_VARIANT: Record<1 | 2 | 3 | 4 | 5 | 6, TextVariant> = {
  1: "display",
  2: "h1",
  3: "h2",
  4: "h3",
  5: "h4",
  6: "h5",
};

type HeadingTag = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";

export function Heading<L extends 1 | 2 | 3 | 4 | 5 | 6>({
  level,
  variant,
  ...props
}: { level: L } & Omit<TextProps<HeadingTag>, "as" | "variant"> & {
    variant?: TextVariant;
  }) {
  const tag = `h${level}` as HeadingTag;
  return (
    <Text as={tag} variant={variant ?? HEADING_VARIANT[level]} {...props} />
  );
}

export function Paragraph(props: Omit<TextProps<"p">, "as">) {
  return <Text as="p" variant="body" {...props} />;
}

export default Text;
