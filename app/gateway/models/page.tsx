import type { Metadata } from "next";
import GatewayShell from "@/components/gateway-shell";
import GatewayModelPools from "@/components/gateway-model-pools";
import GatewayModelCatalog from "@/components/gateway-model-catalog";
import GatewayArchiveHistory from "@/components/gateway-archive-history";
import { pageMetadata } from "@/lib/seo";
import {
  buildGatewayView,
  fetchDecisionCatalog,
  fetchGateway,
} from "@/lib/gateway";

const seo = {
  path: "/gateway/models",
  title: "Model — Gateway",
  description:
    "Daftar model AI Nutaraline: harga input/output per juta token, pemakaian 24 jam, serta Dedicated LoRA Pool dan NutaraPass Pool.",
};

export const metadata: Metadata = pageMetadata(seo);

export const dynamic = "force-dynamic";

export default async function Page() {
  const [initial, decisions] = await Promise.all([
    fetchGateway(),
    fetchDecisionCatalog(),
  ]);
  const view = buildGatewayView(initial);
  const catalog = [...view.catalog, ...decisions];

  return (
    <GatewayShell
      path={seo.path}
      seoTitle={seo.title}
      description={seo.description}
      crumbLabel="Model"
      parentCrumb={{ label: "Gateway", href: "/gateway" }}
    >
      <GatewayModelPools />
      <section className="gw-tab-panel gw-mc-panel">
        <div className="gw-wrap">
          <GatewayModelCatalog catalog={catalog} />
          <GatewayArchiveHistory
            archived={view.archived}
            models={catalog}
            perf={view.perf.models}
          />
        </div>
      </section>
    </GatewayShell>
  );
}
