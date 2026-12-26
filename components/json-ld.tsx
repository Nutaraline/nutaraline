import { buildJsonLd, type JsonLdOptions } from "@/lib/schema";

/** Structured data per halaman — dirender di masing-masing route, bukan di root layout. */
export default function JsonLd(props: JsonLdOptions) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd(props)) }}
    />
  );
}
