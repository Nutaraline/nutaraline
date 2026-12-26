import type { Metadata } from "next";
import GatewayDashboard from "@/components/gateway-dashboard";
import GatewayShell from "@/components/gateway-shell";
import { pageMetadata } from "@/lib/seo";
import { fetchGateway } from "@/lib/gateway";

const seo = {
  path: "/gateway",
  title: "Gateway — Satu Pintu untuk Semua Model AI",
  description:
    "AI Gateway Nutaraline: kendali biaya, kuota tim, catatan pemakaian, dan ganti model tanpa mengubah aplikasi Anda.",
};

export const metadata: Metadata = pageMetadata(seo);

export const dynamic = "force-dynamic";

export default async function Page() {
  const initial = await fetchGateway();
  return (
    <GatewayShell
      path={seo.path}
      seoTitle={seo.title}
      description={seo.description}
      crumbLabel="Gateway"
    >
      <GatewayDashboard initial={initial} />
    </GatewayShell>
  );
}
