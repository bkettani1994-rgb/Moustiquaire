import type { MetadataRoute } from "next";

const SITE_URL = "https://www.airnet.ma";

const routes = [
  "",
  "/produit",
  "/faq",
  "/contact",
  "/a-propos",
  "/livraison",
  "/confidentialite",
  "/cgv",
  "/retours",
  "/mentions-legales",
  "/panier",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1 : route === "/produit" ? 0.9 : 0.6,
  }));
}
