import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";
import { POSTS } from "@/lib/content";
import { MoreLink } from "@/components/sections/more-link";
import { SecHead } from "@/components/sections/sec-head";

export function PostsBlock({ full = false }: { full?: boolean }) {
  const list = full ? POSTS : POSTS.slice(0, 3);
  return (
    <section id="blog" className="sect sect--flat" aria-labelledby="blog-title">
      <div className="wrap">
        {full ? (
          <h2 id="blog-title" className="sr-only">
            Artikel
          </h2>
        ) : (
          <SecHead
            eyebrow="Bacaan untuk keputusan"
            title="Artikel"
            idx="04 / Journal"
            id="blog-title"
          />
        )}

        <Reveal stagger>
          <div className="posts">
            {list.map((p) => (
              <article className="post" key={p.slug}>
                <time dateTime={p.iso}>{p.date}</time>
                <h3>
                  <Link href={`/artikel/${p.slug}`}>{p.title}</Link>
                </h3>
                <span className="cat">{p.cat}</span>
              </article>
            ))}
          </div>
        </Reveal>

        {!full && <MoreLink href="/artikel" label="Baca semua artikel" />}
      </div>
    </section>
  );
}
