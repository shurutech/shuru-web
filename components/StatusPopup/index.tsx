"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import styles from "./StatusPopup.module.css";

type AutoRedirectConfig = {
  enabled: true;
  route: string;
};

type ButtonConfig = {
  enabled: true;
  text: string;
  href: string;
};

type StatusPopupProps = {
  isOpen: boolean;
  onClose: () => void;
  message: string;
  icon?: string;
  autoRedirect?: AutoRedirectConfig;
  button?: ButtonConfig;
};

export default function StatusPopup({
  isOpen,
  onClose,
  message,
  icon,
  autoRedirect,
  button,
}: StatusPopupProps) {
  const [countdown, setCountdown] = useState(3);

  useEffect(() => {
    if (!isOpen || !autoRedirect?.enabled) return;

    setCountdown(3);
    const interval = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          window.location.href = autoRedirect.route;
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isOpen, autoRedirect]);

  if (!isOpen) return null;

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className={styles.backdrop} onClick={handleBackdropClick}>
      <div className={styles.popup}>
        <button
          className={styles.closeBtn}
          onClick={onClose}
          aria-label="Close popup"
        >
          ×
        </button>

        <div className={styles.content}>
          {icon && (
            <div className={styles.iconWrapper}>
              <Image
                src={icon}
                alt="Status icon"
                width={80}
                height={80}
                priority
              />
            </div>
          )}

          <p className={styles.message}>{message}</p>

          {autoRedirect?.enabled && (
            <p className={styles.countdown}>
              Redirecting to home in {countdown}...
            </p>
          )}

          {button?.enabled && (
            <a
              href={button.href}
              className={styles.button}
              target="_blank"
              rel="noopener noreferrer"
            >
              {button.text}
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
