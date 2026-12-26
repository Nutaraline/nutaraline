import type { ReactNode } from "react";
import PageHero from "@/components/page-hero";
import JsonLd from "@/components/json-ld";
import GatewayTabs from "@/components/gateway-tabs";
import { StickyBar } from "@/components/chrome";
import { FooterBlock } from "@/components/blocks";
import TelegramFab from "@/components/telegram-fab";

const LEAD =
  "Satu pintu untuk semua model AI: kendali biaya, kuota tim, dan ganti model tanpa ubah aplikasi.";

/** Kerangka halaman Gateway: hero + tab route + footer + JSON-LD. */
export default function GatewayShell({
  path,
  seoTitle,
  description,
  crumbLabel,
  parentCrumb,
  children,
}: {
  path: string;
  seoTitle: string;
  description: string;
  crumbLabel: string;
  parentCrumb?: { label: string; href: string };
  children: ReactNode;
}) {
  return (
    <>
      <StickyBar showCta={false} />
      <main id="main-content">
        <PageHero
          eyebrow=""
          title="Gateway"
          lead={LEAD}
          crumbLabel={crumbLabel}
          parentCrumb={parentCrumb}
          titleClassName="gateway-title"
        />
        <GatewayTabs />
        {children}
      </main>
      <FooterBlock />
      <TelegramFab />
      <JsonLd path={path} title={seoTitle} description={description} />
    </>
  );
}
