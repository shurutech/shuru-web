"use client";

import styles from "./page.module.css";
import Footer from "@/components/footer";
import Link from "next/link";
import Locations from "@/components/Locations";
import FindUs from "@/components/FindUs";
import { LucideLinkedin, Mail } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import JsonLd from "@/components/JsonLd";
import { webpageJsonLd } from "@/lib/schema/jsonld";

export default function Contact() {
  return (
    <div className={styles.main}>
      <JsonLd
        id="contact-webpage-jsonld"
        data={webpageJsonLd({
          title: "Contact Us",
          path: "/contact-us",
          type: "ContactPage",
        })}
      />
      <div className={styles.contactContainer}>
        <div className={styles.leftSection}>
          <h1 className={styles.heading}>Contact Us</h1>
          <p className={styles.subheading}>
            Email, call, or fill out the form to learn how Shuru can solve your
            business problem.
          </p>
          <div className={styles.infoBlock}>
            <p className={styles.info}>
              <Mail size={28} />
              <Link
                href="mailto:hello@shurutech.com"
                className={styles.supportLink}
              >
                hello@shurutech.com
              </Link>
            </p>
            <p className={styles.info}>
              <LucideLinkedin size={28} />
              <Link
                href="mailto:hello@shurutech.com"
                className={styles.supportLink}
              >
                LinkedIn
              </Link>
            </p>
          </div>
        </div>
        <div className={styles.rightSection}>
          <div className={styles.formCard}>
            <h2 className={styles.formHeading}>Get in Touch</h2>
            <p className={styles.formSubheading}>You can reach us anytime</p>
            <ContactForm />
          </div>
        </div>
      </div>
      <FindUs />
      <Locations />
      <Footer />
    </div>
  );
}
