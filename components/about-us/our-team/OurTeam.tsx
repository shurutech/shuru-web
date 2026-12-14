import styles from "./OurTeam.module.css";
import Image from "next/image";

type OurTeamProps = {
  imageSrc?: string;
};

export default function OurTeam({
  imageSrc = "/images/team-shuru-umrao.webp",
}: OurTeamProps) {
  return (
    <section className={styles.root} aria-labelledby="our-team-title">
      <div className={styles.container}>
        <h2 id="our-team-title" className={styles.title}>
          Our Team
        </h2>

        <div className={styles.imageWrapper}>
          <Image
            src={imageSrc}
            alt="Our Team"
            className={styles.image}
            width={1200}
            height={600}
            priority
          />
        </div>

        <div className={styles.textBand}>
          <div className={`${styles.col} ${styles.iamshuru}`}>
            <h3 className={styles.hash}>#iamshuru</h3>
          </div>

          <div className={styles.col}>
            <h3 className={styles.subhead}>Our Engineers</h3>
            <p className={styles.copy}>
              Craftsmen at heart, our engineers bring deep expertise,
              founder-level ownership, and a relentless drive to build impactful
              technology.
            </p>
          </div>

          <div className={styles.col}>
            <h3 className={styles.subhead}>Leadership Team</h3>
            <p className={styles.copy}>
              Visionaries and builders who lead by example, aligning strategy,
              culture, and execution to power transformative growth.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
