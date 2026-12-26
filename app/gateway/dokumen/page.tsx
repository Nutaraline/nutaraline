import type { Metadata } from "next";
import GatewayShell from "@/components/gateway-shell";
import GatewayDocs from "@/components/gateway-docs";
import { pageMetadata } from "@/lib/seo";
import { DOCS_HERO, DOCS_SECTIONS } from "@/lib/docs-content";
import { buildGatewayView, fetchGateway } from "@/lib/gateway";

const seo = {
  path: "/gateway/dokumen",
  title: "Dokumentasi API — Gateway",
  description:
    "Dokumentasi lengkap API Nutaraline Gateway: mulai cepat, SDK, katalog model, gambar & video, Decision, endpoint, paket & saldo, kode kendala, dan pembaruan.",
};

export const metadata: Metadata = pageMetadata(seo);
export const dynamic = "force-dynamic";

export default async function Page() {
  const initial = await fetchGateway();
  const catalog = buildGatewayView(initial).catalog;
  const models = catalog.filter((m) => m.kind === "text");
  const mediaModels = catalog.filter(
    (m) => m.kind === "image" || m.kind === "video",
  );
  return (
    <GatewayShell
      path={seo.path}
      seoTitle={seo.title}
      description={seo.description}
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
          />
        </div>
      </section>
    </GatewayShell>
  );
}
