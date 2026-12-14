import Image from "next/image";
import Link from "next/link";
import "./index.css";
import { ArrowRightIcon } from "lucide-react";

type Props = {
  data: Array<{
    imgUrl: string;
    title: string;
    subtitle: string;
    route: string;
  }>;
  viewAll?: string;
  bgColor?: string;
  textColor?: string;
};
// remove this component if masonry replaces it completely
export default function StaggeredGrid({
  data,
  viewAll,
  bgColor,
  textColor,
}: Props) {
  // Only take 6 items max (since stagger is hardcoded for 6)
  const items = data.slice(0, 6);

  return (
    <div
      className="staggered-grid"
      style={{ background: bgColor ?? "#FFFFFF", color: textColor ?? "#000" }}
    >
      <div className="staggered-grid-wrapper">
        <div className="staggered-row">
          {items.map((item, index) => (
            <Link
              key={index}
              href={item.route}
              className={`staggered-item staggered-item-${(index % 3) + 1}`}
            >
              <Image
                src={item.imgUrl}
                alt={item.title}
                width={400}
                height={300}
              />
              <div className="staggered-content">
                <h3>{item.title}</h3>
                <p>{item.subtitle}</p>
              </div>
            </Link>
          ))}
        </div>

        {viewAll && (
          <div className="view-all">
            <Link href={viewAll}>
              View All
              <ArrowRightIcon className="ml-2" />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
