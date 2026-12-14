/* eslint-disable @next/next/no-img-element */
import styles from "./Locations.module.css";
import { LOCATIONS } from "@/utils/constant";

export default function Locations() {
  return (
    <div className={styles.locationsWrapper}>
      <h1 className={styles.heading}>Global Presence</h1>
      <div className={styles.locationsGrid}>
        {LOCATIONS.map((loc) => (
          <div className={styles.locationCard} key={loc.country}>
            <div className={styles.iconWrapper}>
              <img
                src={loc.icon}
                alt={loc.country + " icon"}
                className={styles.icon}
              />
            </div>
            <h2 className={styles.country}>{loc.country}</h2>
          </div>
        ))}
      </div>
    </div>
  );
}
