import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SchemaScript } from "@/components/schema-script";
import { buildMetadata, siteUrl } from "@/lib/seo";
import { blogPosts } from "@/lib/site-content";

type BlogPostPageProps = {
  params: {
    slug: string;
  };
};

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: BlogPostPageProps): Metadata {
  const post = blogPosts.find((entry) => entry.slug === params.slug);

  if (!post) {
    return buildMetadata({
      title: "Blog",
      description: "Volunteer Homeworks blog article",
      path: "/blog",
    });
  }

  return buildMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
  });
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  const post = blogPosts.find((entry) => entry.slug === params.slug);

  if (!post) {
    notFound();
  }

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.isoDate,
    author: {
      "@type": "Organization",
      name: "Volunteer Homeworks",
    },
    publisher: {
      "@type": "Organization",
      name: "Volunteer Homeworks",
      url: siteUrl,
    },
    mainEntityOfPage: `${siteUrl}/blog/${post.slug}`,
  };

  return (
    <>
      <SchemaScript data={articleSchema} />
      <section className="hero-surface hero-interior">
        <div className="site-shell article-hero">
          <p className="eyebrow">Volunteer Homeworks Blog</p>
          <h1>{post.title}</h1>
          <div className="article-meta">
            <span>{post.published}</span>
            <span>{post.readingTime}</span>
          </div>
          <p>{post.description}</p>
        </div>
      </section>

      <section className="section section-light">
        <div className="site-shell article-layout">
          {post.sections.map((section) => (
            <section className="article-section" key={section.heading}>
              <h2>{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {section.bullets ? (
                <ul>
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
        </div>
      </section>
    </>
  );
}
