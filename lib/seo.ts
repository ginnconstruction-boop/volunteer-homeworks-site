import type { Metadata } from "next";

export const siteUrl = "https://volunteerhomeworks.com";

type BuildMetadataInput = {
  title: string;
  description: string;
  path: string;
};

export function buildMetadata({
  title,
  description,
  path,
}: BuildMetadataInput): Metadata {
  const fullTitle =
    title === "Volunteer Homeworks"
      ? "Volunteer Homeworks | Reliable Handyman Services in Middle Tennessee"
      : `${title} | Volunteer Homeworks`;

  return {
    title: fullTitle,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: `${siteUrl}${path}`,
      siteName: "Volunteer Homeworks",
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}
