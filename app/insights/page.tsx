// app/insights/page.tsx
import JsonLd from "@/components/JsonLd";
import InsightsClient from "./InsightsClient";
import { SITE_URL } from "@/lib/schema/jsonld";

export default function InsightsPage() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "@id": `${SITE_URL}/insights#collection`,
      url: `${SITE_URL}/insights`,
      name: "Our Insights",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#org` },
    },
    {
      "@context": "https://schema.org",
      "@type": "Blog",
      "@id": `${SITE_URL}/insights#blog`,
      url: `${SITE_URL}/insights`,
      name: "ShuruTech Insights",
      publisher: { "@id": `${SITE_URL}/#org` },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        {
          "@type": "ListItem",
          position: 2,
          name: "Insights",
          item: `${SITE_URL}/insights`,
        },
      ],
    },
  ];

  return (
    <>
      <JsonLd id="insights-jsonld" data={jsonLd} />
      <InsightsClient />
    </>
  );
}
