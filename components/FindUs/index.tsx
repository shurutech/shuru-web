import styles from "./FindUs.module.css";
import { CONTACTS } from "@/utils/constant";

export default function FindUs() {
  return (
    <div className={styles.main}>
      <div className={styles.wrapper}>
        <h1 className={styles.heading}>Find Us Here</h1>
        <p className={styles.subheading}>
          Looking for reliable IT expertise or tailored tech solutions? Connect
          with the right team below, and let&apos;s build something impactful
          together.
        </p>
        <div className={styles.grid}>
          {CONTACTS.map((contact) => (
            <div className={styles.card} key={contact.title}>
              <div className={styles.cardTitle}>
                <span className={styles.blueBar}></span>
                {contact.title}
              </div>
              <div className={styles.email}>{contact.email}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
