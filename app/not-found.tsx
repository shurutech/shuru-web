import Link from "next/link";
import styles from "./not-found.module.css";

export const metadata = {
  title: "Page Not Found | Shurutech",
  description:
    "The page you are looking for does not exist. Return to the Shurutech homepage.",
};

export default function NotFound() {
  return (
    <main className={styles.page}>
      <div className={styles.backdrop} aria-hidden="true" />
      <section className={styles.card} aria-labelledby="not-found-title">
        <h1 id="not-found-title" className={styles.title}>
          Page not found
        </h1>
        <p className={styles.subtitle}>
          The page you&apos;re trying to reach doesn&apos;t exist or was moved.
        </p>
        <div className={styles.actions}>
          <Link href="/" className={styles.primary}>
            Go to Home
          </Link>
          <Link href="/contact-us" className={styles.secondary}>
            Contact Us
          </Link>
        </div>
      </section>
    </main>
  );
}
