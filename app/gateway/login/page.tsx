import type { Metadata } from "next";
import GatewayShell from "@/components/gateway-shell";
import GatewayLoginForm from "@/components/gateway-login-form";
import { pageMetadata } from "@/lib/seo";

const seo = {
  path: "/gateway/login",
  title: "Masuk — Gateway",
  description:
    "Masuk ke Gateway Nutaraline untuk mengelola model AI, kuota tim, dan pemakaian.",
};

export const metadata: Metadata = pageMetadata(seo);

export default function Page() {
  return (
    <GatewayShell
      path={seo.path}
      seoTitle={seo.title}
      description={seo.description}
      crumbLabel="Masuk"
      parentCrumb={{ label: "Gateway", href: "/gateway" }}
    >
      <section className="gw-tab-panel">
        <div className="gw-wrap">
          <div className="gw-login-panel">
            <div className="login-card">
              <GatewayLoginForm />
            </div>
          </div>
        </div>
      </section>
    </GatewayShell>
  );
}
