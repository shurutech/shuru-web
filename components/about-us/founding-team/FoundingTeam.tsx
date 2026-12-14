/* eslint-disable @next/next/no-img-element */
import styles from "./FoundingTeam.module.css";

export type TeamMember = {
  name: string;
  role: string;
  photo: string;
};

type TeamSectionProps = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  description: string;
  cardDataList: TeamMember[];
};

export default function TeamSection({
  eyebrow,
  title,
  subtitle,
  description,
  cardDataList,
}: TeamSectionProps) {
  return (
    <section className={styles.root}>
      <div className={styles.container}>
        <div className={styles.headGrid}>
          <div className={styles.left}>
            {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
            <h2 className={styles.title}>
              {title}
              {subtitle && (
                <>
                  <br />
                  {subtitle}
                </>
              )}
            </h2>
          </div>
          <div className={styles.right}>
            <p className={styles.copy}>{description}</p>
          </div>
        </div>

        <ul className={styles.grid} role="list">
          {cardDataList.map((m) => (
            <li key={m.name} className={styles.card}>
              <div className={styles.mediaWrap}>
                <img src={m.photo} alt={m.name} className={styles.photo} />
              </div>
              <p className={styles.role}>{m.role}</p>
              <p className={styles.name}>{m.name}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
