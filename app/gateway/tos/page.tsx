import type { Metadata } from "next";
import GatewayShell from "@/components/gateway-shell";
import { pageMetadata } from "@/lib/seo";
import { TOS_HTML } from "@/lib/tos-content";

const seo = {
  path: "/gateway/tos",
  title: "Ketentuan Layanan — Gateway",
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
          <div
            className="gw-docs gw-tos"
            dangerouslySetInnerHTML={{ __html: TOS_HTML }}
          />
        </div>
      </section>
    </GatewayShell>
  );
}
