import type { Metadata } from "next";
import GatewayAccountDashboard from "@/components/gateway-account-dashboard";
import JsonLd from "@/components/json-ld";
import { StickyBar } from "@/components/chrome";
import { FooterBlock } from "@/components/blocks";
import TelegramFab from "@/components/telegram-fab";
import { pageMetadata } from "@/lib/seo";

const seo = {
  path: "/gateway/dashboard",
  title: "Dashboard - Gateway",
  description:
    "Dashboard Gateway Nutaraline: saldo, paket, kuota harian, bonus LoRA, pemakaian per model, riwayat transaksi, dan referral.",
  noindex: true,
};

export const metadata: Metadata = pageMetadata(seo);

export default function Page() {
  return (
    <>
      <StickyBar showCta={false} />
      <main id="main-content" className="gw-acc-page">
        <GatewayAccountDashboard />
      </main>
      <FooterBlock />
      <TelegramFab />
      <JsonLd path={seo.path} title={seo.title} description={seo.description} />
    </>
  );
}
