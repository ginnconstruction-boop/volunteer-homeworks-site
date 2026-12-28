import type { MetadataRoute } from "next";
import { posts } from "@/lib/posts";
import { services, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/services", ...services.map((s) => `/services/${s.slug}`), "/instant-estimate", "/service-area", "/about", "/contact", "/privacy", "/blog", ...posts.map((p) => `/blog/${p.slug}`)];
  return paths.map((p) => ({ url: `${site.url}${p}` }));
}
