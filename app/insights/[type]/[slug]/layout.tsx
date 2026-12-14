import type { Metadata } from "next";

type Props = {
  params: Promise<{ type: string; slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { type, slug } = await params;

  try {
    // Fetch directly from CMS instead of calling our own API
    const { CMS_BASE_URL, CMS_TOKEN } = await import("@/app/api/api.config");

    const qs = new URLSearchParams();
    qs.set("filters[slug][$eq]", slug || "");
    qs.set("populate[coverImage]", "true");
    // Support multiple authors
    qs.set("populate[authors][populate]", "avatar");
    // Keep author for backward compatibility
    qs.set("populate[author][populate]", "avatar");
    qs.set("populate[seo]", "true");

    const res = await fetch(`${CMS_BASE_URL}insights?${qs.toString()}`, {
      headers: {
        Authorization: `Bearer ${CMS_TOKEN}`,
        "Content-Type": "application/json",
      },
      next: { revalidate: 3600 },
    });

    if (!res.ok) throw new Error("Failed to fetch");

    const data = await res.json();
    const item = data?.data?.[0];

    if (!item) {
      return {
        title: "Insight Not Found - Shurutech",
        description: "The requested insight could not be found.",
      };
    }

    // Check for SEO metadata first, fallback to title
    const title = item.seo?.metaTitle || item.title || "Insight";

    // Check for SEO description first, fallback to extracting from content
    let description = item.seo?.metaDescription || "";

    if (!description && item.content && Array.isArray(item.content)) {
      description = item.content
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        .map((block: any) => {
          if (block.children && Array.isArray(block.children)) {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            return block.children.map((c: any) => c.text || "").join("");
          }
          return "";
        })
        .join(" ")
        .trim()
        .slice(0, 160);
    }

    // Final fallback if still no description
    if (!description) {
      description = "Read this insight from Shurutech.";
    }

    // Handle cover image - check if it's a string URL or object
    let thumbnail = "https://shurutech.com/images/about-us-bg.jpg";
    if (item.coverImage) {
      if (typeof item.coverImage === "string") {
        thumbnail = item.coverImage;
      } else if (typeof item.coverImage === "object") {
        thumbnail =
          item.coverImage.formats?.large?.url ||
          item.coverImage.formats?.medium?.url ||
          item.coverImage.url ||
          thumbnail;
      }
    }

    // Ensure thumbnail has full URL
    if (thumbnail && !thumbnail.startsWith("http")) {
      thumbnail = `${process.env.NEXT_PUBLIC_CMS_URL || ""}${thumbnail}`;
    }

    // Handle authors - support multiple authors, fallback to single author
    let authorsList: string[] = [];
    if (
      item.authors &&
      Array.isArray(item.authors) &&
      item.authors.length > 0
    ) {
      type AuthorType = string | { name?: string | null } | null | undefined;
      authorsList = item.authors
        .map((author: AuthorType) => {
          if (typeof author === "string") return author;
          if (author && typeof author === "object" && author.name)
            return author.name;
          return null;
        })
        .filter((name: string | null): name is string => name !== null);
    } else if (item.author) {
      // Fallback to single author for backward compatibility
      if (typeof item.author === "string") {
        authorsList = [item.author];
      } else if (item.author.name) {
        authorsList = [item.author.name];
      }
    }

    // Default to "Shuru" if no authors found
    if (authorsList.length === 0) {
      authorsList = ["Shuru"];
    }

    const publishedDate = item.publishedAt || item.createdAt;

    return {
      title: title,
      description,
      authors: authorsList.map((name) => ({ name })),
      openGraph: {
        title,
        description,
        url: `https://shurutech.com/insights/${type}/${slug}`,
        siteName: "Shurutech",
        images: [
          {
            url: thumbnail,
            width: 1600,
            height: 900,
            alt: title,
          },
        ],
        locale: "en_US",
        type: "article",
        publishedTime: publishedDate,
        authors: authorsList,
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
        images: [thumbnail],
        creator: "@shurutech",
      },
      alternates: {
        canonical: `https://shurutech.com/insights/${type}/${slug}`,
      },
    };
  } catch {
    return {
      title: "Insight - Shurutech",
      description: "Read this insight from Shurutech.",
    };
  }
}

export default function InsightDetailLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
