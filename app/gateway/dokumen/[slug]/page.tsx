import type { Metadata } from "next";
import { notFound } from "next/navigation";
import GatewayShell from "@/components/gateway-shell";
import GatewayDocs from "@/components/gateway-docs";
import { pageMetadata } from "@/lib/seo";
import { DOCS_HERO, DOCS_SECTIONS } from "@/lib/docs-content";
import { DOC_SLUGS, SLUG_TO_ID } from "@/lib/docs-slugs";
import { buildGatewayView, fetchGateway } from "@/lib/gateway";

export const dynamic = "force-dynamic";

export function generateStaticParams() {
  return Object.values(DOC_SLUGS).map((slug) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const id = SLUG_TO_ID[slug];
  const section = DOCS_SECTIONS.find((s) => s.id === id);
  const title = section
    ? `${section.title} - Dokumentasi API - Gateway`
    : "Dokumentasi API - Gateway";
  return pageMetadata({
    path: `/gateway/dokumen/${slug}`,
    title,
    description:
      "Dokumentasi lengkap API Nutaraline Gateway: mulai cepat, SDK, katalog model, gambar & video, Decision, endpoint, paket & saldo, kode kendala, dan pembaruan.",
  });
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const id = SLUG_TO_ID[slug];
  if (!id) notFound();
  const initial = await fetchGateway();
  const catalog = buildGatewayView(initial).catalog;
  const models = catalog.filter((m) => m.kind === "text");
  const mediaModels = catalog.filter(
    (m) => m.kind === "image" || m.kind === "video",
  );

  return (
    <GatewayShell
      path={`/gateway/dokumen/${slug}`}
      seoTitle="Dokumentasi API - Gateway"
      description="Dokumentasi lengkap API Nutaraline Gateway."
      crumbLabel="Dokumentasi API"
      parentCrumb={{ label: "Gateway", href: "/gateway" }}
    >
      <section className="gw-tab-panel gw-docs-panel">
        <div className="gw-wrap">
          <GatewayDocs
            hero={DOCS_HERO}
            sections={DOCS_SECTIONS}
            models={models}
            mediaModels={mediaModels}
            activeId={id}
            basePath="/gateway/dokumen"
          />
        </div>
      </section>
    </GatewayShell>
  );
}
