import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/checkout", "/merci"],
    },
    sitemap: "https://www.airnet.ma/sitemap.xml",
  };
}
