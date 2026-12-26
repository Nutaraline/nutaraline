import type { Metadata } from "next";
import GatewayShell from "@/components/gateway-shell";
import GatewayTopup from "@/components/gateway-topup";
import { pageMetadata } from "@/lib/seo";
import { buildGatewayView, fetchGateway } from "@/lib/gateway";

const seo = {
  path: "/gateway/topup",
  title: "Isi Saldo - Gateway",
  description:
    "Isi saldo Nutaraline Gateway untuk memakai model AI tanpa khawatir kuota habis.",
};

export const metadata: Metadata = pageMetadata(seo);

export const dynamic = "force-dynamic";

export default async function Page() {
  const initial = await fetchGateway();
  const catalog = buildGatewayView(initial).catalog;
  return (
    <GatewayShell
      path={seo.path}
      seoTitle={seo.title}
      description={seo.description}
      crumbLabel="Isi Saldo"
      parentCrumb={{ label: "Gateway", href: "/gateway" }}
    >
      <section className="gw-tab-panel gw-topup-panel">
        <div className="gw-wrap">
          <GatewayTopup catalog={catalog} />
        </div>
      </section>
    </GatewayShell>
  );
}
