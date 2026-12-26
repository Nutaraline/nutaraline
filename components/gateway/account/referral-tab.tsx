import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import { ACCOUNT_ICONS as I } from "./types";

export default function ReferralTab() {
  return (
    <div
      className="gw-acc-stack"
      role="tabpanel"
      id="gw-panel-referral"
      aria-labelledby="gw-tab-referral"
    >
      <section className="gw-acc-card gw-acc-topblue">
        <h2 className="gw-acc-h2">
          <Icon d={I.users} />
          Referral
        </h2>
        <p className="gw-acc-note">
          Data referral belum disediakan oleh API Gateway. Hubungi{" "}
          <Link href="/#contacts">tim kami</Link> bila Anda membutuhkan informasi komisi
          atau link referral.
        </p>
      </section>
    </div>
  );
}
