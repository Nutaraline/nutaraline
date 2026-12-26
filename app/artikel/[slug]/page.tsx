import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/page-hero";
import JsonLd from "@/components/json-ld";
import { StickyBar, WhatsAppFab } from "@/components/chrome";
import { FooterBlock } from "@/components/blocks";
import { POSTS } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

const CAT_ICON: Record<string, string> = {
  Biaya: "M3 7V5h16v3M3 8h18v12H3V8Zm18 4h-6v4h6",
  Keputusan: "m9 12 2 2 4-4M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z",
  Risiko: "M12 3 5 6v6c0 4.4 3 7.3 7 9 4-1.7 7-4.6 7-9V6l-7-3Z",
  Operasional: "M4 19V5m0 14h16M8 15l3-4 3 3 4-6",
};

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const post = POSTS.find((p) => p.slug === slug);
  if (!post) return { title: "Artikel tidak ditemukan" };
  return pageMetadata({
    path: `/artikel/${post.slug}`,
    title: `${post.title} - Artikel`,
    description: post.excerpt,
    article: {
      publishedTime: post.iso,
      modifiedTime: post.iso,
      section: post.cat,
      tags: ["Nutaraline", post.cat],
    },
  });
}

export default async function Page({ params }: Params) {
  const { slug } = await params;
  const post = POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <>
      <StickyBar />
      <main id="main-content">
        <PageHero
          eyebrow=""
          title={post.title}
          lead={post.excerpt}
          crumbLabel="Artikel"
          crumbHref="/artikel"
          titleClassName="art-title"
        >
          <div className="art-badges">
            <span className="art-badge">
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path
                  d={CAT_ICON[post.cat] ?? CAT_ICON.Risiko}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              {post.cat}
            </span>
            <span className="art-badge is-date">
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <rect
                  x="4"
                  y="5"
                  width="16"
                  height="16"
                  rx="2"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                />
                <path
                  d="M8 3v4m8-4v4M4 10h16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
              </svg>
              <time dateTime={post.iso}>{post.date}</time>
            </span>
          </div>
        </PageHero>
        <section className="sect" aria-labelledby="article-title">
          <div className="wrap">
            <h2 id="article-title" className="sr-only">
              {post.title}
            </h2>
            <div className="about-wide article-body">
              {post.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="more-wrap">
              <Link className="more" href="/artikel">
                Semua artikel <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <FooterBlock />
      <WhatsAppFab />
      <JsonLd
        path={`/artikel/${post.slug}`}
        title={post.title}
        description={post.excerpt}
        article={{
          slug: post.slug,
          title: post.title,
          excerpt: post.excerpt,
          date: post.date,
          iso: post.iso,
          cat: post.cat,
          body: post.body,
        }}
      />
    </>
  );
}
