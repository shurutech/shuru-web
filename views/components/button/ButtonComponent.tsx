"use client";

import { cva, type VariantProps } from "class-variance-authority";
import Link from "next/link";
import {
  forwardRef,
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from "react";
import { cn } from "@/views/lib/cn";
import { SvgIcon } from "../icons/SvgIcon";
import { images } from "@/values/images";

const buttonVariants = cva(
  "group box-border inline-flex items-center justify-center gap-2 rounded-none border border-solid border-transparent font-sans leading-none no-underline transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "bg-brand-yellow text-brand-navy hover:bg-brand-navy hover:text-white focus-visible:outline-brand-navy",
        outline:
          "border-[1.5px] border-brand-navy bg-white text-brand-navy hover:border-brand-navy hover:bg-brand-navy hover:text-white focus-visible:outline-brand-navy",
        "outline-inverse":
          "border-[1.5px] border-white/60 bg-transparent text-white hover:bg-white hover:text-brand-navy focus-visible:outline-white",
        chip: "h-10 border border-border-grey bg-white px-5 font-medium text-[14px] normal-case tracking-normal text-brand-navy hover:border-brand-navy aria-pressed:border-brand-navy aria-pressed:bg-brand-navy aria-pressed:text-white focus-visible:outline-brand-navy",
        link: "h-auto border-0 bg-transparent p-0 text-[12px] text-brand-yellow hover:underline hover:underline-offset-4 focus-visible:outline-brand-yellow",
        icon: "aspect-square border-transparent bg-transparent p-0 text-brand-navy hover:bg-brand-navy/5 focus-visible:outline-brand-navy",
      },
      size: {
        sm: "h-9 px-4 text-[12px]",
        md: "h-11 px-6 text-[13px]",
        lg: "h-14 px-8 text-[13px]",
      },
      fullWidth: {
        true: "w-full",
        false: "",
      },
      uppercase: {
        true: "font-bold uppercase tracking-[0.12em]",
        false: "min-w-64 font-medium normal-case tracking-normal",
      },
    },
    compoundVariants: [
      {
        variant: "chip",
        class:
          "h-10 min-w-0 px-5 font-medium text-[14px] normal-case tracking-normal",
      },
      {
        variant: "link",
        class: "h-auto min-w-0 px-0 py-0 text-[12px]",
      },
      {
        variant: "icon",
        size: "sm",
        class: "h-9 w-9 min-w-0 px-0",
      },
      {
        variant: "icon",
        size: "md",
        class: "h-11 w-11 min-w-0 px-0",
      },
      {
        variant: "icon",
        size: "lg",
        class: "h-14 w-14 min-w-0 px-0",
      },
    ],
    defaultVariants: {
      variant: "primary",
      size: "md",
      uppercase: true,
      fullWidth: false,
    },
  }
);

type ButtonVariant = NonNullable<
  VariantProps<typeof buttonVariants>["variant"]
>;

type ButtonOwnProps = {
  size?: "sm" | "md" | "lg";
  withArrow?: boolean;
  selected?: boolean;
  uppercase?: boolean;
  fullWidth?: boolean;
  loading?: boolean;
  disabled?: boolean;
  href?: string;
  leftIcon?: ReactNode;
  children?: ReactNode;
  /** Used by the link variant. Any CSS color. Defaults to brand yellow. */
  color?: string;
  className?: string;
  onClick?: (event: MouseEvent<HTMLElement>) => void;
};

type LabeledButton = ButtonOwnProps & {
  variant?: Exclude<ButtonVariant, "icon">;
  "aria-label"?: string;
};

type IconButton = ButtonOwnProps & {
  variant: "icon";
  "aria-label": string;
};

type VisualProps = LabeledButton | IconButton;

type ButtonElementProps = VisualProps &
  Omit<
    ButtonHTMLAttributes<HTMLButtonElement>,
    keyof VisualProps | "aria-label"
  > & { href?: undefined };

type AnchorElementProps = VisualProps &
  Omit<
    AnchorHTMLAttributes<HTMLAnchorElement>,
    keyof VisualProps | "aria-label"
  > & { href: string };

export type ButtonProps = ButtonElementProps | AnchorElementProps;

function isExternalHref(href: string) {
  return /^https?:\/\//i.test(href);
}

function Spinner() {
  return (
    <span
      aria-hidden="true"
      className="h-3.5 w-3.5 shrink-0 animate-spin rounded-full border-2 border-current border-r-transparent"
    />
  );
}

export const Button = forwardRef<
  HTMLButtonElement | HTMLAnchorElement,
  ButtonProps
>(function Button(
  {
    variant = "primary",
    size = "md",
    withArrow,
    selected = false,
    uppercase = true,
    fullWidth = false,
    loading = false,
    disabled = false,
    href,
    leftIcon,
    children,
    color,
    className,
    type = "button",
    onClick,
    ...rest
  },
  ref
) {
  const isDisabled = disabled || loading;
  const showArrow = (withArrow ?? variant === "link") && variant !== "icon";
  const classes = cn(
    buttonVariants({ variant, size, fullWidth, uppercase }),
    isDisabled && "pointer-events-none opacity-50",
    className
  );
  const style = variant === "link" && color ? { color } : undefined;

  const content = (
    <>
      {loading ? <Spinner /> : variant === "icon" ? null : leftIcon}
      {variant === "icon"
        ? loading
          ? null
          : (children ?? leftIcon)
        : children}
      {showArrow ? (
        <SvgIcon
          src={images.rightArrowDotted}
          className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
        />
      ) : null}
    </>
  );

  const shared = {
    className: classes,
    style,
    "aria-busy": loading || undefined,
    "aria-pressed": variant === "chip" ? selected : undefined,
  };

  if (href) {
    const anchorProps = rest as AnchorHTMLAttributes<HTMLAnchorElement>;
    const external = isExternalHref(href);
    const useNativeAnchor =
      external || href.startsWith("mailto:") || href.startsWith("tel:");
    const anchor = {
      ...anchorProps,
      ...shared,
      ref: ref as React.Ref<HTMLAnchorElement>,
      href,
      "aria-disabled": isDisabled || undefined,
      tabIndex: isDisabled ? -1 : anchorProps.tabIndex,
      onClick: (event: MouseEvent<HTMLAnchorElement>) => {
        if (isDisabled) {
          event.preventDefault();
          return;
        }
        onClick?.(event);
      },
    };

    if (useNativeAnchor) {
      return (
        <a
          {...anchor}
          target={external ? "_blank" : anchorProps.target}
          rel={external ? "noopener noreferrer" : anchorProps.rel}
        >
          {content}
        </a>
      );
    }

    return <Link {...anchor}>{content}</Link>;
  }

  return (
    <button
      {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}
      {...shared}
      ref={ref as React.Ref<HTMLButtonElement>}
      type={
        (type as ButtonHTMLAttributes<HTMLButtonElement>["type"]) ?? "button"
      }
      disabled={isDisabled}
      onClick={onClick}
    >
      {content}
    </button>
  );
});

export { buttonVariants };
export default Button;
