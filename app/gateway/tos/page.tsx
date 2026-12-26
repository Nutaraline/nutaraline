import type { Metadata } from "next";
import GatewayShell from "@/components/gateway-shell";
import { pageMetadata } from "@/lib/seo";
import { TOS_HERO, TOS_SECTIONS } from "@/lib/tos-content";
import GatewayTos from "@/components/gateway-tos";

const seo = {
  path: "/gateway/tos",
  title: "Ketentuan Layanan - Gateway",
  description:
    "Syarat Layanan Nutaraline: ketentuan penggunaan API, NutaraPass, tarif, saldo, pembayaran, keamanan, dan perubahan layanan.",
};

export const metadata: Metadata = pageMetadata(seo);

export default function Page() {
  return (
    <GatewayShell
      path={seo.path}
      seoTitle={seo.title}
      description={seo.description}
      crumbLabel="Ketentuan Layanan"
      parentCrumb={{ label: "Gateway", href: "/gateway" }}
    >
      <section className="gw-tab-panel gw-docs-panel">
        <div className="gw-wrap">
          <GatewayTos hero={TOS_HERO} sections={TOS_SECTIONS} />
        </div>
      </section>
    </GatewayShell>
  );
}
