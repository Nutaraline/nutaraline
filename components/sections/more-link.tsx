import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";

export function MoreLink({ href, label }: { href: string; label: string }) {
  return (
    <Reveal>
      <div className="more-wrap">
        <Link className="more" href={href}>
          {label}
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </Reveal>
  );
}
