import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/software", "/firms", "/price-audits"].map((path) => ({
    url: `https://athynlabs.com${path}`,
    lastModified: new Date(),
  }));
}
