/* eslint-disable @next/next/no-img-element */
import styles from "./index.module.css";

type Props = {
  title: string;
  subtitle: string;
  body: string;
  img: string;
  bgColor?: string;
  barValues: Array<{
    width: string;
    text: string;
  }>;
};

export default function Showcase(data: Props) {
  return (
    <div
      className={styles.container}
      style={{ backgroundColor: data.bgColor ? data.bgColor : "#fff" }}
    >
      <div className={styles.content}>
        <div className={styles.left}>
          <h2 className={styles.title}>{data.title}</h2>
          <p className={styles.subtitle}>{data.subtitle}</p>
          <p className={styles.body}>{data.body}</p>
          <div className={styles.bars}>
            {data.barValues.map((value, index) => (
              <div key={index} className={styles.bar}>
                <div className={styles.barBlue} style={{ width: value.width }}>
                  <div className={styles.barText}>{value.text}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className={styles.right}>
          <div className={styles.imageWrapper}>
            <img src={data.img} alt="showcase image" className={styles.img} />
          </div>
        </div>
      </div>
    </div>
  );
}
