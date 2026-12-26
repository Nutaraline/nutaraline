export const DOC_SLUGS: Record<string, string> = {
  quickstart: "01",
  sdks: "02",
  clients: "03",
  models: "04",
  "media-generation": "05",
  decisions: "06",
  reference: "07",
  billing: "08",
  "key-help": "09",
  errors: "10",
  perubahan: "11",
};

export const SLUG_TO_ID: Record<string, string> = Object.fromEntries(
  Object.entries(DOC_SLUGS).map(([id, slug]) => [slug, id]),
);
