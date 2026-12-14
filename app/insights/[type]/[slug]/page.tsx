// app/insights/[type]/[slug]/page.tsx
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { JSX, useMemo } from "react";
import Image from "next/image";
import {
  BlocksRenderer,
  type BlocksContent,
} from "@strapi/blocks-react-renderer";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import { useInsightBySlug } from "@/app/query/insights";
import styles from "@/app/insights/[type]/[slug]/post.module.css";
import Footer from "@/components/footer";
import Link from "next/link";

/* ------------------------- helpers ------------------------- */

const getInitials = (name: string) =>
  (name || "S")
    .split(/\s+/)
    .map((s) => s[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

const slugify = (text: string): string =>
  text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^\w\-]+/g, "")
    .replace(/\-\-+/g, "-")
    .replace(/^-+/, "")
    .replace(/-+$/, "");

export const getPublicShareUrl = () => {
  if (typeof window === "undefined")
    return process.env.NEXT_PUBLIC_SITE_URL || "";
  const pathname = window.location.pathname;
  const base = process.env.NEXT_PUBLIC_SITE_URL || window.location.origin;
  return `${base}${pathname}`;
};

/* ------------------------- Share Component ------------------------- */

function ShareButtons({
  title,
  variant = "blog",
}: {
  title: string;
  variant?: "blog" | "case";
}) {
  const [copied, setCopied] = React.useState(false);
  const [shareUrl, setShareUrl] = React.useState("");

  React.useEffect(() => {
    setShareUrl(getPublicShareUrl());
  }, []);

  const shareData = React.useMemo(
    () => ({
      twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(shareUrl)}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
    }),
    [title, shareUrl]
  );

  const copyToClipboard = async () => {
    try {
      const url =
        shareUrl || (typeof window !== "undefined" ? window.location.href : "");

      // Use native share when available and likely on mobile
      const navAny = navigator as any;
      const ua =
        (typeof navigator !== "undefined" && navigator.userAgent) || "";
      const isTouch =
        typeof navigator !== "undefined" && navAny.maxTouchPoints > 1;
      const isMobileLike =
        /Mobi|Android|iPhone|iPad|iPod/i.test(ua) ||
        (isTouch && /Android|iPad|Tablet/i.test(ua));

      if (isMobileLike && typeof navAny.share === "function") {
        try {
          await navAny.share({ title, url });
          setCopied(true);
          setTimeout(() => setCopied(false), 1200);
          return;
        } catch {
          // fall through to clipboard copy
        }
      }

      // Clipboard
      if (
        typeof navAny.clipboard?.writeText === "function" &&
        window.isSecureContext
      ) {
        await navAny.clipboard.writeText(url);
      } else {
        // Fallback for dev/HTTP
        const ta = document.createElement("textarea");
        ta.value = url;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.left = "-9999px";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }

      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copy link:", shareUrl);
    }
  };

  // Case-study variant (Twitter, LinkedIn, Copy)
  if (variant === "case") {
    return (
      <div className={`${styles.metaCell} ${styles.metaShareCell}`}>
        {/* left icon block to keep row consistent */}
        <span className={styles.metaIcon} aria-hidden>
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ color: "white" }}
          >
            <circle cx="18" cy="5" r="3" />
            <circle cx="6" cy="12" r="3" />
            <circle cx="18" cy="19" r="3" />
            <line x1="8.6" y1="13.5" x2="15.4" y2="17.5" />
            <line x1="15.4" y1="6.5" x2="8.6" y2="10.5" />
          </svg>
        </span>

        <div className={styles.metaShareButtons}>
          <a
            href={shareData.twitter}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.shareBtn}
            data-social="twitter"
            aria-label="Share on Twitter"
          >
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
            </svg>
          </a>

          <a
            href={shareData.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.shareBtn}
            data-social="linkedin"
            aria-label="Share on LinkedIn"
          >
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452z" />
            </svg>
          </a>

          {/* NEW: Facebook */}
          <a
            href={shareData.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.shareBtn}
            data-social="facebook"
            aria-label="Share on Facebook"
          >
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M24 12.073c0-6.627-5.373-12-12-12S0 5.446 0 12.073c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
            </svg>
          </a>

          <button
            onClick={copyToClipboard}
            className={styles.shareBtn}
            data-social="copy"
            aria-label="Copy link"
          >
            {copied ? (
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
            ) : (
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
              </svg>
            )}
          </button>
        </div>
      </div>
    );
  }

  // Blog variant (Twitter, LinkedIn, Facebook, Copy)
  return (
    <div className={styles.shareContainer}>
      <a
        href={shareData.twitter}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.shareIcon}
        aria-label="Share on Twitter"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
        </svg>
      </a>
      <a
        href={shareData.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.shareIcon}
        aria-label="Share on LinkedIn"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      </a>
      <a
        href={shareData.facebook}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.shareIcon}
        aria-label="Share on Facebook"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      </a>
      <button
        onClick={copyToClipboard}
        className={styles.shareIcon}
        aria-label="Copy link"
      >
        {copied ? (
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        ) : (
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
            <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
          </svg>
        )}
      </button>
    </div>
  );
}

/* ------------------ Utility components ------------------ */

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = React.useState(false);
  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    } catch {}
  };
  return (
    <button
      type="button"
      className={styles.copyBtn}
      onClick={onCopy}
      aria-label="Copy code"
    >
      {copied ? "Copied" : "Copy"}
    </button>
  );
}

const isExternal = (url: string) => /^https?:\/\//i.test(url);

// Sanitize HTML - only allow safe tags
const sanitizeHTML = (html: string): string => {
  const allowedTags = [
    "strong",
    "em",
    "code",
    "br",
    "u",
    "i",
    "b",
    "s",
    "span",
  ];
  const tagRegex = /<\/?([a-z][a-z0-9]*)\b[^>]*>/gi;

  return html.replace(tagRegex, (match, tagName) => {
    if (allowedTags.includes(tagName.toLowerCase())) {
      return match;
    }
    return ""; // Remove disallowed tags
  });
};

// Parse custom table format
const parseCustomTable = (content: string): string => {
  // Remove the <cms-custom-table> marker and trim
  const tableContent = content.replace(/<cms-custom-table>/gi, "").trim();

  // Split by row delimiter (|||)
  const rows = tableContent
    .split("|||")
    .map((row) => row.trim())
    .filter((row) => row.length > 0);

  if (rows.length === 0) return "";

  // Check if first row should be header (contains <strong> tags)
  const firstRowHasStrong = /<strong>/i.test(rows[0]);

  let tableHTML = "<table>";

  rows.forEach((row, rowIndex) => {
    const isHeader = rowIndex === 0 && firstRowHasStrong;
    const cellTag = isHeader ? "th" : "td";

    // Split by column delimiter (||)
    const cells = row
      .split("||")
      .map((cell) => cell.trim())
      .filter((cell) => cell.length > 0);

    tableHTML += "<tr>";
    cells.forEach((cell) => {
      const sanitizedCell = sanitizeHTML(cell);
      tableHTML += `<${cellTag}>${sanitizedCell}</${cellTag}>`;
    });
    tableHTML += "</tr>";
  });

  tableHTML += "</table>";
  return tableHTML;
};

type TocItem = { id: string; text: string; level: 2 | 3 };

const extractTextDeep = (node: any): string => {
  if (node == null) return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(extractTextDeep).join("");
  if (React.isValidElement(node)) {
    const props = (node as any).props;
    if (props?.text) return String(props.text);
    if (props?.children) return extractTextDeep(props.children);
  }
  if (node?.text) return String(node.text);
  if (node?.children) return extractTextDeep(node.children);
  if (node?.props?.children) return extractTextDeep(node.props.children);
  return "";
};

const buildTocFromBlocks = (content: any): TocItem[] => {
  const out: TocItem[] = [];
  const blocks = Array.isArray(content) ? content : [];

  for (const block of blocks) {
    if (block?.type !== "heading") continue;
    const level = Number(block?.level);
    if (level !== 2) continue;

    const text = extractTextDeep(block?.children).trim();
    if (!text) continue;

    const id = slugify(text);
    out.push({ id, text, level: level as 2 | 3 });
  }

  const seen = new Set<string>();
  return out.filter((x) => {
    if (seen.has(x.id)) return false;
    seen.add(x.id);
    return true;
  });
};

function TableOfContents({
  items,
  offsetTop = 200,
}: {
  items: TocItem[];
  offsetTop?: number;
}) {
  const [activeId, setActiveId] = React.useState<string>("");

  React.useEffect(() => {
    if (!items?.length) return;

    const els = items
      .map((i) => document.getElementById(i.id))
      .filter(Boolean) as HTMLElement[];

    if (!els.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort(
            (a, b) =>
              (a.boundingClientRect.top ?? 0) - (b.boundingClientRect.top ?? 0)
          )[0];

        if (visible?.target?.id) setActiveId(visible.target.id);
      },
      {
        root: null,
        threshold: [0.1, 0.25, 0.5],
      }
    );

    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [items, offsetTop]);

  const scrollToId = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;

    const y = el.getBoundingClientRect().top + window.pageYOffset - offsetTop;
    window.scrollTo({ top: y, behavior: "smooth" });
    window.history.pushState(null, "", `#${id}`);
  };

  if (!items?.length) return null;

  return (
    <>
      {/* Desktop */}
      <div aria-label="Table of contents" className={styles.tocCard}>
        <div className={styles.tocTitle}>Table of Contents</div>
        <nav>
          <ul className={styles.tocList}>
            {items.map((it) => (
              <li
                key={it.id}
                className={it.level === 3 ? styles.tocItemH3 : styles.tocItemH2}
              >
                <button
                  type="button"
                  onClick={() => scrollToId(it.id)}
                  className={
                    activeId === it.id ? styles.tocLinkActive : styles.tocLink
                  }
                >
                  {it.text}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </>
  );
}

/* ------------------ Skeleton while loading ------------------ */

function LoadingSkeleton({ variant }: { variant: "blog" | "case" }) {
  return (
    <div aria-hidden>
      <div className={`${styles.skelLine} ${styles.skelTitle}`} />
      {variant === "blog" ? (
        <div
          className={styles.byline}
          style={{ gap: 12, alignItems: "center" }}
        >
          <div className={styles.skelAvatar} />
          <div className={`${styles.skelLine} ${styles.skelBylineLine}`} />
        </div>
      ) : (
        <section className={styles.metaStrip} style={{ marginTop: 8 }}>
          <div className={`${styles.skelBlock} ${styles.skelMetaCell}`} />
          <div className={`${styles.skelBlock} ${styles.skelMetaCell}`} />
          <div className={`${styles.skelBlock} ${styles.skelMetaCell}`} />
          <div className={`${styles.skelBlock} ${styles.skelMetaCell}`} />
        </section>
      )}
      <div className={`${styles.skelBlock} ${styles.skelHero}`} />
      <div className={`${styles.skelLine} ${styles.skelPara}`} />
      <div className={`${styles.skelLine} ${styles.skelPara}`} />
      <div className={`${styles.skelLine} ${styles.skelPara}`} />
    </div>
  );
}

/* ------------------------- Page ------------------------- */

export default function InsightSmartDetail({
  params,
}: {
  params: Promise<{ type: string; slug: string }>;
}) {
  const { type, slug } = React.use(params);

  const { item, isLoading, error } = useInsightBySlug(slug);

  const articleRef = React.useRef<HTMLElement | null>(null);
  const [showToc, setShowToc] = React.useState(true);

  React.useEffect(() => {
    const el = articleRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => setShowToc(entry.isIntersecting),
      {
        root: null,
        threshold: 0,
        rootMargin: "-200px 0px -200px 0px",
      }
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  // redirect if event/video has redirect_url - URL remains /insights/event/...
  React.useEffect(() => {
    if (!item?.redirect_url) return;
    const url = item.redirect_url;
    if (isExternal(url) || url.startsWith("/")) {
      window.location.replace(url);
    }
  }, [item?.redirect_url]);

  const wantsCaseStudyChrome = type === "case-study";
  const variant: "blog" | "case" = wantsCaseStudyChrome ? "case" : "blog";
  const tocItems = useMemo(
    () => buildTocFromBlocks(item?.content),
    [item?.content]
  );

  if (isLoading) {
    return (
      <>
        <main className={styles.main}>
          <article className={styles.article}>
            <LoadingSkeleton variant={variant} />
          </article>
        </main>
        <Footer />
      </>
    );
  }

  if (error || !item) {
    return (
      <>
        <main className={styles.main} style={{ minHeight: "60vh" }}>
          {showToc && tocItems.length > 0 ? (
            <div className={styles.tocFixedWrap}>
              <div className={styles.tocFixedCard}>
                <div className={styles.tocTitle}>On this page</div>
                <nav aria-label="Table of contents">
                  <ul className={styles.tocList}>
                    {tocItems.map((it) => (
                      <li
                        key={it.id}
                        className={
                          it.level === 3 ? styles.tocItemH3 : styles.tocItemH2
                        }
                      >
                        <button
                          type="button"
                          onClick={() => {
                            const el = document.getElementById(it.id);
                            if (!el) return;
                            const offsetTop = 200;
                            const y =
                              el.getBoundingClientRect().top +
                              window.pageYOffset -
                              offsetTop;
                            window.scrollTo({ top: y, behavior: "smooth" });
                            window.history.pushState(null, "", `#${it.id}`);
                          }}
                          className={styles.tocLink}
                        >
                          {it.text}
                        </button>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>
            </div>
          ) : null}
          <article className={styles.article}>
            <div className={styles.errorState}>
              <h1 className={styles.errorTitle}>Post Not Found</h1>
              <p className={styles.errorMessage}>
                The content you&apos;re looking for doesn&apos;t exist or may
                have been removed.
              </p>
              <Link href="/insights" className={styles.errorLink}>
                ← Back to Insights
              </Link>
            </div>
          </article>
        </main>
        <Footer />
      </>
    );
  }

  // Support multiple authors - use first author as primary for backward compatibility
  const authors =
    item.authors && item.authors.length > 0
      ? item.authors
      : [
          {
            name: item.author || "Shuru",
            title: item.authorTitle || null,
            avatarUrl: item.authorAvatarUrl || null,
          },
        ];
  const primaryAuthor = authors[0];
  const author = primaryAuthor.name;
  const authorTitle = primaryAuthor.title || "";
  const date = item.formattedInsightPublishDate || "";
  const cover = item.thumbnail;
  const authorAvatarUrl = primaryAuthor.avatarUrl || null;

  // if event/video has redirect_url, show a minimal message while the effect runs
  const isEventOrVideo = type === "event" || type === "video";
  if (isEventOrVideo && item.redirect_url) {
    return (
      <>
        <main className={styles.main}>
          <article className={styles.article}>
            <LoadingSkeleton variant="blog" />
          </article>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <main className={styles.main}>
        <article ref={articleRef} className={styles.article}>
          <h1 className={styles.title}>{item.title}</h1>

          {wantsCaseStudyChrome ? (
            <>
              {cover && (
                <figure className={styles.hero}>
                  <Image
                    src={cover}
                    alt={item.title}
                    width={1600}
                    height={900}
                    className={styles.heroImg}
                    priority
                    sizes="(min-width: 1024px) 1024px, 100vw"
                  />
                </figure>
              )}

              <section
                className={styles.metaStrip}
                aria-label="Case study metadata"
              >
                <div
                  className={`${styles.metaCell} ${styles.metaCellCategory}`}
                >
                  <span className={styles.metaIcon} aria-hidden>
                    ▦
                  </span>
                  <div className={styles.metaText}>
                    <div className={styles.metaValue}>Case Study</div>
                  </div>
                </div>

                <div className={`${styles.metaCell} ${styles.metaCellDate}`}>
                  <span className={styles.metaIcon} aria-hidden>
                    🗓️
                  </span>
                  <div className={styles.metaText}>
                    <div className={styles.metaValue}>{date}</div>
                  </div>
                </div>

                <div className={`${styles.metaCell} ${styles.metaCellAuthor}`}>
                  <span className={styles.metaIcon} aria-hidden>
                    ✒️
                  </span>
                  <div className={styles.metaText}>
                    <div className={styles.metaValue}>
                      {authors.length === 1
                        ? authors[0].name
                        : authors.length === 2
                          ? `${authors[0].name} & ${authors[1].name}`
                          : `${authors[0].name} & ${authors.length - 1} more`}
                    </div>
                  </div>
                </div>

                <ShareButtons title={item.title} variant="case" />
              </section>
            </>
          ) : (
            <div className={styles.bylineWrapper}>
              <div className={styles.byline}>
                {/* Display multiple authors if available */}
                {authors.length > 1 ? (
                  <>
                    <div style={{ display: "flex", alignItems: "center" }}>
                      {authors.slice(0, 3).map((auth, idx) => (
                        <div
                          key={idx}
                          style={{
                            marginLeft: idx > 0 ? "-8px" : "0",
                            position: "relative" as const,
                            zIndex: 3 - idx,
                          }}
                        >
                          {auth.avatarUrl ? (
                            <Image
                              src={auth.avatarUrl}
                              alt={`${auth.name} avatar`}
                              width={40}
                              height={40}
                              className={styles.avatarImg}
                              loading="lazy"
                              decoding="async"
                              style={{
                                border: "2px solid white",
                                borderRadius: "50%",
                              }}
                            />
                          ) : (
                            <div
                              className={styles.avatar}
                              aria-hidden="true"
                              style={{
                                border: "2px solid white",
                                fontSize: "0.75rem",
                              }}
                            >
                              {getInitials(auth.name)}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                    <div className={styles.bylineText}>
                      <div className={styles.authorLine}>
                        <span className={styles.author}>
                          {authors.length === 2
                            ? authors
                                .map((a) =>
                                  a.title ? `${a.name} (${a.title})` : a.name
                                )
                                .join(" & ")
                            : `${authors[0].name}${authors[0].title ? ` (${authors[0].title})` : ""} & ${authors.length - 1} more`}
                        </span>
                      </div>
                      {date && <time className={styles.date}>{date}</time>}
                    </div>
                  </>
                ) : (
                  <>
                    {/* Single author display */}
                    {authorAvatarUrl ? (
                      <Image
                        src={authorAvatarUrl}
                        alt={`${author} avatar`}
                        width={40}
                        height={40}
                        className={styles.avatarImg}
                        loading="lazy"
                        decoding="async"
                      />
                    ) : (
                      <div className={styles.avatar} aria-hidden="true">
                        {getInitials(author)}
                      </div>
                    )}
                    <div className={styles.bylineText}>
                      <div className={styles.authorLine}>
                        <span className={styles.author}>
                          {authorTitle ? `${author} (${authorTitle})` : author}
                        </span>
                      </div>
                      {date && <time className={styles.date}>{date}</time>}
                    </div>
                  </>
                )}
              </div>

              <ShareButtons title={item.title} variant="blog" />
            </div>
          )}

          {!wantsCaseStudyChrome && cover && (
            <figure className={styles.hero}>
              <Image
                src={cover}
                alt={item.title}
                width={1600}
                height={900}
                className={styles.heroImg}
                priority
                sizes="(min-width: 1024px) 1024px, 100vw"
              />
            </figure>
          )}

          <div className={styles.tocLayout}>
            {tocItems?.length > 0 ? (
              <aside className={styles.tocRail} aria-label="Table of contents">
                <TableOfContents items={tocItems} />
              </aside>
            ) : null}
            <div className={styles.body}>
              <BlocksRenderer
                content={item.content as BlocksContent}
                blocks={{
                  paragraph: ({ children }) => (
                    <p className={styles.paragraph}>{children}</p>
                  ),
                  heading: ({ children, level }) => {
                    const Tag = `h${level}` as keyof JSX.IntrinsicElements;

                    const getHeadingClass = (lvl: number) => {
                      switch (lvl) {
                        case 1:
                          return styles.h1;
                        case 2:
                          return styles.h2;
                        case 3:
                          return styles.h3;
                        default:
                          return styles.h4;
                      }
                    };

                    const className = getHeadingClass(level);

                    const text = extractTextDeep(children);
                    const id = slugify(text);

                    return (
                      <Tag className={className} id={id}>
                        {children}
                      </Tag>
                    );
                  },
                  link: ({ children, url }) => {
                    const isAnchor =
                      url.startsWith("#") || url.startsWith("/#");
                    if (isAnchor) {
                      const anchor = url.startsWith("/#")
                        ? url.substring(1)
                        : url;
                      const normalizedAnchor = anchor.startsWith("#")
                        ? anchor
                        : `#${anchor}`;
                      const handleAnchorClick = (
                        e: React.MouseEvent<HTMLAnchorElement>
                      ) => {
                        e.preventDefault();
                        const targetId = normalizedAnchor.substring(1);
                        setTimeout(() => {
                          const element = document.getElementById(targetId);
                          if (element) {
                            const navbarHeight = 200;
                            const elementPosition =
                              element.getBoundingClientRect().top;
                            const offsetPosition =
                              elementPosition +
                              window.pageYOffset -
                              navbarHeight;
                            window.scrollTo({
                              top: offsetPosition,
                              behavior: "smooth",
                            });
                            window.history.pushState(
                              null,
                              "",
                              normalizedAnchor
                            );
                          }
                        }, 100);
                      };
                      return (
                        <a
                          href={normalizedAnchor}
                          className={styles.link}
                          onClick={handleAnchorClick}
                        >
                          {children}
                        </a>
                      );
                    }
                    return (
                      <a
                        href={url}
                        className={styles.link}
                        target={isExternal(url) ? "_blank" : undefined}
                        rel={
                          isExternal(url) ? "noopener noreferrer" : undefined
                        }
                      >
                        {children}
                      </a>
                    );
                  },
                  list: ({ children, format }) => {
                    const Tag = format === "ordered" ? "ol" : "ul";
                    return <Tag className={styles.list}>{children}</Tag>;
                  },
                  image: ({ image }) => {
                    const img = image as unknown as {
                      url: string;
                      alternativeText?: string | null;
                      width?: number;
                      height?: number;
                      formats?: {
                        large?: { url: string; width: number; height: number };
                        medium?: {
                          url: string;
                          width: number;
                          height: number;
                        };
                        small?: { url: string; width: number; height: number };
                      };
                    };
                    const src =
                      img.formats?.large?.url ||
                      img.formats?.medium?.url ||
                      img.url ||
                      "";
                    if (!src) return null;
                    const width =
                      img.formats?.large?.width || img.width || 1200;
                    const height =
                      img.formats?.large?.height || img.height || 675;
                    return (
                      <figure className={styles.figure}>
                        <Image
                          src={src}
                          alt={img.alternativeText || ""}
                          width={width}
                          height={height}
                          className={styles.figureImg}
                          sizes="(min-width: 1024px) 820px, 100vw"
                        />
                      </figure>
                    );
                  },
                  code: (props: any) => {
                    const { plainText } = props;
                    const language = props.language || "text";

                    const isCustomTable =
                      plainText &&
                      plainText.trim().startsWith("<cms-custom-table>");

                    if (isCustomTable) {
                      const tableHTML = parseCustomTable(plainText);
                      return (
                        <div
                          className={styles.customTable}
                          dangerouslySetInnerHTML={{ __html: tableHTML }}
                        />
                      );
                    }

                    return (
                      <div className={styles.codeWrap} data-lang={language}>
                        {language && (
                          <span className={styles.codeLang}>{language}</span>
                        )}
                        <CopyButton text={plainText || ""} />
                        <SyntaxHighlighter
                          language={language}
                          style={oneDark}
                          customStyle={{
                            margin: 0,
                            paddingTop: "48px",
                            paddingBottom: "16px",
                            borderRadius: "8px",
                            fontSize: "0.9rem",
                          }}
                          showLineNumbers
                        >
                          {plainText || ""}
                        </SyntaxHighlighter>
                      </div>
                    );
                  },
                  quote: ({ children }) => (
                    <blockquote className={styles.quote}>{children}</blockquote>
                  ),
                }}
                modifiers={{
                  bold: ({ children }) => (
                    <strong style={{ color: "hsl(0 0 30)", fontWeight: 600 }}>
                      {children}
                    </strong>
                  ),
                  italic: ({ children }) => <em>{children}</em>,
                  underline: ({ children }) => <u>{children}</u>,
                  strikethrough: ({ children }) => <s>{children}</s>,
                  code: ({ children }) => (
                    <code className={styles.inlineCode}>{children}</code>
                  ),
                }}
              />
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
