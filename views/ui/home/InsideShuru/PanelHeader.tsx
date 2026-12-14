import { Text } from "@/views/components/text/TextComponent";
import type { InsideShuruNavItem } from "./data";

/**
 * Panel label. Visible below 1024px, where it stands in for the side nav;
 * screen-reader only on desktop, so each panel keeps a heading.
 */
export function PanelHeader({
  item,
  headingId,
}: {
  item: InsideShuruNavItem;
  headingId: string;
}) {
  return (
    <Text
      as="h3"
      id={headingId}
      variant="h5"
      size={22}
      balance={false}
      className="mb-8 flex items-baseline gap-3 leading-[1.2] lg:sr-only"
    >
      <Text as="span" variant="index">
        {item.number}
      </Text>
      {item.label}
    </Text>
  );
}
