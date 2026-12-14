import { cn } from "@/views/lib/cn";

type SvgIconProps = {
  /** Public path to an SVG, usually from `@/values/images`. */
  src: string;
  className?: string;
};

/** Paints an SVG with the current text color, so hover and theme colors apply. */
export function SvgIcon({ src, className }: SvgIconProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "block h-[18px] w-[18px] shrink-0 bg-current [mask-position:center] [mask-repeat:no-repeat] [mask-size:contain] [-webkit-mask-position:center] [-webkit-mask-repeat:no-repeat] [-webkit-mask-size:contain]",
        className
      )}
      style={{
        maskImage: `url("${src}")`,
        WebkitMaskImage: `url("${src}")`,
      }}
    />
  );
}
