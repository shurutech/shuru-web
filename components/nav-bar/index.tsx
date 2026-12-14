/* eslint-disable @next/next/no-img-element */
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, ChevronUp, Menu, X, Linkedin, Mail } from "lucide-react";
import { INDUSTRY_ITEMS, SERVICES_ITEMS } from "@/utils/constant";
import styles from "./index.module.css";

export default function Navbar() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isIndustriesOpen, setIsIndustriesOpen] = useState(false);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMenuOpen]);

  const navItems = [
    { name: "Home", href: "/", id: "home" },
    { name: "Services", href: "#", hasDropdown: true, id: "services" },
    {
      name: "Industries",
      href: "#",
      hasDropdown: true,
      id: "industries",
    },
    { name: "About Us", href: "/about-us", id: "about_us" },
    { name: "Work", href: "/work", id: "work" },
    { name: "Insights", href: "/insights", id: "insight" },
    { name: "Careers", href: "/careers", id: "careers" },
    { name: "Shuru Labs", href: "https://shurutech.ai", id: "shuru_labs" },
    { name: "Contact Us", href: "/contact-us", id: "contact_us" },
  ];

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    setIsServicesOpen(false);
    setIsIndustriesOpen(false);
  };

  const toggleServices = () => {
    setIsServicesOpen(!isServicesOpen);
  };

  const toggleIndustries = () => {
    setIsIndustriesOpen(!isIndustriesOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
    setIsServicesOpen(false);
    setIsIndustriesOpen(false);
  };

  const handleServicesMouseEnter = () => {
    setIsServicesOpen(true);
  };

  const handleServicesMouseLeave = () => {
    setIsServicesOpen(false);
  };

  const handleIndustriesMouseEnter = () => {
    setIsIndustriesOpen(true);
  };

  const handleIndustriesMouseLeave = () => {
    setIsIndustriesOpen(false);
  };

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    // if (href === "/services") return pathname.startsWith("/services");
    // if (href === "/industries") return pathname.startsWith("/industries");
    return pathname.startsWith(href);
  };

  return (
    <>
      <nav className={styles["navbar"]}>
        <div className={styles["navbar-container"]}>
          {/* Logo Section */}
          <div className={styles["navbar-logo"]}>
            <Link href="/">
              <img
                src="/images/logo-black-text.png"
                className={styles["logo"]}
                alt="shurutech logo"
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className={styles["navbar-nav-desktop"]}>
            {navItems.map((item, index) => (
              <div key={index} className={styles["nav-item-wrapper"]}>
                {item.hasDropdown && item.id === "services" ? (
                  <div
                    className={styles["nav-item-dropdown"]}
                    onMouseEnter={handleServicesMouseEnter}
                    onMouseLeave={handleServicesMouseLeave}
                  >
                    <Link
                      href={item.href}
                      className={`${styles["nav-item"]} ${styles["nav-item-hover"]} ${
                        isActive(item.href) ? styles["nav-item-active"] : ""
                      }`}
                    >
                      {item.name}
                      {isServicesOpen ? <ChevronUp /> : <ChevronDown />}
                    </Link>
                    {isServicesOpen && (
                      <div className={styles["dropdown-menu"]}>
                        {SERVICES_ITEMS.map(
                          (service, serviceIndex) =>
                            !service?.hidden && (
                              <Link
                                onClick={handleServicesMouseLeave}
                                key={serviceIndex}
                                href={service.href}
                                className={styles["dropdown-item"]}
                                style={{
                                  animationDelay: `${serviceIndex * 0.05}s`,
                                }}
                              >
                                {service.name}
                              </Link>
                            )
                        )}
                      </div>
                    )}
                  </div>
                ) : item.hasDropdown && item.id === "industries" ? (
                  <div
                    className={styles["nav-item-dropdown"]}
                    onMouseEnter={handleIndustriesMouseEnter}
                    onMouseLeave={handleIndustriesMouseLeave}
                  >
                    <Link
                      href={item.href}
                      className={`${styles["nav-item"]} ${styles["nav-item-hover"]} ${
                        isActive(item.href) ? styles["nav-item-active"] : ""
                      }`}
                    >
                      {item.name}
                      {isIndustriesOpen ? <ChevronUp /> : <ChevronDown />}
                    </Link>
                    {isIndustriesOpen && (
                      <div className={styles["dropdown-menu"]}>
                        {INDUSTRY_ITEMS.map((industry, industryIndex) => (
                          <Link
                            onClick={handleIndustriesMouseLeave}
                            key={industryIndex}
                            href={industry.href}
                            className={styles["dropdown-item"]}
                            style={{
                              animationDelay: `${industryIndex * 0.05}s`,
                            }}
                          >
                            {industry.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : item.id === "contact_us" ? (
                  <Link href={item.href} className={styles["cta-button"]}>
                    {item.name}
                  </Link>
                ) : (
                  <Link
                    href={item.href}
                    {...(item.id === "shuru_labs" && {
                      target: "_blank",
                      rel: "noopener noreferrer",
                    })}
                    className={`${styles["nav-item"]} ${styles["nav-item-hover"]} ${
                      isActive(item.href) ? styles["nav-item-active"] : ""
                    }`}
                  >
                    {item.name}
                  </Link>
                )}
              </div>
            ))}
          </div>

          {/* Desktop Social Icons */}
          <div className={styles["navbar-social-desktop"]}>
            <a
              href="https://www.linkedin.com/company/shurutech"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin />
            </a>
            <a href="mailto:hello@shurutech.com">
              <Mail />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button className={styles["mobile-menu-button"]} onClick={toggleMenu}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Sidebar Overlay */}
      {isMenuOpen && (
        <div className={styles["sidebar-overlay"]} onClick={closeMenu} />
      )}

      {/* Mobile Sidebar */}
      <div
        className={`${styles["sidebar"]} ${
          isMenuOpen ? styles["sidebar-open"] : ""
        }`}
      >
        <div className={styles["sidebar-header"]}>
          <div className={styles["sidebar-logo"]}>
            <Link href="/" onClick={closeMenu}>
              <img src="/images/logo-black-text.png" alt="Logo" />
            </Link>
          </div>
          <button className={styles["sidebar-close"]} onClick={closeMenu}>
            <X />
          </button>
        </div>

        <div className={styles["sidebar-content"]}>
          <div className={styles["sidebar-nav"]}>
            {navItems.map((item, index) => (
              <div key={index} className={styles["sidebar-item-wrapper"]}>
                {item.hasDropdown && item.id === "services" ? (
                  <div className={styles["sidebar-dropdown"]}>
                    <button
                      className={`${styles["sidebar-item"]} ${
                        isActive(item.href) ? styles["sidebar-item-active"] : ""
                      }`}
                      onClick={toggleServices}
                      style={{ animationDelay: `${index * 0.05}s` }}
                    >
                      {item.name}
                      {isServicesOpen ? <ChevronUp /> : <ChevronDown />}
                    </button>
                    {isServicesOpen && (
                      <div className={styles["sidebar-dropdown-menu"]}>
                        {SERVICES_ITEMS.map(
                          (service, serviceIndex) =>
                            !service?.hidden && (
                              <Link
                                key={serviceIndex}
                                href={service.href}
                                className={styles["sidebar-dropdown-item"]}
                                style={{
                                  animationDelay: `${
                                    (navItems.length + serviceIndex) * 0.05
                                  }s`,
                                }}
                                onClick={closeMenu}
                              >
                                {service.name}
                              </Link>
                            )
                        )}
                      </div>
                    )}
                  </div>
                ) : item.hasDropdown && item.id === "industries" ? (
                  <div className={styles["sidebar-dropdown"]}>
                    <button
                      className={`${styles["sidebar-item"]} ${
                        isActive(item.href) ? styles["sidebar-item-active"] : ""
                      }`}
                      onClick={toggleIndustries}
                      style={{ animationDelay: `${index * 0.05}s` }}
                    >
                      {item.name}
                      {isIndustriesOpen ? <ChevronUp /> : <ChevronDown />}
                    </button>
                    {isIndustriesOpen && (
                      <div className={styles["sidebar-dropdown-menu"]}>
                        {INDUSTRY_ITEMS.map((industry, industryIndex) => (
                          <Link
                            key={industryIndex}
                            href={industry.href}
                            className={styles["sidebar-dropdown-item"]}
                            style={{
                              animationDelay: `${
                                (navItems.length + industryIndex) * 0.05
                              }s`,
                            }}
                            onClick={closeMenu}
                          >
                            {industry.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : item.id === "contact_us" ? (
                  <Link
                    href={item.href}
                    className={styles["cta-button"]}
                    style={{ animationDelay: `${index * 0.05}s` }}
                    onClick={closeMenu}
                  >
                    {item.name}
                  </Link>
                ) : (
                  <Link
                    href={item.href}
                    {...(item.id === "shuru_labs" && {
                      target: "_blank",
                      rel: "noopener noreferrer",
                    })}
                    className={`${styles["sidebar-item"]} ${
                      isActive(item.href) ? styles["sidebar-item-active"] : ""
                    }`}
                    style={{ animationDelay: `${index * 0.05}s` }}
                    onClick={closeMenu}
                  >
                    {item.name}
                  </Link>
                )}
              </div>
            ))}
          </div>

          <div className={styles["sidebar-social"]}>
            <a
              href="https://www.linkedin.com/company/shurutech"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin />
            </a>
            <a href="mailto:hello@shurutech.com">
              <Mail />
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
