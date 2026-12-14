import Link from "next/link";
import { SvgIcon } from "@/views/components/icons/SvgIcon";
import { Text } from "@/views/components/text/TextComponent";
import { cn } from "@/views/lib/cn";

export type MenuItemData = {
  label: string;
  href: string;
  /** Public SVG path, usually from `@/values/images`. */
  icon: string;
};

type MenuItemProps = {
  item: MenuItemData;
  active?: boolean;
  onSelect?: () => void;
  /** Hover or keyboard focus. Used by Industries to swap the case study. */
  onActivate?: () => void;
  menuItem?: boolean;
};

export function MenuItem({
  item,
  active = false,
  onSelect,
  onActivate,
  menuItem = false,
}: MenuItemProps) {
  return (
    <Link
      href={item.href}
      role={menuItem ? "menuitem" : undefined}
      aria-current={active ? "true" : undefined}
      onClick={onSelect}
      onMouseEnter={onActivate}
      onFocus={onActivate}
      className={cn(
        "group flex w-full items-center gap-3 rounded-[2px] px-1.5 py-1 no-underline",
        "hover:bg-icon-tile focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy",
        active && "bg-icon-tile"
      )}
    >
      <span
        className={cn(
          "flex h-8 w-8 shrink-0 items-center justify-center rounded-[2px] bg-icon-tile text-brand-navy transition-colors duration-150",
          "group-hover:bg-brand-navy group-hover:text-brand-yellow",
          active && "bg-[#d3ebf6]"
        )}
      >
        <SvgIcon src={item.icon} className="h-4 w-4" />
      </span>
      <Text
        as="span"
        variant="body-sm"
        size={14}
        weight="regular"
        color="navy"
        uppercase={false}
        lineClamp={2}
        className="font-body text-[14px] font-normal leading-[18.2px] tracking-[0] md:text-[14px] md:leading-[18.2px] lg:text-[14px] lg:leading-[18.2px]"
      >
        {item.label}
      </Text>
    </Link>
  );
}
