import { MoveRight } from "lucide-react";
import Link from "next/link";
import styles from "./index.module.css";

type Props = {
  gridTitle: string;
  bgColor?: string;
  textColor?: string;
  cardHeaderTextColor?: string;
  textCentered?: boolean;
  data: Array<{
    header: string;
    body: string;
    btnRoute?: string;
    iconComponent?: React.ElementType;
    iconSvg?: string;
  }>;
};

export default function CardGrid({
  data,
  gridTitle,
  bgColor,
  textColor,
  cardHeaderTextColor,
  textCentered,
}: Props) {
  return (
    <div
      className={styles.main}
      style={{ backgroundColor: bgColor ? bgColor : "#f0f0f0" }}
    >
      <div className={styles["card-grid-wrapper"]}>
        <div className={styles["card-grid-header"]}>{gridTitle}</div>
        <div className={styles["cards-grid"]}>
          {data.map((item, index) => {
            return (
              <div className={styles["grid-card"]} key={index}>
                {item.iconComponent ? (
                  <div
                    className={styles["grid-card-top-icon"]}
                    style={{
                      display: "flex",
                      justifyContent: textCentered ? "center" : "flex-start",
                    }}
                  >
                    <item.iconComponent />
                  </div>
                ) : item.iconSvg ? (
                  <span
                    dangerouslySetInnerHTML={{ __html: item.iconSvg }}
                    className={styles["grid-card-top-icon"]}
                    style={{
                      display: "flex",
                      justifyContent: textCentered ? "center" : "flex-start",
                    }}
                  />
                ) : null}
                <div
                  className={styles["grid-card-header"]}
                  style={{
                    color: cardHeaderTextColor
                      ? cardHeaderTextColor
                      : "#000000",
                    textAlign: textCentered ? "center" : "left",
                  }}
                >
                  {item.header}
                </div>
                <div
                  className={styles["grid-card-body"]}
                  style={{
                    color: textColor ? textColor : "#767676",
                    textAlign: textCentered ? "center" : "left",
                  }}
                >
                  {item.body}
                </div>
                {item.btnRoute ? (
                  <Link
                    href={item.btnRoute}
                    className={styles["grid-card-btn"]}
                    tabIndex={0}
                  >
                    <MoveRight
                      color="#FFFFFF"
                      className={styles["grid-card-icon"]}
                      size={18}
                    />
                  </Link>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
