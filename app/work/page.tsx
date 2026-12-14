// app/work/page.tsx
import JsonLd from "@/components/JsonLd";
import WorkClient from "./WorkClient";
import { SITE_URL, webpageJsonLd, breadcrumbJsonLd } from "@/lib/schema/jsonld";

export default function WorkPage() {
  const jsonLd = [
    webpageJsonLd({
      title: "Our Portfolio",
      path: "/work",
      type: "CollectionPage",
    }),
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "@id": `${SITE_URL}/work#collection`,
      url: `${SITE_URL}/work`,
      name: "Our Portfolio",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#org` },
    },
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Work", path: "/work" },
    ]),
  ];

  //   Optional but recommended, add ItemList only if you can server fetch

  // If you later expose a server fetch call that returns the same case studies for page 1, then add:
  // {
  //   "@context": "https://schema.org",
  //   "@type": "ItemList",
  //   "@id": `${SITE_URL}/work#items`,
  //   numberOfItems: items.length,
  //   itemListElement: items.map((i, idx) => ({
  //     "@type": "ListItem",
  //     position: idx + 1,
  //     name: i.clientName || i.title,
  //     url: i.slug ? `${SITE_URL}/insights/case-study/${i.slug}` : undefined
  //   }))
  // }

  return (
    <>
      <JsonLd id="work-jsonld" data={jsonLd} />
      <WorkClient />
    </>
  );
}
