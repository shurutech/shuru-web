import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/admin/", "/ai"],
      },
    ],
    sitemap: "https://shurutech.com/sitemap.xml",
  };
}
