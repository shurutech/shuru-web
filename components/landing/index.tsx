import Link from "next/link";
import styles from "./index.module.css";

type Props = {
  heading: string;
  body: string;
  ctaText?: string;
  ctaRoute?: string;
  bg: {
    type: "img" | "color";
    text: string;
  };
};
export default function LandingSection(data: Props) {
  const backgroundStyle =
    data.bg.type === "color"
      ? { backgroundColor: data.bg.text }
      : {
          backgroundImage: `url(${data.bg.text})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        };

  return (
    <div
      className={styles.content}
      style={{
        ...backgroundStyle,
      }}
    >
      {data.bg.type === "img" && <div className={styles.overlay} />}
      <div className={styles.wrapper}>
        <div className={styles.leftContent}>
          <h1
            className={styles.heading}
            dangerouslySetInnerHTML={{ __html: data.heading }}
          ></h1>
          <p className={styles.body}>{data.body}</p>
        </div>
        {data.ctaText && data.ctaRoute ? (
          <Link className={styles.cta} href={data.ctaRoute}>
            {data.ctaText}
          </Link>
        ) : null}
      </div>
    </div>
  );
}
