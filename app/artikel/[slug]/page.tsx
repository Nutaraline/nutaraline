import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/page-hero";
import JsonLd from "@/components/json-ld";
import { StickyBar, WhatsAppFab } from "@/components/chrome";
import { FooterBlock } from "@/components/blocks";
import { POSTS } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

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
          index="04"
          eyebrow={post.cat}
          title={post.title}
          lead={post.excerpt}
          crumbLabel="Artikel"
        >
          <p className="page-lead" style={{ marginBottom: 0 }}>
            <time dateTime={post.iso}>{post.date}</time>
          </p>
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
      />
    </>
  );
}
