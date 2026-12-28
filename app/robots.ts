import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  const live = process.env.VERCEL_ENV === "production";
  return { rules: { userAgent: "*", ...(live ? { allow: "/" } : { disallow: "/" }) }, sitemap: `${site.url}/sitemap.xml` };
}
