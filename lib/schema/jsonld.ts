// lib/schema/jsonld.ts
export const SITE_URL = "https://shurutech.com";

export function absoluteUrl(path: string) {
  if (!path) return SITE_URL;
  if (path.startsWith("http")) return path;
  return `${SITE_URL}${path.startsWith("/") ? "" : "/"}${path}`;
}

export function orgJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#org`,
    name: "ShuruTech",
    url: SITE_URL,
    logo: `${SITE_URL}/images/shuru-logo-white.png`,
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: "ShuruTech",
    url: SITE_URL,
  };
}

export function webpageJsonLd(opts: {
  title: string;
  path: string;
  type?: string;
}) {
  const pageUrl = absoluteUrl(opts.path);
  return {
    "@context": "https://schema.org",
    "@type": opts.type ?? "WebPage",
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name: opts.title,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#org` },
  };
}

export function serviceJsonLd(opts: {
  name: string;
  description?: string;
  path: string;
}) {
  const url = absoluteUrl(opts.path);
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: opts.name,
    description: opts.description,
    url,
    provider: { "@id": `${SITE_URL}/#org` },
    areaServed: [
      { "@type": "Country", name: "United States" },
      { "@type": "Country", name: "Canada" },
      { "@type": "Country", name: "Mexico" },

      { "@type": "Country", name: "United Kingdom" },
      { "@type": "Country", name: "Ireland" },
      { "@type": "Country", name: "Germany" },
      { "@type": "Country", name: "France" },
      { "@type": "Country", name: "Netherlands" },
      { "@type": "Country", name: "Belgium" },
      { "@type": "Country", name: "Switzerland" },
      { "@type": "Country", name: "Sweden" },
      { "@type": "Country", name: "Norway" },
      { "@type": "Country", name: "Denmark" },
      { "@type": "Country", name: "Finland" },
      { "@type": "Country", name: "Spain" },
      { "@type": "Country", name: "Italy" },
      { "@type": "Country", name: "Austria" },
      { "@type": "Country", name: "Poland" },
      { "@type": "Country", name: "Czech Republic" },
      { "@type": "Country", name: "Portugal" },

      { "@type": "Country", name: "United Arab Emirates" },
      { "@type": "Country", name: "Saudi Arabia" },
      { "@type": "Country", name: "Qatar" },
      { "@type": "Country", name: "Kuwait" },
      { "@type": "Country", name: "Bahrain" },
      { "@type": "Country", name: "Oman" },

      { "@type": "Country", name: "India" },
      { "@type": "Country", name: "Singapore" },
      { "@type": "Country", name: "Japan" },
      { "@type": "Country", name: "South Korea" },
      { "@type": "Country", name: "Australia" },
      { "@type": "Country", name: "New Zealand" },
      { "@type": "Country", name: "Indonesia" },
      { "@type": "Country", name: "Philippines" },
      { "@type": "Country", name: "Malaysia" },
      { "@type": "Country", name: "Thailand" },
      { "@type": "Country", name: "Vietnam" },

      { "@type": "Country", name: "Brazil" },
      { "@type": "Country", name: "Argentina" },
      { "@type": "Country", name: "Chile" },
      { "@type": "Country", name: "Colombia" },

      { "@type": "Country", name: "South Africa" },
      { "@type": "Country", name: "Nigeria" },
      { "@type": "Country", name: "Kenya" },
      { "@type": "Country", name: "Egypt" },

      { "@type": "AdministrativeArea", name: "Worldwide" },
    ],
    mainEntityOfPage: { "@id": `${url}#webpage` },
    serviceType: opts.name,
    category: "Technology Services",
  };
}

export function breadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: it.name,
      item: absoluteUrl(it.path),
    })),
  };
}

export function peopleJsonLd(
  people: Array<{ name: string; jobTitle: string; imagePath?: string }>
) {
  return people.map((p) => ({
    "@context": "https://schema.org",
    "@type": "Person",
    name: p.name,
    jobTitle: p.jobTitle,
    image: p.imagePath ? absoluteUrl(p.imagePath) : undefined,
    worksFor: { "@id": `${SITE_URL}/#org` },
  }));
}

export function reviewsJsonLd(
  reviews: Array<{
    authorName?: string;
    authorRole?: string;
    rating?: number;
    quote: string;
  }>
) {
  return reviews.map((r) => ({
    "@context": "https://schema.org",
    "@type": "Review",
    reviewBody: r.quote,
    reviewRating: r.rating
      ? {
          "@type": "Rating",
          ratingValue: r.rating,
          bestRating: "5",
        }
      : undefined,
    author: {
      "@type": "Person",
      name: r.authorName || "Employee",
      jobTitle: r.authorRole || undefined,
    },
    itemReviewed: {
      "@id": `${SITE_URL}/#org`,
    },
  }));
}
