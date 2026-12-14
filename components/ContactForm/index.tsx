import styles from "./ContactForm.module.css";
import { useState, useEffect } from "react";
import { COUNTRY_DATA } from "../../utils/countryCodes";
import Link from "next/link";
import StatusPopup from "../StatusPopup";

export type FormData = {
  firstName: string;
  lastName: string;
  email: string;
  countryCode: string;
  phone: string;
  message: string;
};

export default function ContactForm() {
  // Math captcha state
  const [captcha, setCaptcha] = useState({
    a: Math.floor(Math.random() * 10) + 1,
    b: Math.floor(Math.random() * 10) + 1,
  });
  const [captchaAnswer, setCaptchaAnswer] = useState("");

  const [form, setForm] = useState<FormData>({
    firstName: "",
    lastName: "",
    email: "",
    countryCode: "",
    phone: "",
    message: "",
  });
  const [tncChecked, setTncChecked] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [error, setError] = useState<string | null>(null);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [success, setSuccess] = useState(false);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
  const [showErrorPopup, setShowErrorPopup] = useState(false);
  const [countryCodes, setCountryCodes] = useState<
    { name: string; code: string }[]
  >([]);
  const [loadingCodes, setLoadingCodes] = useState(true);

  useEffect(() => {
    setLoadingCodes(true);
    try {
      if (COUNTRY_DATA.success && Array.isArray(COUNTRY_DATA.data)) {
        const codes = COUNTRY_DATA.data
          .map((country) => ({
            name: country.name,
            code: country.callingCode,
          }))
          .sort((a, b) => a.name.localeCompare(b.name));
        setCountryCodes(codes);
      } else {
        setCountryCodes([]);
      }
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (err) {
      setCountryCodes([]);
    } finally {
      setLoadingCodes(false);
    }
  }, []);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    try {
      e.preventDefault();
      e.stopPropagation();
      setSubmitting(true);
      setError(null);
      setSuccess(false);

      // Basic validations
      if (!tncChecked) {
        setError("Please confirm you have read the Terms & Conditions.");
        setSubmitting(false);
        return;
      }
      if (parseInt(captchaAnswer) !== captcha.a + captcha.b) {
        setError("Captcha answer is incorrect. Please try again.");
        setSubmitting(false);
        return;
      }

      // Send form via GET query params (server supports GET handler)
      const params = new URLSearchParams();
      params.set("firstName", form.firstName || "");
      params.set("lastName", form.lastName || "");
      params.set("email", form.email || "");
      params.set("countryCode", form.countryCode || "");
      params.set("phone", form.phone || "");
      params.set("message", form.message || "");

      const url = `/api/contact-us?${params.toString()}`;
      const res = await fetch(url, { method: "GET" });

      if (!res.ok) {
        throw new Error("Failed to submit form");
      }

      setSuccess(true);
      setShowSuccessPopup(true);
      setForm({
        firstName: "",
        lastName: "",
        email: "",
        countryCode: "",
        phone: "",
        message: "",
      });
      setTncChecked(false);
      setCaptcha({
        a: Math.floor(Math.random() * 10) + 1,
        b: Math.floor(Math.random() * 10) + 1,
      });
      setCaptchaAnswer("");
    } catch (err) {
      console.error("ContactForm submit error:", err);
      setError("Something went wrong. Please try again.");
      setShowErrorPopup(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      className={styles.form}
      onSubmit={handleSubmit}
      aria-label="Contact form"
    >
      <div className={styles.formRow}>
        <input
          type="text"
          name="firstName"
          placeholder="First name"
          className={styles.input}
          required
          value={form.firstName}
          onChange={handleChange}
          aria-label="First name"
        />
        <input
          type="text"
          name="lastName"
          placeholder="Last name"
          className={styles.input}
          required
          value={form.lastName}
          onChange={handleChange}
          aria-label="Last name"
        />
      </div>
      <div className={styles.formRow}>
        <input
          type="email"
          name="email"
          placeholder="Your email"
          className={styles.input}
          required
          value={form.email}
          onChange={handleChange}
          aria-label="Email"
        />
      </div>
      <div className={styles.formRow}>
        <select
          name="countryCode"
          className={styles.select}
          value={form.countryCode}
          onChange={handleChange}
          aria-label="Country code"
          required
        >
          <option value="">Select Country</option>
          {loadingCodes ? (
            <option disabled>Loading...</option>
          ) : countryCodes.length ? (
            countryCodes.map((c) => (
              <option key={c.code + c.name} value={c.code}>
                {c.name} ({c.code})
              </option>
            ))
          ) : (
            <option disabled>No countries found</option>
          )}
        </select>
        <input
          type="tel"
          name="phone"
          placeholder="Phone number"
          className={styles.input}
          required
          value={form.phone}
          onChange={handleChange}
          aria-label="Phone number"
        />
      </div>
      <div className={styles.formRow}>
        <textarea
          name="message"
          placeholder="How can we help?"
          maxLength={512}
          className={styles.textarea}
          required
          value={form.message}
          onChange={handleChange}
          aria-label="Message"
        />
      </div>
      <div
        style={{
          fontSize: "0.85rem",
          color: form.message.length >= 512 ? "#d32f2f" : "#00aa00",
          marginTop: 0,
        }}
      >
        {512 - form.message.length} characters remaining
      </div>
      <div
        className={`${styles.formRow} ${styles.tnc}`}
        style={{ alignItems: "center" }}
      >
        <input
          type="checkbox"
          id="tnc"
          checked={tncChecked}
          onChange={(e) => setTncChecked(e.target.checked)}
          style={{ marginRight: 8 }}
        />
        <label htmlFor="tnc" style={{ fontSize: "0.98rem", color: "#555" }}>
          I have read the{" "}
          <Link
            href="/terms"
            target="_blank"
            style={{ color: "#32244b", textDecoration: "underline" }}
          >
            Terms & Conditions
          </Link>
        </label>
      </div>
      <div
        className={`${styles.formRow} ${styles.tnc}`}
        style={{ alignItems: "center" }}
      >
        <label
          htmlFor="captcha"
          style={{ marginRight: 8, fontSize: "0.98rem", color: "#555" }}
        >
          What is {captcha.a} + {captcha.b}?
        </label>
        <input
          type="number"
          id="captcha"
          name="captcha"
          value={captchaAnswer}
          onChange={(e) => setCaptchaAnswer(e.target.value)}
          required
          min="0"
          style={{ width: 80 }}
        />
      </div>
      <button
        type="submit"
        className={styles.submitBtn}
        disabled={submitting}
        aria-busy={submitting}
      >
        {submitting ? "Submitting..." : "Submit"}
      </button>

      <StatusPopup
        isOpen={showSuccessPopup}
        onClose={() => setShowSuccessPopup(false)}
        message="Thank you! We'll get back to you soon."
        icon="/images/sent.svg"
        autoRedirect={{
          enabled: true,
          route: "/",
        }}
      />

      <StatusPopup
        isOpen={showErrorPopup}
        onClose={() => setShowErrorPopup(false)}
        message="Something went wrong, but you can reach out to us directly via email."
        icon="/images/not-sent.svg"
        button={{
          enabled: true,
          text: "Email Us",
          href: "mailto:hello@shurutech.com",
        }}
      />
    </form>
  );
}
