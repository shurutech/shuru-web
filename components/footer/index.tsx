/* eslint-disable @next/next/no-img-element */
import "./index.css";
import { Linkedin, Mail, Youtube } from "lucide-react";
import {
  SERVICES_ITEMS,
  EXPLORE_ITEMS,
  FOOTER_LOCATIONS,
} from "@/utils/constant";
import Link from "next/link";

function FooterItem(key: number, name: string, route: string, action: string) {
  if (action === "link") {
    return (
      <Link key={key} className="explore-items" href={route}>
        {name}
      </Link>
    );
  }
  if (action === "mailto") {
    return (
      <div key={key} className="explore-items">
        <div>{name}</div>
        <Link href={`mailto:${route}`}>{route}</Link>
      </div>
    );
  }
  if (action === "phone") {
    return (
      <div key={key} className="explore-items">
        <div>{name}</div>
        <Link href={`tel:${route}`}>{route}</Link>
      </div>
    );
  }
  return (
    <div key={key} className="explore-items">
      <div>{name}</div>
    </div>
  );
}

export default function Footer() {
  return (
    <div className="footer">
      <div className="footer-content">
        <div className="footer-explore-links">
          <h3 className="footer-links-heading">Location</h3>
          {FOOTER_LOCATIONS.map((item, index) =>
            FooterItem(index, item.name, item.href, item.action)
          )}
        </div>
        <div className="footer-explore-links">
          <h3 className="footer-links-heading">Explore</h3>
          {EXPLORE_ITEMS.map((item, index) =>
            FooterItem(index, item.name, item.href, item.action)
          )}
        </div>
        <div className="footer-explore-links">
          <h3 className="footer-links-heading">Services</h3>
          {SERVICES_ITEMS.map(
            (item, index) =>
              !item?.hidden &&
              FooterItem(index, item.name, item.href, item.action)
          )}
        </div>
        <div className="footer-contact-details">
          <h3 className="footer-links-heading">Connect with us</h3>
          <div className="contact-item">
            <Youtube color="#FFFFFF" size={28} />
            <a
              target="_blank"
              className="mail-a"
              href="https://www.youtube.com/@Shurutech"
            >
              Youtube
            </a>
          </div>
          <div className="contact-item">
            <Linkedin color="#FFFFFF" size={28} />
            <a
              target="_blank"
              className="mail-a"
              href="https://www.linkedin.com/company/shurutech"
            >
              LinkedIn
            </a>
          </div>
          <div className="contact-item">
            <Mail color="#FFFFFF" size={28} />
            <a
              target="_blank"
              className="mail-a"
              href="mailto:hello@shurutech.com"
            >
              hello@shurutech.com
            </a>
          </div>
          <div className="logo-img">
            <img
              className="logo"
              alt="shurutech logo"
              src="/images/shuru-logo-white.png"
            />
          </div>
          <div className="footer-compliance-logos">
            <div className="footer-compliance-badge">
              <img
                className="compliance-badge-img"
                alt="SOC 2 certification"
                src="/images/soc2-logo.avif"
              />
            </div>
            <div className="footer-compliance-badge">
              <img
                className="compliance-badge-img"
                alt="ISO 27001:2022 certification"
                src="/images/iso27001-logo.svg"
              />
            </div>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p className="tm">
          Shuru Technologies PTE Ltd © {new Date().getFullYear()}. All rights
          reserved.
        </p>
      </div>
    </div>
  );
}
