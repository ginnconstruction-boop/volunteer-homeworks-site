import type { MetadataRoute } from "next";
import { blogPosts } from "@/lib/site-content";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://volunteerhomeworks.com",
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: "https://volunteerhomeworks.com/services",
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: "https://volunteerhomeworks.com/about",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://volunteerhomeworks.com/gallery",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://volunteerhomeworks.com/reviews",
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: "https://volunteerhomeworks.com/blog",
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: "https://volunteerhomeworks.com/contact",
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: "https://volunteerhomeworks.com/book-appointment",
      changeFrequency: "monthly",
      priority: 0.9,
    },
    ...blogPosts.map((post) => ({
      url: `https://volunteerhomeworks.com/blog/${post.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
