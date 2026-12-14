import { ShieldCheck } from "lucide-react";
import styles from "./index.module.css";
import { SecurityComplianceCategory } from "@/utils/types";

type Props = {
  title: string;
  subtitle: string;
  categories: SecurityComplianceCategory[];
  bgColor?: string;
  accentColor?: string;
  textColor?: string;
  headingColor?: string;
};

export default function SecurityCompliance({
  title,
  subtitle,
  categories,
  bgColor = "#1a1128",
  accentColor = "#000000",
  headingColor,
  textColor,
}: Props) {
  return (
    <section className={styles.section} style={{ backgroundColor: bgColor }}>
      <div className={styles.inner}>
        <h2
          className={styles.title}
          style={headingColor ? { color: headingColor } : undefined}
        >
          {title}
        </h2>
        <p
          className={styles.subtitle}
          style={textColor ? { color: textColor } : undefined}
        >
          {subtitle}
        </p>
        <div className={styles.categories}>
          {categories.map((cat, idx) => (
            <div key={idx} className={styles.category}>
              <span
                className={styles.categoryLabel}
                style={{ color: accentColor }}
              >
                {cat.label}
              </span>
              <p
                className={styles.categoryDesc}
                style={textColor ? { color: textColor } : undefined}
              >
                {cat.description}
              </p>
              <div className={styles.items}>
                {cat.items.map((item, itemIdx) => (
                  <div key={itemIdx} className={styles.item}>
                    <ShieldCheck color={textColor || "#000000"} size={13} />
                    <span style={textColor ? { color: textColor } : undefined}>
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
